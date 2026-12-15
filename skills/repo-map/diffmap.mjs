#!/usr/bin/env node
// diffmap: what changed, without reading whole files or a full diff.
// Per file: +/- counts, the functions the hunks touch (git's hunk headers),
// and optionally the changed lines only (no context), capped per file.
//
// Usage: node diffmap.mjs [REV_RANGE] [--staged] [--lines N] [--path SUB] [-C DIR]
//   REV_RANGE   e.g. HEAD~1, main...HEAD (default: working tree vs HEAD)
//   --lines N   also print up to N changed lines per file (default 0)

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
let range = [], staged = false, lines = 0, sub = [], cwd = ".";
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--staged") staged = true;
  else if (a === "--lines") lines = +args[++i];
  else if (a === "--path") sub = ["--", args[++i]];
  else if (a === "-C") cwd = args[++i];
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 9).join("\n")); process.exit(0); }
  else range.push(a);
}

const git = (...a) => execFileSync("git", ["-C", cwd, ...a], { encoding: "utf8", maxBuffer: 256 << 20 });
const base = ["diff", ...(staged ? ["--cached"] : []), ...range];
let numstat, patch;
try {
  numstat = git(...base, "--numstat", ...sub);
  patch = git(...base, "-U0", "--no-color", ...sub);
} catch (e) { console.error("diffmap: " + e.message.split("\n")[0]); process.exit(1); }

const files = new Map();
for (const l of numstat.split("\n").filter(Boolean)) {
  const [add, del, ...p] = l.split("\t");
  files.set(p.join("\t"), { add, del, funcs: [], changed: [] });
}

let cur = null;
for (const l of patch.split("\n")) {
  if (l.startsWith("diff --git ")) { cur = null; continue; }
  if (l.startsWith("+++ ")) {
    const p = l.slice(4).replace(/^b\//, "");
    cur = files.get(p) || [...files.entries()].find(([k]) => k.endsWith(p) || k.includes("=>"))?.[1] || null;
    continue;
  }
  if (!cur) continue;
  const h = l.match(/^@@ [^@]+ @@ ?(.*)$/);
  if (h) { const f = h[1].trim(); if (f && !cur.funcs.includes(f)) cur.funcs.push(f); continue; }
  if ((l.startsWith("+") || l.startsWith("-")) && !l.startsWith("---") && cur.changed.length < lines) cur.changed.push(l);
}

if (!files.size) { console.log("diffmap: no changes"); process.exit(0); }
let ta = 0, td = 0;
for (const r of files.values()) { ta += +r.add || 0; td += +r.del || 0; }
console.log(`diffmap ${range.join(" ") || (staged ? "--staged" : "worktree")}: ${files.size} files, +${ta} -${td}`);
for (const [p, r] of files) {
  // git's default hunk header is just the previous unindented line: meaningful for code only
  const fn = !/\.(c|h|cc|cpp|hpp|py|js|mjs|cjs|ts|tsx|go|rs|java|kt|swift|sh)$/.test(p) ? [] : r.funcs.map((f) => f.replace(/\s*\{\s*$/, "").slice(0, 70));
  console.log(`${r.add === "-" ? "bin" : `+${r.add} -${r.del}`}\t${p}${fn.length ? `  in: ${fn.slice(0, 6).join(" | ")}${fn.length > 6 ? ` …+${fn.length - 6}` : ""}` : ""}`);
  for (const c of r.changed) console.log("    " + c.slice(0, 160));
}
