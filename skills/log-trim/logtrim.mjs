#!/usr/bin/env node
// logtrim: keep only the lines of a build/test/simulator log an agent needs.
// Keeps error/warning lines with context, whole Python tracebacks, the log tail;
// collapses repeated lines (numbers and hex normalized) into one with a count.
//
// Usage: node logtrim.mjs [file|-] [--level error|warn] [--context N] [--tail N]
//                         [--max-lines N] [--grep REGEX]
// Reads stdin when no file is given. Deterministic; no network.

import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const opt = { level: "warn", context: 2, tail: 5, maxLines: 150, grep: null, file: "-" };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--level") opt.level = args[++i];
  else if (a === "--context") opt.context = +args[++i];
  else if (a === "--tail") opt.tail = +args[++i];
  else if (a === "--max-lines") opt.maxLines = +args[++i];
  else if (a === "--grep") opt.grep = new RegExp(args[++i], "i");
  else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 8).join("\n")); process.exit(0); }
  else opt.file = a;
}

const text = readFileSync(opt.file === "-" ? 0 : opt.file, "utf8");
// strip ANSI color codes and carriage-return progress bars
const lines = text.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "").split("\n").map((l) => l.replace(/\r+$/, "").split("\r").pop());
if (lines.length && lines[lines.length - 1] === "") lines.pop(); // trailing newline is not a line
const MAX_COLS = 500;
const clip = (l) => (l.length > MAX_COLS ? `${l.slice(0, MAX_COLS)}… [+${l.length - MAX_COLS} chars]` : l);

const ERR = /\b(error|fatal|failed|failure|panic|abort(ed)?|assert(ion)?( failed)?|exception|segmentation fault|undefined reference|multiple definition|cannot find|no such file|traceback|hard ?fault|timed? ?out)\b|^E\s{2,}|^FAIL\b|\*\*\* |^\[?(E|ERR|ERROR|FATAL|CRIT)\]?[:\s]/i;
const WARN = /\b(warning|warn|deprecated)\b|^\[?(W|WRN|WARN)\]?[:\s]/i;
// lines that look like errors but are not (summary counters, flags)
const BENIGN = /\b0 (errors?|failed|failures?|warnings?)\b|-W(error|no-error)|error\.(c|h|py|ts|go)\b|--?(fail|error)[-\w]*=/i;

const isHit = (l) => {
  if (opt.grep && opt.grep.test(l)) return true;
  if (BENIGN.test(l)) return false;
  return ERR.test(l) || (opt.level === "warn" && WARN.test(l));
};

const keep = new Set();
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (/^Traceback \(most recent call last\)/.test(l)) {
    // keep the whole traceback: indented frames up to the exception line
    let j = i;
    keep.add(j++);
    while (j < lines.length && (/^\s/.test(lines[j]) || lines[j] === "")) keep.add(j++);
    if (j < lines.length) keep.add(j);
    i = j;
    continue;
  }
  if (isHit(l)) for (let k = Math.max(0, i - Math.min(1, opt.context)); k <= Math.min(lines.length - 1, i + opt.context); k++) keep.add(k);
}
const tailStart = Math.max(0, lines.length - opt.tail);
for (let k = tailStart; k < lines.length; k++) keep.add(k);

// collapse repeats: same line after normalizing numbers, hex and addresses
const norm = (l) => l.replace(/0x[0-9a-f]+/gi, "#").replace(/\d+(\.\d+)?/g, "#").trim();
const seen = new Map();
const out = [];
let last = -2;
for (const i of [...keep].sort((a, b) => a - b)) {
  const l = lines[i];
  if (l.trim() === "") continue;
  const n = norm(l);
  // tail lines always show their own text (the run's final state), never folded into an earlier repeat
  if (seen.has(n) && i < tailStart) { seen.get(n).count++; last = i; continue; }
  if (i > last + 1 && out.length) out.push({ text: `… (${i - last - 1} lines skipped)` });
  const row = { text: l, count: 1 };
  seen.set(n, row);
  out.push(row);
  last = i;
}

let rows = out.map((r) => clip(r.count > 1 ? `${r.text}  [×${r.count}]` : r.text));
let cut = 0;
if (rows.length > opt.maxLines) {
  // keep the first errors (root cause) and the tail (summary)
  const tail = Math.min(opt.tail, Math.floor(opt.maxLines / 2));
  const marker = opt.maxLines > 1 ? 1 : 0;
  const head = rows.slice(0, Math.max(1, opt.maxLines - tail - marker));
  cut = rows.length - head.length - tail;
  rows = [...head, ...(marker ? [`… (${cut} more kept lines cut by --max-lines)`] : []), ...(tail ? rows.slice(-tail) : [])];
}

const nonEmpty = lines.filter((l) => l.trim()).length;
const outText = rows.join("\n");
const errs = lines.filter((l) => !BENIGN.test(l) && ERR.test(l)).length;
const warns = lines.filter((l) => !BENIGN.test(l) && !ERR.test(l) && WARN.test(l)).length;
console.log(`logtrim: ${nonEmpty} lines -> ${rows.length} (${Math.round((100 * outText.length) / Math.max(1, text.length))}% of chars); error-like ${errs}, warning-like ${warns}`);
console.log(outText);
