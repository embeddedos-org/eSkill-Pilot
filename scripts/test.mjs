#!/usr/bin/env node
// Smoke tests for the built-in token-saving scripts, on fixtures in tests/.
// Usage: node scripts/test.mjs   (exit 1 on any failure; needs node, git, rg, python3)

import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const HOME = join(dirname(fileURLToPath(import.meta.url)), "..");
const S = (p) => join(HOME, "skills", p);
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: "utf8", cwd: HOME, stdio: "pipe", ...opts });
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
t("tokstats reports lines it could not parse", () => {
  const d = mkdtempSync(join(tmpdir(), "tokstats-"));
  try {
    const f = join(d, "session.jsonl");
    const ok = JSON.stringify({ type: "assistant", uuid: "u1", message: { id: "msg_1", content: [], usage: { input_tokens: 5, output_tokens: 1 } } });
    writeFileSync(f, ok + "\n" + '{"type":"assistant","message":{"id":"msg_2","usage":{"input_tokens":999');
    const out = run("node", [S("token-stats/tokstats.mjs"), f]);
    has(out, "skipped 1 line(s)");
    const [clean] = JSON.parse(run("node", [S("token-stats/tokstats.mjs"), f, "--json"]));
    if (clean.skipped !== 1 || clean.requests !== 1) throw new Error(`skipped=${clean.skipped} requests=${clean.requests}`);
  } finally { rmSync(d, { recursive: true, force: true }); }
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

t("prcheck org issue forms and PR template", () => {
  const P = S("issue-to-pr/prcheck.mjs"), F = "tests/fixtures/delivery/";
  const pc = (...a) => { try { return { code: 0, out: run("node", [P, ...a]) }; } catch (e) { return { code: e.status, out: String(e.stdout) }; } };
  let r = pc("issue", F + "issue-feature.md");
  if (r.code !== 0) throw new Error("complete issue failed: " + r.out); has(r.out, "form=feature"); has(r.out, "ids=AC-01,AC-02,FR-01,FR-02");
  r = pc("issue", F + "issue-incomplete.md");
  if (r.code !== 1) throw new Error("incomplete issue passed"); has(r.out, '"Proposed outcome" is empty');
  r = pc("pr", F + "pr-good.md", "--issue", F + "issue-feature.md");
  if (r.code !== 0) throw new Error("good PR failed: " + r.out);
  r = pc("pr", F + "pr-bad.md", "--issue", F + "issue-feature.md");
  if (r.code !== 1) throw new Error("bad PR passed");
  has(r.out, "must be in this repository"); has(r.out, "lists no commands"); has(r.out, "not ticked"); has(r.out, "does not mention AC-01, AC-02, FR-02");
  r = pc("pr", F + "org-pr-template.md");
  if (r.code !== 1) throw new Error("the blank org PR template passed"); has(r.out, "no closing issue"); has(r.out, '"Summary" is empty');
});

t("archcheck: rules fire on a bad change, stay quiet on a good one", () => {
  const d = mkdtempSync(join(tmpdir(), "arch-"));
  try {
    const g = (...a) => run("git", ["-C", d, "-c", "user.name=t", "-c", "user.email=t@t", ...a]);
    const put = (p, s) => { mkdirSync(dirname(join(d, p)), { recursive: true }); writeFileSync(join(d, p), s); };
    const ac = (repo, ...a) => { try { return { code: 0, out: run("node", [S("eos-architecture/archcheck.mjs"), "-C", d, "--base", "HEAD", "--repo", repo, ...a]) }; } catch (e) { return { code: e.status, out: String(e.stdout) }; } };
    const reset = () => { g("reset", "-q", "--hard"); g("clean", "-fdq"); };
    g("init", "-q"); put("CMakeLists.txt", "add_test(test_old)\n"); put("core/eos/a.c", "int a;\n"); put("include/eos_image.h", "int h;\n"); g("add", "-A"); g("commit", "-qm", "i");
    put("services/crypto/src/sha512.c", "int x;\n"); put("hal/src/hal_nrf52/gpio.c", "#define P0 0x50000000UL\n"); put("tests/test_new.c", "int t;\n");
    put("third_party/lwip/a.c", "int l;\n"); put("CMakeLists.txt", "add_test(test_old)\nGIT_TAG master\n");
    let r = ac("eos");
    if (r.code !== 0) throw new Error("proposed rules must only warn: " + r.out);
    for (const s of ["WARN CRYPTO", "WARN VENDOR-HAL", "WARN TEST-REG", "WARN PIN", "UPSTREAM is missing"]) has(r.out, s);
    if (ac("eos", "--strict").code !== 1) throw new Error("--strict did not fail");
    reset(); put("ai.c", "#include <eos/gpio.h>\n"); has(ac("eAI").out, "WARN ACTUATOR");
    reset(); put("core/eos/a.c", "int b;\n"); has(ac("ebuild").out, "WARN SNAPSHOT");
    reset(); put("include/eos_image.h", "int h2;\n"); has(ac("eBoot").out, "WARN FROZEN-ABI");
    reset(); put("src/net.c", "int n;\n"); has(ac("eNet").out, "WARN CODE-HOME"); has(ac("embeddedos-stack").out, "WARN COMPOSER");
    reset(); put("drivers/x.c", "int n;\n"); has(ac("eIPC").out, "WARN HAL-HOME");
    reset(); put("hal/src/hal_nrf52/gpio.c", "#include <nrfx_gpiote.h>\n#define P0 0x50000000UL\n"); put("tests/test_new.c", "int t;\n"); put("CMakeLists.txt", "add_test(test_old)\nadd_test(test_new)\n");
    put("tests/test_abi.c", "int t;\n"); put("tests/CMakeLists.txt", "foreach(_t abi crc)\n  add_executable(t_${_t} test_${_t}.c)\nendforeach()\n");
    put("kernel/src/k.c", "#include <eos/hal.h>\n#include <eos/eos_config.h>\n"); put("hal/include/eos/hal.h", "int h;\n"); put("include/eos/eos_config.h", "int c;\n");
    r = ac("eos", "--strict"); if (r.code !== 0 || r.out.includes("FAIL")) throw new Error("clean change flagged: " + r.out);
    put("net/include/eos/net.h", "int n;\n"); put("kernel/src/k.c", "#include <eos/net.h>\n"); put("hal/src/h.c", "#include <eos/kernel.h>\n"); put("kernel/include/eos/kernel.h", "int k;\n");
    r = ac("eos"); has(r.out, "kernel includes eos/net.h from net"); has(r.out, "hal includes eos/kernel.h from kernel");
    const rules = JSON.parse(readFileSync(S("eos-architecture/rules.json"), "utf8")); rules.rules.LAYER.status = "accepted";
    const rf = join(d, "..", basename(d) + "-rules.json"); writeFileSync(rf, JSON.stringify(rules));
    r = ac("eos", "--rules", rf); rmSync(rf); if (r.code !== 1) throw new Error("accepted rule did not fail"); has(r.out, "FAIL LAYER");
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("taskgate: one task, one issue, one branch, one PR", () => {
  const d = mkdtempSync(join(tmpdir(), "tg-"));
  try {
    const repo = join(d, "repo"), bin = join(d, "bin"); mkdirSync(repo); mkdirSync(bin);
    const g = (...a) => run("git", ["-C", repo, "-c", "user.name=t", "-c", "user.email=t@t", ...a]);
    g("init", "-q", "-b", "master"); g("commit", "-q", "--allow-empty", "-m", "i"); g("remote", "add", "origin", "https://github.com/embeddedos-org/eos.git");
    writeFileSync(join(bin, "gh"), `#!/usr/bin/env node\nconst fs=require("fs"),p=process.argv[3];const f=p.includes("/pulls")?"pulls":"issue";try{process.stdout.write(fs.readFileSync(${JSON.stringify(d)}+"/"+f+".json"))}catch{console.error("HTTP 404");process.exit(1)}\n`, { mode: 0o755 });
    const set = (f, v) => writeFileSync(join(d, f + ".json"), JSON.stringify(v));
    const tg = (...a) => { try { return { code: 0, out: run("node", [S("issue-to-pr/taskgate.mjs"), "-C", repo, ...a], { env: { ...process.env, PATH: bin + ":" + process.env.PATH } }) }; } catch (e) { return { code: e.status, out: String(e.stdout) + String(e.stderr) }; } };
    const want = (r, code, s) => { if (r.code !== code) throw new Error(`exit ${r.code}, want ${code}: ${r.out}`); has(r.out, s); };
    const body = readFileSync("tests/fixtures/delivery/issue-feature.md", "utf8");
    want(tg("--offline"), 1, "on master");
    g("switch", "-qc", "fix-something"); want(tg("--offline"), 1, "no issue for this work");
    g("switch", "-qc", "fix/42-uart"); want(tg(), 2, "cannot read");
    set("issue", { state: "open", title: "T", body }); set("pulls", []); want(tg(), 0, 'Fixes #42');
    set("issue", { state: "closed", title: "T", body }); want(tg(), 1, "#42 is closed");
    set("issue", { state: "open", title: "T", body: "do it" }); want(tg(), 1, "not ready to build");
    set("issue", { state: "open", title: "T", body });
    const pr = (number, ref, b) => ({ number, body: b, head: { ref, repo: { full_name: "embeddedos-org/eos" } } });
    set("pulls", [pr(50, "fix/42-uart", "Fixes #42")]); want(tg(), 0, "keep working in PR #50");
    set("pulls", [pr(51, "fix/42-other", "Fixes #42")]); want(tg(), 1, "finish the work there");
    set("pulls", [pr(52, "fix/42-uart", "Fixes #420")]); want(tg(), 1, "does not close #42");
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("regressions: logtrim CRLF, tail, long lines, --context 0", () => {
  const d = mkdtempSync(join(tmpdir(), "lt-"));
  try {
    const f = (name, text) => { const p = join(d, name); writeFileSync(p, text); return p; };
    let out = run("node", [S("log-trim/logtrim.mjs"), f("crlf.log", "compiling a.c\r\nmain.c:3: error: boom\r\nlinking\r\ndone\r\n")]);
    has(out, "main.c:3: error: boom"); has(out, "error-like 1");
    out = run("node", [S("log-trim/logtrim.mjs"), f("seq.log", Array.from({ length: 20 }, (_, i) => `step ${i + 1}`).join("\n") + "\n"), "--tail", "3"]);
    has(out, "step 20"); if (out.includes("[×")) throw new Error("tail folded into a repeat");
    out = run("node", [S("log-trim/logtrim.mjs"), f("long.log", "x".repeat(2000) + " error\n")]);
    if (out.length > 800) throw new Error("long line not clipped"); has(out, "[+");
    out = run("node", [S("log-trim/logtrim.mjs"), f("ctx.log", "before\nerror X\nafter\n"), "--context", "0", "--tail", "0"]);
    if (out.includes("before")) throw new Error("--context 0 kept the previous line");
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("regressions: diffmap renames, deletes, spaces, unicode, '--' lines", () => {
  const d = mkdtempSync(join(tmpdir(), "dm-"));
  try {
    const g = (...a) => run("git", ["-C", d, "-c", "user.name=t", "-c", "user.email=t@t", ...a]);
    g("init", "-q");
    writeFileSync(join(d, "a.c"), "int a(void)\n{\n\treturn 1;\n}\n"); writeFileSync(join(d, "old.c"), "int o;\n");
    writeFileSync(join(d, "my file.c"), "x\n"); writeFileSync(join(d, "café.c"), "y\n"); writeFileSync(join(d, "q.sql"), "-- old comment\nkeep\n");
    g("add", "-A"); g("commit", "-qm", "i");
    g("mv", "a.c", "a2.c"); g("rm", "-q", "old.c");
    writeFileSync(join(d, "my file.c"), "x2\n"); writeFileSync(join(d, "café.c"), "y2\n"); writeFileSync(join(d, "q.sql"), "keep\n");
    g("add", "-A");
    const out = run("node", [S("repo-map/diffmap.mjs"), "-C", d, "--staged", "--lines", "3"]);
    for (const s of ["+0 -4\ta.c", "+4 -0\ta2.c", "+0 -1\told.c", "    -int o;", "my file.c\n    -x", "café.c\n    -y", "    --- old comment"]) has(out, s);
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("regressions: prcheck code fences, commented IDs, stdin twice", () => {
  const d = mkdtempSync(join(tmpdir(), "pc-"));
  const P = S("issue-to-pr/prcheck.mjs");
  try {
    const pr = join(d, "pr.md"), iss = join(d, "issue.md");
    writeFileSync(pr, "## Closing issue\n\nFixes #3\n\n## Summary\n\nAC-02 done.\n\n## Validation\n\n```bash\n# run checks\nnode scripts/test.mjs\n```\n\n- [x] Relevant tests pass.\n\n## Risk and rollout\n\nNone\n");
    writeFileSync(iss, "### Problem or use case\n\nx\n\n### Proposed outcome\n\n<!-- e.g. FR-01 -->\n- AC-02: works\n\n### Scope and compatibility\n\nNone\n");
    has(run("node", [P, "pr", pr, "--issue", iss]), "PASS");
    let code = 0; try { run("node", [P, "pr", "-", "--issue", "-"], { input: "" }); } catch (e) { code = e.status; }
    if (code !== 2) throw new Error(`stdin twice exit ${code}, want 2`);
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("regressions: officetext content controls, tabs, cells without r, slide order, bad file", () => {
  const d = mkdtempSync(join(tmpdir(), "ot-"));
  try {
    run("python3", ["-I", "-c", `
import zipfile, sys
d = sys.argv[1]
W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
with zipfile.ZipFile(d + '/s.docx', 'w') as z:
    z.writestr('word/document.xml', f'<w:document {W}><w:body><w:sdt><w:sdtContent><w:p><w:r><w:t>Inside</w:t></w:r></w:p></w:sdtContent></w:sdt><w:p><w:r><w:t>A</w:t><w:tab/><w:t>B</w:t></w:r></w:p></w:body></w:document>')
S = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
with zipfile.ZipFile(d + '/n.xlsx', 'w') as z:
    z.writestr('xl/workbook.xml', f'<workbook {S}><sheets><sheet name="S1" sheetId="1" r:id="rId1"/></sheets></workbook>')
    z.writestr('xl/_rels/workbook.xml.rels', '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>')
    z.writestr('xl/worksheets/sheet1.xml', f'<worksheet {S}><sheetData><row><c><v>1</v></c><c><v>2</v></c></row></sheetData></worksheet>')
P = 'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"'
with zipfile.ZipFile(d + '/o.pptx', 'w') as z:
    z.writestr('ppt/presentation.xml', f'<p:presentation {P}><p:sldIdLst><p:sldId id="256" r:id="rId2"/><p:sldId id="257" r:id="rId1"/></p:sldIdLst></p:presentation>')
    z.writestr('ppt/_rels/presentation.xml.rels', '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Target="slides/slide1.xml"/><Relationship Id="rId2" Target="slides/slide2.xml"/></Relationships>')
    z.writestr('ppt/slides/slide1.xml', f'<p:sld {P}><a:p><a:r><a:t>Second</a:t></a:r></a:p></p:sld>')
    z.writestr('ppt/slides/slide2.xml', f'<p:sld {P}><a:p><a:r><a:t>First</a:t></a:r></a:p></p:sld>')
with zipfile.ZipFile(d + '/bad.docx', 'w') as z:
    z.writestr('x.txt', 'hi')
`, d]);
    const o = (...a) => run("python3", ["-I", S("local-files/officetext.py"), ...a]);
    const docx = o(join(d, "s.docx")); has(docx, "Inside"); has(docx, "A\tB");
    has(o(join(d, "n.xlsx")), "1\t2");
    has(o(join(d, "o.pptx")), "## slide 1\nFirst");
    let code = 0; try { o(join(d, "bad.docx")); } catch (e) { code = e.status; }
    if (code !== 1) throw new Error(`bad.docx exit ${code}, want 1`);
  } finally { rmSync(d, { recursive: true, force: true }); }
});
t("regressions: install.sh rejects unknown --only names; find-skill validates --n", () => {
  let code = 0; try { run("bash", ["scripts/install.sh", "--only", "no-such-skill", "--dry-run"]); } catch (e) { code = e.status; }
  if (code !== 2) throw new Error(`install --only unknown exit ${code}, want 2`);
  code = 0; try { run("node", ["scripts/find-skill.mjs", "x", "--n", "abc"]); } catch (e) { code = e.status; }
  if (code !== 2) throw new Error(`find-skill --n abc exit ${code}, want 2`);
});

t("find-skill ranks expected skill first (needs vendor/)", () => {
  const cases = { "huge build log errors": "log-trim", "write cold email to VP engineering": "sales", "kubernetes autoscaling probes": "kubernetes-patterns",
    "polish generic landing page": "impeccable", "excel spreadsheet formulas": "xlsx", "trim simulator output": "log-trim",
    "split spec into issues dependency order": "ziw-to-issues", "review pr against acceptance criteria": "ziw-code-review",
    "pr queue status what needs review": "pr-queue-digest",
    "bootloader signed image rollback review": "secure-boot-review", "eosim simulation firmware qemu renode": "eosim",
    "linker script region overflowed": "linker-scripts", "kicad drc gerber export": "use-kicad-cli", "org workflow allowlist linked issue sbom": "org-ci",
    "k6 load test api latency": "load-testing", "gguf quantize llama.cpp perplexity": "model-quantization", "misra cppcheck deviation": "misra-check",
    "which layer may depend on kernel": "eos-architecture", "which repo does this code belong in architecture": "eos-architecture",
    "investor update monthly board deck": "investor-relations", "pitch narrative why now earned secret": "fundraising-narrative",
    "hazard log fmea traceability": "functional-safety-docs", "dependency license copyleft": "license-compliance", "llm eval set regression rag": "llm-evals" };
  for (const [q, want] of Object.entries(cases)) {
    const [top] = JSON.parse(run("node", ["scripts/find-skill.mjs", q, "--json", "--n", "1"]));
    if (!top) throw new Error(`no hit for "${q}"`);
    if (top.name !== want) throw new Error(`"${q}" -> ${top.name}, want ${want}`);
  }
});

if (fails.length) { console.error(`${fails.length} failed`); process.exit(1); }
console.log("all tests passed");
