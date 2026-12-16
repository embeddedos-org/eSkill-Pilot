#!/usr/bin/env node
// find-skill: search every installed skill (routed or not) by task words and print the
// best few with their folder and body cost. Keyword ranking (BM25), local files only.
//
// Usage: node scripts/find-skill.mjs "<task words>" [--n 5] [--source NAME] [--json]
// Indexes: name + frontmatter description of each vendor SKILL.md (all of a suite's
// skills, not only the routed ones) and the task text of each router/domains row.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { description, skillDirs } from "./lib.mjs";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
let n = 5, only = null, json = false;
const words = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--n") { n = +args[++i]; if (!Number.isInteger(n) || n < 1) { console.error("find-skill: --n needs a positive integer"); process.exit(2); } }
  else if (args[i] === "--source") only = args[++i];
  else if (args[i] === "--json") json = true;
  else if (args[i] === "-h" || args[i] === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 7).join("\n")); process.exit(0); }
  else words.push(args[i]);
}
if (!words.length) { console.error('usage: find-skill.mjs "<task words>"'); process.exit(2); }

const src = JSON.parse(readFileSync(join(HOME, "sources.json"), "utf8"));
const docs = new Map(); // dir -> doc

// 1. upstream SKILL.md files (whole suite folders, up to 3 levels deep)
function* skillFiles(dir, depth) {
  if (existsSync(join(dir, "SKILL.md"))) { yield dir; return; }
  if (depth === 0 || !existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory() && !e.name.startsWith(".") || e.name === ".curated") yield* skillFiles(join(dir, e.name), depth - 1);
}
for (const e of src.skills) {
  if (e.mode === "knowledge" || (only && e.name !== only)) continue;
  const routedByDir = new Map(skillDirs(e).map((s) => [s.dir, s.name]));
  const base = join(HOME, ["vendor", e.name, e.skill_path].filter((p) => p && p !== ".").join("/"));
  for (const d of skillFiles(base, 3)) {
    const md = readFileSync(join(d, "SKILL.md"), "utf8");
    const rel = relative(HOME, d);
    const name = routedByDir.get(rel) || (md.match(/^name:\s*["']?([^"'\n]+)/m)?.[1] ?? rel.split("/").pop()).trim();
    docs.set(rel, { name, source: e.name, dir: rel, routed: routedByDir.has(rel), tok: Math.round(md.length / 4), desc: description(md), extra: "" });
  }
}

// 2. curated task text from domain rows (adds wording for built-ins and routed skills)
const domDir = join(HOME, "router", "domains");
for (const f of readdirSync(domDir).filter((f) => f.endsWith(".md"))) {
  for (const l of readFileSync(join(domDir, f), "utf8").split("\n")) {
    const m = l.match(/^\|\s*(.+?)\s*\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|/);
    if (!m) continue;
    const [, task, name, dir] = m;
    if (only && !docs.has(dir) && !(dir === `vendor/${only}` || dir.startsWith(`vendor/${only}/`))) continue; // knowledge sources have no SKILL.md docs
    if (!docs.has(dir)) {
      if (!existsSync(join(HOME, dir))) continue; // routed but not installed
      // built-in (CARD.md) or knowledge folder (sales, design-md): describe from the card
      const card = [join(HOME, dir, "CARD.md"), join(HOME, "skills", name, "CARD.md")].find(existsSync);
      const text = card ? readFileSync(card, "utf8") : "";
      const summary = text.split("\n").filter((l) => /^(- \*\*(Use for|What|Covers)|Covers:)/.test(l)).join(" ").replace(/[*`]/g, "");
      docs.set(dir, { name, source: dir.startsWith("skills/") ? "built-in" : name, dir, routed: true,
        tok: dir.startsWith("skills/") ? Math.round(text.length / 4) : 0, desc: summary.slice(0, 400), extra: "" });
    }
    docs.get(dir).extra += " " + task + " " + f.replace(/\.md$/, "");
  }
}

// 3. BM25 over name (weighted x3) + description + domain text
const STOP = new Set("a an and are as at be by for from how i in is it me my of on or our please the this to use used using want we with you your when what any make create".split(" "));
const tokens = (s) => s.toLowerCase().replace(/[^a-z0-9+#.\- ]/g, " ").split(/[\s\-.]+/).filter((w) => w.length > 1 && !STOP.has(w))
  .map((w) => w.replace(/(ing|ed|es|s)$/, "") || w);
const list = [...docs.values()].map((d) => ({ ...d, terms: [...tokens(d.name), ...tokens(d.name), ...tokens(d.name), ...tokens(d.desc), ...tokens(d.extra)] }));
const N = list.length, avg = list.reduce((a, d) => a + d.terms.length, 0) / Math.max(1, N);
const df = new Map();
for (const d of list) for (const t of new Set(d.terms)) df.set(t, (df.get(t) || 0) + 1);
const q = [...new Set(tokens(words.join(" ")))];
for (const d of list) {
  const tf = new Map(); for (const t of d.terms) tf.set(t, (tf.get(t) || 0) + 1);
  d.score = q.reduce((s, t) => {
    const f = tf.get(t) || 0; if (!f) return s;
    const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
    return s + idf * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.terms.length / avg));
  }, 0) * (d.routed ? 1.15 : 1);
}
const top = list.filter((d) => d.score > 0).sort((a, b) => b.score - a.score).slice(0, n);

if (json) { console.log(JSON.stringify(top.map(({ terms, extra, ...d }) => d), null, 2)); process.exit(0); }
console.log(`find-skill: ${N} skills indexed; query: ${q.join(" ") || "(no usable words)"}`);
if (!top.length) { console.log("no match: answer without a skill, or rephrase with concrete task words"); process.exit(0); }
for (const d of top) {
  console.log(`${d.score.toFixed(1).padStart(5)}  ${d.name}  [${d.source}${d.routed ? ", routed" : ""}]  ${d.tok ? `~${d.tok} tok` : "knowledge files"}  ${d.dir}`);
  if (d.desc) console.log(`       ${d.desc.slice(0, 150)}${d.desc.length > 150 ? "…" : ""}`);
}
