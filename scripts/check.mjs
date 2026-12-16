#!/usr/bin/env node
// Validate the repo: router frontmatter, domain indexes, cards, routing examples,
// Markdown links, vendored commits, token budgets, no vendor/ in git.
// Usage: node scripts/check.mjs        (exit 1 on any failure)

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { description, skillDirs } from "./lib.mjs";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = JSON.parse(readFileSync(join(HOME, "sources.json"), "utf8"));
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };
const read = (...p) => readFileSync(join(HOME, ...p), "utf8");

// 1. router skill
const router = read("skill", "SKILL.md");
ok(/^---\nname: skillpilot-nexus\n/.test(router), "skill/SKILL.md: frontmatter must start with name: skillpilot-nexus");
const desc = description(router);
ok(desc.length > 0, "skill/SKILL.md: missing description");
ok(desc.length <= 1024, `skill/SKILL.md: description is ${desc.length} chars (limit 1024)`);

// 2. every domain index is linked from the router
const domainDir = join(HOME, "router", "domains");
const domains = readdirSync(domainDir).filter((f) => f.endsWith(".md"));
for (const f of domains) ok(router.includes(`router/domains/${f}`), `skill/SKILL.md: domain ${f} not linked`);
const rows = domains.flatMap((f) => read("router", "domains", f).split("\n").filter((l) => l.startsWith("|")).map((l) => ({ f, l })));

// 3. every routed skill: unique name, a domain row with the right dir, a card
const all = [
  ...src.skills.flatMap((e) => skillDirs(e).map((s) => ({ ...s, source: e.name }))),
  ...src.builtin.map((b) => ({ name: b.name, dir: `skills/${b.name}`, source: b.name, builtin: true })),
];
const seen = new Set();
for (const s of all) {
  ok(!seen.has(s.name), `duplicate routed skill name: ${s.name}`);
  seen.add(s.name);
  const hit = rows.filter((r) => r.l.includes(`| \`${s.name}\` |`));
  ok(hit.length > 0, `router/domains: no row for ${s.name}`);
  for (const r of hit) ok(r.l.includes(`\`${s.dir}\``), `router/domains/${r.f}: row for ${s.name} must name dir \`${s.dir}\``);
  ok(existsSync(join(HOME, "skills", s.name, "CARD.md")) || (!s.builtin && existsSync(join(HOME, "skills", s.source, "CARD.md"))),
    `skills/${s.name}/CARD.md (or suite card skills/${s.source}/CARD.md) missing`);
}

// 4. routing examples: every built-in, and every source by any of its names
const examples = read("router", "task-routing.md");
for (const b of src.builtin) ok(examples.includes(`\`${b.name}\``), `router/task-routing.md: no example for ${b.name}`);
for (const e of src.skills) ok(skillDirs(e).some((s) => examples.includes(`\`${s.name}\``)), `router/task-routing.md: no example for source ${e.name}`);

// 5. relative Markdown links resolve (vendor/ and node_modules/ skipped)
function* mdFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "vendor", "node_modules"].includes(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* mdFiles(p); else if (e.name.endsWith(".md")) yield p;
  }
}
for (const f of mdFiles(HOME)) {
  const text = readFileSync(f, "utf8");
  for (const [, target] of text.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
    if (/^[a-z]+:/i.test(target)) continue; // URL
    ok(existsSync(join(dirname(f), target)), `${relative(HOME, f)}: broken link -> ${target}`);
  }
}

// 6. vendored repos match their pinned commit and contain each routed entry
for (const e of src.skills) {
  const dir = join(HOME, "vendor", e.name);
  if (!existsSync(join(dir, ".git"))) continue;
  const head = execFileSync("git", ["-C", dir, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  ok(head === e.commit, `vendor/${e.name} is at ${head.slice(0, 7)}, pinned ${e.commit.slice(0, 7)}`);
  for (const s of skillDirs(e)) {
    const entry = e.mode === "knowledge" ? s.dir : join(s.dir, "SKILL.md");
    ok(existsSync(join(HOME, entry)), `${entry} missing`);
  }
}

// 7. architecture budgets: what every turn / every routed task pays stays bounded
const tok = (s) => Math.round(s.length / 4);
ok(desc.length <= 500, `skill/SKILL.md: description is ${desc.length} chars (budget 500; paid every turn)`);
ok(tok(router) <= 1600, `skill/SKILL.md: ~${tok(router)} tok (budget 1600; paid on every routed task)`);
for (const f of domains) { const n = tok(read("router", "domains", f)); ok(n <= 1200, `router/domains/${f}: ~${n} tok (budget 1200; split the domain)`); }

// 8. nothing upstream is committed
if (existsSync(join(HOME, ".git"))) {
  const tracked = execFileSync("git", ["-C", HOME, "ls-files", "vendor"], { encoding: "utf8" }).trim();
  ok(!tracked, `vendor/ files are tracked by git (never commit upstream code): ${tracked.split("\n")[0]}`);
}

if (fails.length) { console.error(fails.map((m) => "FAIL " + m).join("\n")); process.exit(1); }
console.log(`check passed: ${all.length} routed skills in ${domains.length} domains, router description ${desc.length} chars`);
