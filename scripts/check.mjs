#!/usr/bin/env node
// Validate the repo: router frontmatter, every skill has a card and a route,
// Markdown links resolve, vendored commits match their pins.
// Usage: node scripts/check.mjs        (exit 1 on any failure)

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { description } from "./lib.mjs";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = JSON.parse(readFileSync(join(HOME, "sources.json"), "utf8"));
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

// 1. router skill
const router = readFileSync(join(HOME, "skill", "SKILL.md"), "utf8");
ok(/^---\nname: skillpilot-nexus\n/.test(router), "skill/SKILL.md: frontmatter must start with name: skillpilot-nexus");
const desc = description(router);
ok(desc.length > 0, "skill/SKILL.md: missing description");
ok(desc.length <= 1024, `skill/SKILL.md: description is ${desc.length} chars (limit 1024)`);

// 2. every skill has a card, a route row and a SKILL_DIR row
const names = [...src.skills.map((s) => s.name), ...src.builtin.map((b) => b.name)];
for (const n of names) {
  ok(existsSync(join(HOME, "skills", n, "CARD.md")), `skills/${n}/CARD.md missing`);
  ok(router.includes(`| \`${n}\` |`), `skill/SKILL.md: no routing row for ${n}`);
  ok(new RegExp(`^\\| ${n} \\| `, "m").test(router), `skill/SKILL.md: no SKILL_DIR row for ${n}`);
  ok(readFileSync(join(HOME, "router", "task-routing.md"), "utf8").includes(`\`${n}\``), `router/task-routing.md: no example for ${n}`);
}

// 3. relative Markdown links resolve (vendor/ and node_modules/ skipped)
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

// 4. vendored repos match their pinned commit
for (const s of src.skills) {
  const dir = join(HOME, "vendor", s.name);
  if (!existsSync(join(dir, ".git"))) continue;
  const head = execFileSync("git", ["-C", dir, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  ok(head === s.commit, `vendor/${s.name} is at ${head.slice(0, 7)}, pinned ${s.commit.slice(0, 7)}`);
  const entry = s.mode === "knowledge" ? "" : "SKILL.md";
  ok(existsSync(join(dir, s.skill_path, entry)), `vendor/${s.name}/${s.skill_path}/${entry} missing`);
}

if (fails.length) { console.error(fails.map((m) => "FAIL " + m).join("\n")); process.exit(1); }
console.log(`check passed: ${names.length} skills, router description ${desc.length} chars`);
