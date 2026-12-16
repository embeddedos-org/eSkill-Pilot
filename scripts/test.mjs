#!/usr/bin/env node
// Smoke tests for the built-in token-saving scripts, on fixtures in tests/.
// Usage: node scripts/test.mjs   (exit 1 on any failure; needs node, git, rg, python3)

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const S = (p) => join(HOME, "skills", p);
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: "utf8", cwd: HOME, ...opts });
const fails = [];
const t = (name, fn) => { try { fn(); console.log("ok   " + name); } catch (e) { fails.push(name); console.log("FAIL " + name + ": " + e.message.split("\n")[0]); } };
const has = (out, s) => { if (!out.includes(s)) throw new Error(`missing ${JSON.stringify(s)}`); };

t("logtrim gcc/ld/make", () => {
  const out = run("node", [S("log-trim/logtrim.mjs"), "tests/fixtures/gcc-build.log"]);
  has(out, "undefined reference to `eos_init'"); has(out, "[×30]"); has(out, "error: 'task_t'");
  if (out.split("\n").length > 22) throw new Error("too many lines kept");
});
t("logtrim pytest traceback", () => {
  const out = run("node", [S("log-trim/logtrim.mjs"), "tests/fixtures/pytest.log", "--level", "error"]);
  has(out, "ValueError: bad key"); has(out, 'File "ebuild/config.py", line 12');
});
t("repomap dirs/symbols/deps", () => {
  has(run("node", [S("repo-map/repomap.mjs")]), "scripts");
  has(run("node", [S("repo-map/repomap.mjs"), "--symbols", "--path", "scripts"]), "scripts/lib.mjs: description, skillDirs, routed");
  run("node", [S("repo-map/repomap.mjs"), "--deps"]);
});
t("diffmap touched function", () => {
  const d = mkdtempSync(join(tmpdir(), "diffmap-"));
  try {
    const g = (...a) => run("git", ["-C", d, "-c", "user.name=t", "-c", "user.email=t@t", ...a]);
    g("init", "-q");
    writeFileSync(join(d, "m.c"), "int add(int a, int b)\n{\n\tint r = a + b;\n\treturn r;\n}\n");
    g("add", "."); g("commit", "-qm", "init");
    writeFileSync(join(d, "m.c"), "int add(int a, int b)\n{\n\tint r = a - b;\n\treturn r;\n}\n");
    const out = run("node", [S("repo-map/diffmap.mjs"), "-C", d, "--lines", "2"]);
    has(out, "+1 -1\tm.c  in: int add(int a, int b)"); has(out, "+\tint r = a - b;");
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("tokstats dedupes split messages", () => {
  const [s] = JSON.parse(run("node", [S("token-stats/tokstats.mjs"), "tests/fixtures/session.jsonl", "--json"]));
  const want = { requests: 2, input: 15, cacheWrite: 100, cacheRead: 2200, output: 57, thinking: 20 };
  for (const [k, v] of Object.entries(want)) if (s[k] !== v) throw new Error(`${k}=${s[k]}, want ${v}`);
  if (s.tools.Bash !== 1 || s.resultChars.Bash !== 40) throw new Error("tool accounting");
});
t("officetext docx/xlsx/pptx", () => {
  const d = mkdtempSync(join(tmpdir(), "office-"));
  try {
    run("python3", ["-I", "tests/office_fixtures.py", d]);
    const o = (...a) => run("python3", ["-I", S("local-files/officetext.py"), ...a]);
    has(o(join(d, "doc.docx")), "eBoot\t42");
    has(o(join(d, "sheet.xlsx")), "sleep\t\t0.8");
    const p = o(join(d, "deck.pptx"), "--slides", "2,10");
    has(p, "## slide 10"); if (p.includes("EoSim overview")) throw new Error("slide filter");
  } finally { rmSync(d, { recursive: true, force: true }); }
});

t("prcheck issue forms and PR traceability", () => {
  const P = S("issue-to-pr/prcheck.mjs"), F = "tests/fixtures/delivery/";
  const pc = (...a) => { try { return { code: 0, out: run("node", [P, ...a]) }; } catch (e) { return { code: e.status, out: String(e.stdout) }; } };
  let r = pc("issue", F + "issue-feature.md");
  if (r.code !== 0) throw new Error("complete issue failed: " + r.out); has(r.out, "ids=AC-01,AC-02,FR-01,FR-02");
  r = pc("issue", F + "issue-incomplete.md");
  if (r.code !== 1) throw new Error("incomplete issue passed"); has(r.out, '"Objective" is empty'); has(r.out, '"Security considerations" is empty');
  r = pc("pr", F + "pr-good.md", "--issue", F + "issue-feature.md");
  if (r.code !== 0) throw new Error("good PR failed: " + r.out);
  r = pc("pr", F + "pr-bad.md", "--issue", F + "issue-feature.md");
  if (r.code !== 1) throw new Error("bad PR passed");
  has(r.out, "no linked issue"); has(r.out, "does not cover AC-02, FR-02"); has(r.out, '"Declaration" item not ticked');
  r = pc("pr", ".github/pull_request_template.md");
  if (r.code !== 1) throw new Error("the blank PR template passed"); has(r.out, '"Summary" is empty');
  r = { code: 0 }; try { run("node", [P, "github", "--issue", F + "issue-feature.md"], { env: { ...process.env, GITHUB_EVENT_PATH: F + "event.json", GITHUB_STEP_SUMMARY: "" } }); } catch (e) { r = { code: e.status, out: String(e.stdout) }; }
  if (r.code !== 0) throw new Error("github mode failed: " + r.out);
});
const { FORMS } = await import("../skills/issue-to-pr/prcheck.mjs");
t("issue forms match the sections prcheck requires", () => {
  const forms = { feature: "feature.yml", bug: "bug.yml", architecture: "architecture.yml", security: "security.yml" };
  for (const [k, f] of Object.entries(forms)) {
    const blocks = readFileSync(join(HOME, ".github/ISSUE_TEMPLATE", f), "utf8").split(/\n  - type: /).slice(1);
    const required = blocks.filter((b) => /required: true/.test(b)).map((b) => b.match(/label: (.+)/)[1].trim());
    if (JSON.stringify(required) !== JSON.stringify(FORMS[k])) throw new Error(`${f}: required ${JSON.stringify(required)} != prcheck ${JSON.stringify(FORMS[k])}`);
  }
});

t("find-skill ranks expected skill first (needs vendor/)", () => {
  const cases = { "huge build log errors": "log-trim", "write cold email to VP engineering": "sales", "kubernetes autoscaling probes": "kubernetes-patterns",
    "polish generic landing page": "impeccable", "excel spreadsheet formulas": "xlsx", "trim simulator output": "log-trim",
    "split spec into issues dependency order": "ziw-to-issues", "review pr against acceptance criteria": "ziw-code-review",
    "pr queue status what needs review": "pr-queue-digest", "check pr body traceability linked issue": "issue-to-pr" };
  for (const [q, want] of Object.entries(cases)) {
    const [top] = JSON.parse(run("node", ["scripts/find-skill.mjs", q, "--json", "--n", "1"]));
    if (!top) throw new Error(`no hit for "${q}"`);
    if (top.name !== want) throw new Error(`"${q}" -> ${top.name}, want ${want}`);
  }
});

if (fails.length) { console.error(`${fails.length} failed`); process.exit(1); }
console.log("all tests passed");
