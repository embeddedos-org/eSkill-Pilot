# local-files (built in)

Covers: pdf-extractor, pdf-page-selector, document-parser, table-extractor, ocr-extractor, image-optimizer/resizer/converter, image-duplicate-detector, thumbnail-generator, document-cache.
Rule: extract only the pages/slides/sheets you need, as text, before anything reaches the model. Never paste a whole document.

| Task | Command (checked on this machine) |
|---|---|
| PDF page count | `pdfinfo f.pdf \| grep Pages` |
| Which PDF pages mention X | `pdftotext -layout f.pdf - \| awk 'BEGIN{RS="\f"} tolower($0) ~ /x/ {print NR}'` |
| Text of pages 3-5 only | `pdftotext -f 3 -l 5 -layout f.pdf -` |
| DOCX / XLSX / PPTX text | `python3 -I "$SKILL_DIR/officetext.py" f.docx` · `f.xlsx --sheet NAME --max-rows 50` · `f.pptx --slides 2,4-6` |
| Table to CSV | XLSX: `officetext.py` output is tab-separated; PDF: `pdftotext -layout`, then split columns with `awk` |
| OCR an image | `tesseract img.png stdout -l eng` |
| Resize (keep aspect) | `sips -Z 1024 in.png --out out.png` |
| Convert to WebP / PNG / JPG | `cwebp -q 80 in.png -o out.webp` · `magick in.webp out.png` · SVG: `rsvg-convert -w 800 in.svg -o out.png` |
| Thumbnail | `magick in.png -thumbnail 160x160 thumb.jpg` |
| Exact duplicate images | `shasum -a 256 *.png \| sort \| awk '$1==p {print $2" == "f} {p=$1; f=$2}'` |

- **Cache extracted text:** write it next to the source (`f.pdf.p3-5.txt`) and re-read that file; re-extract only if the source is newer (`[ f.pdf -nt f.pdf.p3-5.txt ]`).
- **Images to the model:** resize to ≤1024 px on the long side first; send a crop if only one region matters.
- **Not installed here:** `qpdf` and Ghostscript (PDF merge/compress), `pandoc`, Python `pypdf`/`docx`/`openpyxl`. Ask before installing.
- **PDF generation, charts, diagrams:** use `seecode` (charts, diagrams) or HTML + the browser's print to PDF; this card does not generate.
