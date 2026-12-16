#!/usr/bin/env python3
"""officetext: plain text from DOCX, XLSX, PPTX with the Python standard library only.

Usage: python3 -I officetext.py FILE [--slides 1,3-4] [--sheet NAME] [--max-rows N] [--max-chars N]
  DOCX  paragraphs, one per line (tables as tab-separated rows)
  XLSX  one sheet at a time as tab-separated rows (default: all sheets, 200 rows each)
  PPTX  text per slide, prefixed "## slide N"
No network, no third-party packages. Formulas show cached values; images are skipped.
"""
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
S = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
PR = "{http://schemas.openxmlformats.org/package/2006/relationships}"
P = "{http://schemas.openxmlformats.org/presentationml/2006/main}"


def ranges(spec):
    out = set()
    for part in spec.split(","):
        a, _, b = part.partition("-")
        out.update(range(int(a), int(b or a) + 1))
    return out


def para_text(p):
    parts = []
    for el in p.iter():
        if el.tag == W + "t":
            parts.append(el.text or "")
        elif el.tag == W + "tab":
            parts.append("\t")
        elif el.tag in (W + "br", W + "cr"):
            parts.append("\n")
    return "".join(parts)


def docx(z):
    root = ET.fromstring(z.read("word/document.xml"))
    out = []

    def walk(el):
        # paragraphs and tables in document order, also inside content controls (w:sdt) and custom XML
        for child in el:
            if child.tag == W + "p":
                out.append(para_text(child))
            elif child.tag == W + "tbl":
                for tr in child.iter(W + "tr"):
                    out.append("\t".join(" ".join(para_text(p) for p in tc.iter(W + "p")) for tc in tr.iter(W + "tc")))
            else:
                walk(child)

    body = root.find(W + "body")
    if body is not None:
        walk(body)
    return "\n".join(l for l in out if l.strip())


def col_index(ref):
    n = 0
    for ch in re.match(r"[A-Z]+", ref).group(0):
        n = n * 26 + ord(ch) - 64
    return n - 1


def xlsx(z, sheet=None, max_rows=200):
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).iter(S + "si"):
            shared.append("".join(t.text or "" for t in si.iter(S + "t")))
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels")).iter(PR + "Relationship")}
    out = []
    names = [sh.get("name") for sh in wb.iter(S + "sheet")]
    if sheet and sheet not in names:
        raise LookupError(f"no sheet named {sheet!r}; sheets: {', '.join(names)}")
    for sh in wb.iter(S + "sheet"):
        name = sh.get("name")
        if sheet and name != sheet:
            continue
        target = rels[sh.get(R + "id")].lstrip("/")
        path = target if target.startswith("xl/") else "xl/" + target
        out.append(f"## sheet {name}")
        rows = ET.fromstring(z.read(path)).iter(S + "row")
        for i, row in enumerate(rows):
            if i >= max_rows:
                out.append(f"... more rows (use --max-rows)")
                break
            cells = {}
            col = -1
            for c in row.iter(S + "c"):
                v = c.find(S + "v")
                t = c.get("t")
                if t == "s" and v is not None:
                    val = shared[int(v.text)]
                elif t == "inlineStr":
                    val = "".join(x.text or "" for x in c.iter(S + "t"))
                else:
                    val = v.text if v is not None else ""
                col = col_index(c.get("r")) if c.get("r") else col + 1  # "r" is optional in the spec
                cells[col] = val
            if cells:
                out.append("\t".join(cells.get(j, "") for j in range(max(cells) + 1)))
    return "\n".join(out)


def slide_order(z):
    """(number, part) in presentation order (presentation.xml sldIdLst); file-name order as fallback."""
    try:
        pres = ET.fromstring(z.read("ppt/presentation.xml"))
        rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("ppt/_rels/presentation.xml.rels")).iter(PR + "Relationship")}
        parts = ["ppt/" + rels[s.get(R + "id")].lstrip("/").removeprefix("ppt/") for s in pres.iter(P + "sldId")]
        if parts:
            return list(enumerate(parts, 1))
    except (KeyError, ET.ParseError):
        pass
    files = sorted((n for n in z.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", n)),
                   key=lambda n: int(re.search(r"(\d+)", n.rsplit("/", 1)[1]).group(1)))
    return [(int(re.search(r"slide(\d+)\.xml", n).group(1)), n) for n in files]


def pptx(z, want=None):
    out = []
    for num, n in slide_order(z):
        if want and num not in want:
            continue
        root = ET.fromstring(z.read(n))
        paras = ["".join(t.text or "" for t in p.iter(A + "t")) for p in root.iter(A + "p")]
        out.append(f"## slide {num}")
        out.extend(p for p in paras if p.strip())
    return "\n".join(out)


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__.strip())
        return 0
    path, opts = argv[0], dict(zip(argv[1::2], argv[2::2]))
    max_chars = int(opts.get("--max-chars", 0))
    try:
        z = zipfile.ZipFile(path)
    except (zipfile.BadZipFile, FileNotFoundError) as e:
        print(f"officetext: {path}: {e}", file=sys.stderr)
        return 1
    ext = path.lower().rsplit(".", 1)[-1]
    try:
        if ext == "docx":
            text = docx(z)
        elif ext == "xlsx":
            text = xlsx(z, opts.get("--sheet"), int(opts.get("--max-rows", 200)))
        elif ext == "pptx":
            text = pptx(z, ranges(opts["--slides"]) if "--slides" in opts else None)
        else:
            print(f"officetext: unsupported type .{ext} (docx, xlsx, pptx)", file=sys.stderr)
            return 2
    except KeyError as e:
        print(f"officetext: {path}: not a valid .{ext} (missing part {e})", file=sys.stderr)
        return 1
    except (LookupError, ET.ParseError) as e:
        print(f"officetext: {path}: {e}", file=sys.stderr)
        return 1
    if max_chars and len(text) > max_chars:
        text = text[:max_chars] + f"\n... truncated at {max_chars} chars"
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
