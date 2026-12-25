#!/usr/bin/env node
// The hard rule before any change: one task = one open issue = one branch = one pull request.
// Usage: node taskgate.mjs [-C DIR] [--issue N] [--offline] [--json]
//   --issue    the task's issue number, when the branch name does not carry it (<type>/<N>-<slug>)
//   --offline  check the branch only; the issue and pull requests are reported as NOT CHECKED
// Exit: 0 may work here, 1 stop, 2 could not check (treat as stop).

import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const die = (m) => { console.error("taskgate: " + m); process.exit(2); };
const opt = { dir: ".", issue: 0, offline: false, json: false };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "-C") opt.dir = argv[++i] ?? die("-C needs a value");
  else if (a === "--issue") { opt.issue = Number(argv[++i]); if (!Number.isInteger(opt.issue) || opt.issue < 1) die("--issue needs a number"); }
  else if (a === "--offline") opt.offline = true;
  else if (a === "--json") opt.json = true;
  else die(`unknown option ${a}`);
}
const sh = (cmd, args, input) => execFileSync(cmd, args, { encoding: "utf8", cwd: opt.dir, input, maxBuffer: 1 << 26, stdio: ["pipe", "pipe", "pipe"] }).trim();
const git = (...a) => { try { return sh("git", a); } catch (e) { return die(`git ${a[0]} failed: ${String(e.stderr || e.message).trim().split("\n")[0]}`); } };
const gh = (path) => { try { return JSON.parse(sh("gh", ["api", path])); } catch (e) { return die(`cannot read ${path} with gh: ${String(e.stderr || e.message).trim().split("\n")[0]}`); } };

const stop = [], ok = [];
const branch = git("branch", "--show-current");
const head = git("for-each-ref", "--format=%(symref:lstrip=3)", "refs/remotes/origin/HEAD");
const m = branch.match(/^[a-z]+\/(\d+)-[A-Za-z0-9._-]+$/);
const n = opt.issue || (m ? +m[1] : 0);
if (!branch) stop.push("no branch is checked out: create the task's branch");
else if (["master", "main", "release", head].includes(branch)) stop.push(`on ${branch}: create the task's branch, <type>/<issue>-<slug>`);
else ok.push(`branch ${branch}`);
if (!n) stop.push("no issue for this work: write the task as an issue first, then name the branch <type>/<issue>-<slug> or pass --issue N");
if (m && opt.issue && +m[1] !== opt.issue) stop.push(`branch is for #${m[1]}, not #${opt.issue}`);

let next = "";
if (n && opt.offline) ok.push(`#${n} and its pull requests: NOT CHECKED (--offline)`);
else if (n) {
  const slug = git("remote", "get-url", "origin").match(/([^/:]+\/[^/:]+?)(?:\.git)?\/?$/)?.[1] ?? die("cannot tell the GitHub repository from origin");
  const issue = gh(`repos/${slug}/issues/${n}`);
  if (issue.pull_request) stop.push(`#${n} is a pull request, not an issue`);
  else if (issue.state !== "open") stop.push(`#${n} is ${issue.state}: reopen it or write a new task`);
  else {
    ok.push(`#${n} is open: ${issue.title}`);
    try { sh("node", [join(dirname(fileURLToPath(import.meta.url)), "prcheck.mjs"), "issue", "-"], (issue.body || "") + "\n"); ok.push(`#${n} is complete`); }
    catch (e) { stop.push(`#${n} is not ready to build: ${String(e.stdout || e.stderr).trim().split("\n").slice(0, 4).join("; ")}`); }
  }
  const closes = new RegExp(`\\b(close[sd]?|fix(es|ed)?|resolve[sd]?):?\\s+#${n}\\b`, "i");
  const prs = [];
  for (let page = 1; ; page++) { const p = gh(`repos/${slug}/pulls?state=open&per_page=100&page=${page}`); prs.push(...p); if (p.length < 100) break; }
  const mine = prs.filter((p) => closes.test(p.body || ""));
  const here = mine.find((p) => p.head.ref === branch);
  const others = mine.filter((p) => p !== here);
  if (others.length) stop.push(`#${n} already has ${others.map((p) => `PR #${p.number} (${p.head.ref})`).join(", ")}: finish the work there`);
  const wrong = prs.find((p) => p.head.ref === branch && p.head.repo?.full_name?.toLowerCase() === slug.toLowerCase() && !closes.test(p.body || ""));
  if (wrong) stop.push(`PR #${wrong.number} from this branch does not close #${n}`);
  next = here ? `keep working in PR #${here.number}` : `build it here, then open one pull request with "Fixes #${n}"`;
}
if (opt.json) console.log(JSON.stringify({ pass: !stop.length, branch, issue: n || null, ok, stop, next }, null, 2));
else {
  for (const s of ok) console.log("ok    " + s);
  for (const s of stop) console.log("STOP  " + s);
  console.log(stop.length ? "taskgate: STOP. Change nothing until this is fixed." : `taskgate: PASS${next ? ". Next: " + next : ""}`);
}
process.exit(stop.length ? 1 : 0);
