#!/usr/bin/env node
// Check a change in an embeddedos-org repository against the architecture rules in rules.json.
// Looks only at what the change adds or touches, so existing debt is not reported.
// Usage: node archcheck.mjs [-C DIR] [--repo NAME] [--base REF] [--rules FILE] [--strict] [--json]
//   --base    compare the working tree with the merge base of REF (default: the remote default branch)
//   --rules   read the rules from FILE instead of rules.json
//   --strict  a proposed rule also fails (default: only accepted rules fail)
// Exit: 0 no blocking finding, 1 blocking finding, 2 usage or git error.

import { readFileSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const die = (m) => { console.error("archcheck: " + m); process.exit(2); };
const opt = { dir: ".", repo: "", base: "", rules: join(dirname(fileURLToPath(import.meta.url)), "rules.json"), strict: false, json: false };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i], val = () => argv[++i] ?? die(`${a} needs a value`);
  if (a === "-C") opt.dir = val();
  else if (a === "--repo") opt.repo = val();
  else if (a === "--base") opt.base = val();
  else if (a === "--rules") opt.rules = val();
  else if (a === "--strict") opt.strict = true;
  else if (a === "--json") opt.json = true;
  else die(`unknown option ${a}`);
}
const git = (...a) => {
  try { return execFileSync("git", ["-C", opt.dir, "-c", "core.quotePath=false", ...a], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] }); }
  catch (e) { die(`git ${a[0]} failed: ${String(e.stderr).trim().split("\n")[0]}`); }
};
let rules;
try { ({ rules } = JSON.parse(readFileSync(opt.rules, "utf8"))); } catch (e) { die(`cannot read ${opt.rules}: ${e.message}`); }
for (const [k, r] of Object.entries(rules)) if (!["proposed", "accepted"].includes(r.status)) die(`rule ${k}: status must be proposed or accepted`);

const top = git("rev-parse", "--show-toplevel").trim();
opt.dir = top;
if (!opt.repo) {
  const m = git("remote", "get-url", "origin").trim().match(/([^/:]+?)(?:\.git)?\/?$/);
  opt.repo = m ? m[1] : die("cannot tell the repository name; pass --repo");
}
const repo = opt.repo.toLowerCase();
const isRepo = (...n) => n.includes(repo);
if (!opt.base) opt.base = ["origin/HEAD", "origin/master", "origin/main"].find((r) => git("for-each-ref", "--format=x", `refs/remotes/${r}`).trim()) ?? die("no origin/master or origin/main; pass --base");
const base = git("merge-base", opt.base, "HEAD").trim();

const changed = []; // { st, path }
const ns = git("diff", "--name-status", "-z", "--no-renames", base).split("\0");
for (let i = 0; i + 1 < ns.length; i += 2) changed.push({ st: ns[i], path: ns[i + 1] });
const untracked = git("ls-files", "-o", "-z", "--exclude-standard").split("\0").filter(Boolean);
for (const path of untracked) changed.push({ st: "A", path });
const touched = new Set(changed.map((c) => c.path));

const lines = []; // added lines: { path, n, text }
{
  let path = "", n = 0, inHunk = false;
  for (const l of git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U0", base).split("\n")) {
    if (l.startsWith("diff --git ")) inHunk = false;
    else if (!inHunk && l.startsWith("+++ ")) path = l.slice(4).replace(/^b\//, "").replace(/\t$/, "");
    else if (l.startsWith("@@")) { inHunk = true; n = +l.match(/\+(\d+)/)[1]; }
    else if (inHunk && l.startsWith("+")) lines.push({ path, n: n++, text: l.slice(1) });
  }
  for (const p of untracked) if (/\.(c|h|cc|cpp|hpp|cmake|py|go)$|CMakeLists\.txt$/.test(p)) readFileSync(join(top, p), "utf8").split("\n").forEach((text, i) => lines.push({ path: p, n: i + 1, text }));
}

const found = [];
const hit = (rule, where, what) => found.push({ rule, adr: rules[rule].adr, status: rules[rule].status, where, what });
const added = changed.filter((c) => c.st === "A").map((c) => c.path);
const isC = (p) => /\.(c|h|cc|cpp|hpp|S|s)$/.test(p);
const isCode = (p) => isC(p) || /\.(go|rs|py)$/.test(p);
const isTest = (p) => /(^|\/)(tests?|fuzz|examples|docs)\//.test(p);
const snapshot = (p) => isRepo("ebuild") && /^core\/(eos|eboot)\//.test(p);

for (const p of added.filter((p) => !snapshot(p))) {
  if (isC(p) && !/^third_party\//.test(p) && !isTest(p) && /^(aes|sha\d+|ed25519|x25519|curve25519|rsa|ecc|ecdsa|hmac|chacha|poly1305)([_\d.-]|$)/i.test(basename(p)) && isRepo("eos", "eboot", "efirmware", "eai", "ellm", "eni", "ebrowser"))
    hit("CRYPTO", p, "new crypto source outside third_party/");
  if (isC(p) && /(^|\/)(vendor|vendored|extern|external|3rdparty|third-party|deps)\//.test(p))
    hit("THIRD-PARTY", p, "external source outside third_party/");
  if (isRepo("eos") && /^hal\/src\/hal_[^/]+\/.*\.c$/.test(p)) {
    const src = readFileSync(join(top, p), "utf8");
    const sdk = /#\s*include\s*["<](driver\/|esp_|soc\/|stm32|cmsis|core_c[ma]|nrfx?|fsl_|ti\/|hardware\/)/.test(src);
    if (!sdk && /\b0x[3-6][0-9A-Fa-f]{7}/.test(src)) hit("VENDOR-HAL", p, "register addresses and no vendor SDK include");
  }
  if (isC(p) && /^(hal|drivers)\//.test(p) && isRepo("enet", "esec", "eai", "ellm", "eni", "eipc", "embeddedos-stack"))
    hit("HAL-HOME", p, "HAL or driver code outside eos");
  if (isRepo("enet", "esec") && isCode(p) && !/^(ci|scripts|tests?|tools|docs)\//.test(p))
    hit("CODE-HOME", p, `implementation code in ${opt.repo}`);
  if (isRepo("embeddedos-stack") && isC(p) && !isTest(p))
    hit("COMPOSER", p, "product code in the composer");
}
for (const name of new Set(added.map((p) => p.match(/^third_party\/([^/]+)\//)?.[1]).filter(Boolean)))
  for (const f of ["UPSTREAM", "LICENSE"])
    if (!existsSync(join(top, "third_party", name, f))) hit("THIRD-PARTY", `third_party/${name}/`, `${f} is missing`);

for (const l of lines.filter((l) => !snapshot(l.path))) {
  if (/(CMakeLists\.txt|\.cmake)$/.test(l.path) && /GIT_TAG\s+"?(master|main|develop|dev|trunk|release|HEAD)\b/.test(l.text) && !/^\s*#/.test(l.text))
    hit("PIN", `${l.path}:${l.n}`, l.text.trim().slice(0, 100));
  if (isRepo("eai", "ellm", "eflow", "evera", "eni") && /^\s*#\s*include\s*[<"]eos\/(hal|gpio|pwm|motor|driver|can|spi|i2c)\w*\.h/.test(l.text))
    hit("ACTUATOR", `${l.path}:${l.n}`, l.text.trim());
}

// eos layers: each base module may use its own headers, the shared include/ and, except hal itself, hal.
const BASE = ["hal", "kernel", "drivers", "net", "power"];
if (isRepo("eos") && lines.some((l) => BASE.includes(l.path.split("/")[0]))) {
  const owners = new Map();
  for (const f of git("ls-files", "-co", "-z", "--exclude-standard", "--", "*.h").split("\0")) {
    const m = f.match(/^(?:(.*)\/)?include\/(eos\/.+)$/);
    if (m) owners.set(m[2], [...(owners.get(m[2]) || []), m[1] ? f.split("/")[0] : "include"]);
  }
  for (const l of lines) {
    const mod = l.path.split("/")[0], h = l.text.match(/^\s*#\s*include\s*[<"](eos\/[^>"]+)/)?.[1];
    if (!h || !BASE.includes(mod) || !isC(l.path) || isTest(l.path)) continue;
    const own = owners.get(h) || [];
    if (own.length && !own.some((o) => o === mod || o === "include" || (o === "hal" && mod !== "hal"))) hit("LAYER", `${l.path}:${l.n}`, `${mod} includes ${h} from ${own[0]}`);
  }
}

const tests = added.filter((p) => isRepo("eos", "eboot", "efirmware", "eai", "ellm", "eni") && /^tests\/(.*\/)?(test_|main_)[^/]*\.c$/.test(p));
if (tests.length) {
  const cmake = git("ls-files", "-co", "-z", "--exclude-standard", "--", "*CMakeLists.txt", "*.cmake").split("\0").filter((f) => f && existsSync(join(top, f))).map((f) => readFileSync(join(top, f), "utf8")).join("\n");
  for (const p of tests) {
    const loop = [...cmake.matchAll(/((?:test_|main_)[\w-]*)\$\{\w+\}([\w-]*)\.c\b/g)].some(([, a, z]) => basename(p, ".c").startsWith(a) && basename(p, ".c").endsWith(z)
      && new RegExp(`(^|\\W)${basename(p, ".c").slice(a.length, z.length ? -z.length : undefined)}(\\W|$)`, "m").test(cmake));
    if (loop) continue;
    const stem = basename(p, ".c").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!new RegExp(`(^|\\W)${stem}(\\W|$)`, "m").test(cmake)) hit("TEST-REG", p, "no CMake file references this test");
  }
}
if (isRepo("ebuild") && changed.some((c) => snapshot(c.path)) && !touched.has("core/UPSTREAM.yaml"))
  hit("SNAPSHOT", "core/", `${changed.filter((c) => snapshot(c.path)).length} file(s) changed in a copy, pin not moved`);

const frozen = { eboot: ["include/eos_image.h"], efirmware: ["include/efw/efw_image.h"], eos: ["kernel/include/eos/boot_params.h"] }[repo] || [];
for (const p of frozen) if (touched.has(p)) hit("FROZEN-ABI", p, "changes a frozen cross-repository format");

const blocks = (f) => opt.strict || f.status === "accepted";
if (opt.json) console.log(JSON.stringify({ repo: opt.repo, base, changed: changed.length, findings: found.map((f) => ({ ...f, blocking: blocks(f) })) }, null, 2));
else {
  for (const f of found) console.log(`${blocks(f) ? "FAIL" : "WARN"} ${f.rule} (${f.adr}, ${f.status}) ${f.where}: ${f.what}`);
  for (const r of new Set(found.map((f) => f.rule))) console.log(`  ${r}: ${rules[r].text}`);
  console.log(`archcheck: ${opt.repo}, ${changed.length} changed file(s), ${found.filter(blocks).length} blocking, ${found.filter((f) => !blocks(f)).length} warning(s). Rules a script cannot judge are in CARD.md.`);
}
process.exit(found.some(blocks) ? 1 : 0);
