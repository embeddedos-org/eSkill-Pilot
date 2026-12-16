#!/usr/bin/env node
// prcheck: is this issue an implementation-ready requirement, and does this PR link one
// and prove it (traceability table, checklists, evidence)? Rules: CORE/DELIVERY.md.
//
// Usage: node prcheck.mjs issue <file|->                 issue body as rendered by .github/ISSUE_TEMPLATE forms
//        node prcheck.mjs pr <file|-> [--issue <file>]   PR body per .github/pull_request_template.md
//        node prcheck.mjs github [--issue <file>]        CI: PR from $GITHUB_EVENT_PATH, linked issue via the API
//        --json for machine output. Exit 0 pass, 1 fail, 2 usage or I/O error.

import { readFileSync, appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Required sections per issue form (labels in .github/ISSUE_TEMPLATE/*.yml).
export const FORMS = {
  feature: ["Problem statement", "Objective", "Functional requirements", "Acceptance criteria", "Architecture impact",
    "Dependencies", "Verification plan", "Security considerations", "Documentation impact"],
  bug: ["Observed behavior", "Expected behavior", "Steps to reproduce", "Affected components", "Acceptance criteria",
    "Verification plan", "Security considerations"],
  architecture: ["Context", "Decision", "Alternatives considered", "Consequences", "Affected components",
    "Acceptance criteria", "Verification plan", "Security considerations", "Documentation impact"],
  security: ["Weakness", "Impact", "Proposed control", "Acceptance criteria", "Verification plan", "Documentation impact"],
};
// Sections where "None" / "N/A" is a valid answer (it must still be written).
const NONE_OK = new Set(["dependencies", "documentation impact", "security considerations", "architecture impact",
  "limitations", "consequences", "alternatives considered"]);
const PR_SECTIONS = ["Linked issue", "Summary", "Requirements traceability", "Architecture compliance", "Testing",
  "Security", "Documentation", "Evidence", "Limitations", "Declaration"];
const CHECKLISTS = ["Architecture compliance", "Testing", "Security", "Documentation", "Declaration"];

const norm = (h) => h.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[*_`:]/g, "").trim();
const strip = (s) => s.replace(/<!--[\s\S]*?-->/g, "").trim();
const PLACEHOLDER = /^(_no response_|tbd|todo|\.\.\.|-|\?)$/i;
const NONE = /^(none|n\/?a|no)\.?$/i;

// "## Heading" / "### Heading" -> { "heading": "content" } (content until the next heading)
export function sections(md) {
  const out = {};
  let cur = null;
  for (const line of md.replace(/\r\n/g, "\n").split("\n")) {
    const h = line.match(/^#{1,4}\s+(.+?)\s*#*\s*$/);
    if (h) { cur = norm(h[1]); out[cur] = ""; continue; }
    if (cur !== null) out[cur] += line + "\n";
  }
  for (const k of Object.keys(out)) out[k] = strip(out[k]);
  return out;
}

const emptyMsg = (name, text) => {
  if (!text || PLACEHOLDER.test(text)) return `"${name}" is empty`;
  if (NONE.test(text) && !NONE_OK.has(norm(name))) return `"${name}" cannot be "${text}"`;
  return null;
};

export const requirementIds = (md) => [...new Set(md.match(/\b(?:FR|NFR|AC)-\d+\b/g) || [])].sort();

export function checkIssue(body) {
  const s = sections(body || "");
  const have = new Set(Object.keys(s));
  const [form, score] = Object.entries(FORMS)
    .map(([k, req]) => [k, req.filter((r) => have.has(norm(r))).length])
    .sort((a, b) => b[1] - a[1])[0];
  if (score < 3) return { form: null, errors: [`issue: not written with an issue form (.github/ISSUE_TEMPLATE); headings found: ${[...have].join(", ") || "none"}`], ids: [] };
  const errors = [];
  for (const r of FORMS[form]) {
    if (!have.has(norm(r))) { errors.push(`issue: missing section "${r}"`); continue; }
    const e = emptyMsg(r, s[norm(r)]); if (e) errors.push("issue: " + e);
  }
  const ac = s["acceptance criteria"] || "";
  if (ac && !/^\s*([-*]|\d+[.)]|AC-\d+|given\b)/im.test(ac)) errors.push('issue: "Acceptance criteria" needs at least one list item (testable condition)');
  return { form, errors, ids: requirementIds(body || "") };
}

export function linkedIssue(body) {
  const m = (body || "").match(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+(?:([\w.-]+\/[\w.-]+)#|https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/issues\/|#)(\d+)\b/i);
  return m ? { repo: m[1] || m[2] || null, number: +m[3] } : null;
}

function tableRows(text) {
  return text.split("\n").filter((l) => l.trim().startsWith("|"))
    .map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()))
    .filter((cells) => !cells.every((c) => /^:?-{2,}:?$/.test(c)));
}

export function checkPR(body, issueIds = []) {
  const s = sections(body || "");
  const errors = [];
  const link = linkedIssue(body);
  if (!link) errors.push('pr: no linked issue; write "Closes #<number>" under "Linked issue"');
  for (const name of PR_SECTIONS) {
    const k = norm(name);
    if (!(k in s)) { errors.push(`pr: missing section "${name}" (use .github/pull_request_template.md)`); continue; }
    if (CHECKLISTS.includes(name) || name === "Linked issue" || name === "Requirements traceability") continue;
    const e = emptyMsg(name, s[k]); if (e) errors.push("pr: " + e);
  }
  // traceability: header row, then rows with requirement | implementation | verification all filled
  if ("requirements traceability" in s) {
    const [, ...rows] = tableRows(s["requirements traceability"]);
    const good = rows.filter((c) => c.length >= 3 && c.slice(0, 3).every((x) => x && !PLACEHOLDER.test(x)));
    if (!good.length) errors.push("pr: traceability table has no complete row (requirement | implementation | verification)");
    const covered = good.map((c) => c.join(" ")).join(" ");
    const missing = issueIds.filter((id) => !new RegExp(`\\b${id}\\b`).test(covered));
    if (missing.length) errors.push(`pr: traceability table does not cover ${missing.join(", ")} from the issue`);
  }
  // checklists: every box ticked, or "N/A: reason" (Declaration: ticked only)
  for (const name of CHECKLISTS) {
    const text = s[norm(name)];
    if (text === undefined) continue;
    const boxes = text.split("\n").filter((l) => /^\s*[-*]\s*\[[ xX]\]/.test(l));
    if (!boxes.length) { errors.push(`pr: "${name}" checklist was removed`); continue; }
    for (const b of boxes) {
      if (/\[[xX]\]/.test(b)) continue;
      const item = b.replace(/^\s*[-*]\s*\[ \]\s*/, "").trim();
      if (name !== "Declaration" && /\bN\/A\b\s*[:—–-]\s*\S/.test(b)) continue;
      errors.push(`pr: "${name}" item not ticked${name === "Declaration" ? "" : " (or N/A: reason)"}: ${item.slice(0, 80)}`);
    }
  }
  return { link, errors };
}

// ---------- CLI ----------
async function main() {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
  const pos = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--issue");
  const [mode, file] = pos;
  const readIn = (f) => readFileSync(f === "-" ? 0 : f, "utf8");
  const report = (r) => {
    const ok = r.errors.length === 0;
    if (json) console.log(JSON.stringify({ ok, ...r }, null, 2));
    else {
      console.log(`prcheck ${mode}: ${ok ? "PASS" : `FAIL (${r.errors.length})`}${r.form ? `  form=${r.form}` : ""}${r.link ? `  issue=#${r.link.number}` : ""}${r.ids?.length ? `  ids=${r.ids.join(",")}` : ""}`);
      for (const e of r.errors) console.log(" - " + e);
    }
    process.exit(ok ? 0 : 1);
  };

  if (mode === "issue" && file) return report(checkIssue(readIn(file)));
  if (mode === "pr" && file) {
    const iss = opt("--issue") ? checkIssue(readIn(opt("--issue"))) : null;
    const p = checkPR(readIn(file), iss ? iss.ids : []);
    return report({ link: p.link, form: iss?.form, ids: iss?.ids, errors: [...p.errors, ...(iss ? iss.errors : [])] });
  }
  if (mode === "github") {
    const ev = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH || "", "utf8"));
    const pr = ev.pull_request;
    if (!pr) { console.error("prcheck github: event has no pull_request"); process.exit(2); }
    const p = checkPR(pr.body || "");
    const errors = [...p.errors];
    let iss = null;
    if (p.link) {
      let body = null;
      if (opt("--issue")) body = readIn(opt("--issue"));
      else {
        const repo = p.link.repo || process.env.GITHUB_REPOSITORY;
        const res = await fetch(`https://api.github.com/repos/${repo}/issues/${p.link.number}`, {
          headers: { Accept: "application/vnd.github+json", "User-Agent": "prcheck", ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
        });
        if (!res.ok) errors.push(`linked issue ${repo}#${p.link.number}: HTTP ${res.status}`);
        else {
          const i = await res.json();
          if (i.pull_request) errors.push(`#${p.link.number} is a pull request; link the issue it implements`);
          else if (i.state !== "open") errors.push(`linked issue #${p.link.number} is ${i.state}; link an open issue`);
          else body = i.body || "";
        }
      }
      if (body !== null) {
        iss = checkIssue(body);
        errors.push(...iss.errors);
        errors.push(...checkPR(pr.body || "", iss.ids).errors.filter((e) => e.includes("does not cover")));
      }
    }
    const r = { link: p.link, form: iss?.form, ids: iss?.ids, errors };
    for (const e of errors) console.log(`::error title=pr-requirements::${e}`);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      `## pr-requirements: ${errors.length ? "FAIL" : "PASS"}\n\n${errors.map((e) => `- ${e}`).join("\n") || "Linked issue is complete and the PR traces every requirement."}\n\nRules: CORE/DELIVERY.md\n`);
    return report(r);
  }
  console.error(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(4, 8).join("\n").replace(/^\/\/ ?/gm, ""));
  process.exit(2);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error("prcheck: " + e.message); process.exit(2); });
