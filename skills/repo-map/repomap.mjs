#!/usr/bin/env node
// repomap: a compact map of a repository so an agent reads the map, not the tree.
// Respects .gitignore (uses `rg --files`). Regex symbol extraction for
// C/C++, Python, JS/TS, Go, Rust; no index server, no network.
//
// Usage: node repomap.mjs [DIR] [--path SUB] [--symbols] [--deps] [--budget CHARS]
//   default      directories with file counts, lines and languages
//   --symbols    top-level functions/types per file (most-defined files first)
//   --deps       most-included local headers / imported local modules
//   --budget N   stop output after ~N chars (default 6000)

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname, extname, basename } from "node:path";

const args = process.argv.slice(2);
let root = ".", sub = "", symbols = false, deps = false, budget = 6000;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--path") sub = args[++i];
  else if (a === "--symbols") symbols = true;
  else if (a === "--deps") deps = true;
  else if (a === "--budget") budget = +args[++i];
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 11).join("\n")); process.exit(0); }
  else root = a;
}

const LANG = { ".c": "c", ".h": "c", ".cc": "c", ".cpp": "c", ".hpp": "c", ".py": "py", ".js": "js", ".mjs": "js", ".cjs": "js",
  ".ts": "js", ".tsx": "js", ".jsx": "js", ".go": "go", ".rs": "rs", ".s": "asm", ".S": "asm", ".ld": "ld",
  ".yaml": "yaml", ".yml": "yaml", ".json": "json", ".toml": "toml", ".md": "md", ".cmake": "cmake", ".sh": "sh" };
const CODE = new Set(["c", "py", "js", "go", "rs"]);
const C_KW = /^(if|for|while|switch|return|else|do|sizeof|case|goto)$/;
const SYM = {
  c: [/^(?:static\s+|inline\s+|extern\s+|const\s+|unsigned\s+|signed\s+|struct\s+|enum\s+)*[A-Za-z_][\w]*[\s*]+\**([A-Za-z_]\w*)\s*\([^;]*$/, /^(?:typedef\s+)?(?:struct|enum|union)\s+([A-Za-z_]\w*)\s*\{/, /^}\s*([A-Za-z_]\w*)\s*;/, /^#define\s+([A-Za-z_]\w*)\(/],
  py: [/^(?:async\s+)?def\s+([A-Za-z_]\w*)/, /^class\s+([A-Za-z_]\w*)/],
  js: [/^export\s+(?:default\s+)?(?:async\s+)?(?:function\*?|class|const|let|interface|type|enum)\s+([A-Za-z_$][\w$]*)/, /^(?:async\s+)?function\*?\s+([A-Za-z_$][\w$]*)/, /^class\s+([A-Za-z_$][\w$]*)/],
  go: [/^func\s+(?:\([^)]*\)\s*)?([A-Za-z_]\w*)/, /^type\s+([A-Za-z_]\w*)/],
  rs: [/^pub(?:\([^)]*\))?\s+(?:async\s+)?(?:fn|struct|enum|trait|type|mod)\s+([A-Za-z_]\w*)/],
};

let files;
try {
  // --hidden: include tracked dotfiles (.github/...) but never .git itself; .gitignore still applies
  files = execFileSync("rg", ["--files", "--hidden", "-g", "!.git", ...(sub ? [sub] : [])], { cwd: root, encoding: "utf8", maxBuffer: 256 << 20 }).split("\n").filter(Boolean);
} catch (e) {
  if (e.status === 1) files = []; // rg exits 1 when it finds no files
  else { console.error("repomap needs ripgrep (rg) and a readable DIR: " + String(e.message).split("\n")[0]); process.exit(1); }
}

let out = "";
let truncated = false;
const emit = (s) => { if (truncated) return; if (out.length + s.length > budget) { truncated = true; return; } out += s + "\n"; };
const read = (f) => { try { return readFileSync(join(root, f), "utf8"); } catch { return ""; } };

// 1. directory summary
const dirs = new Map();
const langTotal = {};
for (const f of files) {
  const lang = LANG[extname(f)] || "other";
  langTotal[lang] = (langTotal[lang] || 0) + 1;
  const d = dirname(f).split("/").slice(0, 2).join("/");
  const row = dirs.get(d) || { files: 0, lines: 0, langs: {} };
  row.files++;
  row.langs[lang] = (row.langs[lang] || 0) + 1;
  if (CODE.has(lang)) row.lines += read(f).split("\n").length;
  dirs.set(d, row);
}
emit(`repomap ${root}${sub ? "/" + sub : ""}: ${files.length} files; ` + Object.entries(langTotal).sort((a, b) => b[1] - a[1]).map(([l, n]) => `${l} ${n}`).join(", "));
if (!symbols && !deps) {
  emit("dir (depth 2)                      files  code-lines  languages");
  for (const [d, r] of [...dirs].sort((a, b) => b[1].lines - a[1].lines || b[1].files - a[1].files)) {
    emit(`${d.padEnd(34)} ${String(r.files).padStart(5)}  ${String(r.lines).padStart(10)}  ` + Object.entries(r.langs).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([l, n]) => `${l}:${n}`).join(" "));
  }
}

// 2. symbols
if (symbols) {
  const rows = [];
  for (const f of files) {
    const lang = LANG[extname(f)];
    if (!SYM[lang]) continue;
    const names = [];
    for (const line of read(f).split("\n")) {
      for (const re of SYM[lang]) {
        const m = line.match(re);
        if (m && !C_KW.test(m[1]) && !names.includes(m[1])) { names.push(m[1]); break; }
      }
    }
    if (names.length) rows.push([f, names]);
  }
  rows.sort((a, b) => b[1].length - a[1].length);
  for (const [f, names] of rows) emit(`${f}: ${names.slice(0, 25).join(", ")}${names.length > 25 ? ` …+${names.length - 25}` : ""}`);
}

// 3. dependencies: local includes/imports only
if (deps) {
  const count = {};
  const known = new Set(files.map((f) => basename(f)));
  for (const f of files) {
    const lang = LANG[extname(f)];
    const text = lang === "c" || lang === "py" || lang === "js" ? read(f) : "";
    if (lang === "c") for (const [, h] of text.matchAll(/^#\s*include\s+"([^"]+)"/gm)) if (known.has(basename(h))) count[h] = (count[h] || 0) + 1;
    if (lang === "py") for (const [, from, imp] of text.matchAll(/^(?:from\s+(\.*[\w.]*)\s+import|import\s+([\w.]+))/gm)) {
      const mod = from || imp || "";
      if (mod.startsWith(".") || known.has(mod.split(".")[0] + ".py") || files.some((x) => x.startsWith(mod.split(".")[0] + "/"))) count[mod] = (count[mod] || 0) + 1;
    }
    if (lang === "js") for (const [, m] of text.matchAll(/(?:from\s+|require\()\s*["'](\.[^"']+)["']/g)) count[m] = (count[m] || 0) + 1;
  }
  emit("most-used local includes/imports (count):");
  for (const [d, n] of Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 40)) emit(`  ${String(n).padStart(4)}  ${d}`);
}

process.stdout.write(out);
if (truncated) console.log(`… truncated at --budget ${budget}; narrow with --path`);
