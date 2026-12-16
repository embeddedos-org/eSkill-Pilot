#!/usr/bin/env node
// Estimate the token cost SkillPilot Nexus saves.
//
// Always-on cost = the frontmatter `description` of every installed skill (the agent
// sees it on every turn). On-demand cost = the body, read only when the skill is used.
// Tokens are ESTIMATED as chars / 4. For billed numbers, compare real sessions.
//
// Usage: node scripts/measure.mjs [--json]

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { description, routed, skillDirs } from "./lib.mjs";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = JSON.parse(readFileSync(join(HOME, "sources.json"), "utf8"));
const tok = (n) => Math.round(n / 4);

const rows = [];
let missing = 0;
for (const s of src.skills) {
  const dir = join(HOME, "vendor", s.name, s.skill_path ?? ".");
  if (!existsSync(dir)) { for (const n of routed(s)) rows.push({ name: n, installed: false }); missing++; continue; }
  if (s.mode === "suite") {
    for (const { name, dir: d } of skillDirs(s)) {
      const md = readFileSync(join(HOME, d, "SKILL.md"), "utf8");
      rows.push({ name, installed: true, desc: description(md).length, body: md.length, note: `suite ${s.name}` });
    }
    continue;
  }
  if (s.mode === "knowledge") {
    // flat folder of .md files (sales) or one folder per entry with a .md inside (design-md)
    const files = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".md") && !/(^|\/)README\.md$/.test(f));
    const sizes = files.map((f) => statSync(join(dir, f)).size);
    if (!sizes.length) sizes.push(0);
    rows.push({ name: s.name, installed: true, desc: 0, body: sizes.reduce((a, b) => a + b, 0),
      note: `${files.length} files, largest ~${tok(Math.max(...sizes))} tok; router loads 1-2` });
    continue;
  }
  const md = readFileSync(join(dir, "SKILL.md"), "utf8");
  rows.push({ name: s.name, installed: true, desc: description(md).length, body: md.length });
}

const router = readFileSync(join(HOME, "skill", "SKILL.md"), "utf8");
const routerDesc = description(router).length;
const upstreamDesc = rows.reduce((a, r) => a + (r.desc || 0), 0);

const report = {
  estimate: "tokens ~= chars / 4",
  router: { desc_tokens: tok(routerDesc), body_tokens: tok(router.length) },
  upstream_if_installed_directly: { desc_tokens: tok(upstreamDesc) },
  always_on_saving_tokens_per_turn: tok(upstreamDesc - routerDesc),
  skills: rows.map((r) => ({ ...r, desc: r.desc != null ? tok(r.desc) : undefined, body: r.body != null ? tok(r.body) : undefined })),
  missing_vendor: missing,
};

if (process.argv.includes("--json")) { console.log(JSON.stringify(report, null, 2)); process.exit(0); }

console.log("SkillPilot Nexus token estimate (chars/4)\n");
console.log("skill          desc(always-on)  body(on use)  note");
for (const r of report.skills) {
  if (!r.installed) { console.log(`${r.name.padEnd(14)} not installed (run scripts/install.sh)`); continue; }
  console.log(`${r.name.padEnd(14)} ${String(r.desc ?? 0).padStart(8)} tok  ${String(r.body).padStart(8)} tok  ${r.note ?? ""}`);
}
console.log(`\nAlways-on, all upstream installed directly : ~${report.upstream_if_installed_directly.desc_tokens} tok/turn`);
console.log(`Always-on, Nexus router only                : ~${report.router.desc_tokens} tok/turn`);
console.log(`Saving                                      : ~${report.always_on_saving_tokens_per_turn} tok/turn`);
console.log(`Router body (read once per routed task)     : ~${report.router.body_tokens} tok`);
if (missing) console.log(`\n${missing} source(s) not in vendor/; their descriptions are not counted.`);
