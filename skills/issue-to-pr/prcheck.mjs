#!/usr/bin/env node
// prcheck: local pre-check against the embeddedos-org issue forms and PR template
// (embeddedos-org/.github @ d676dde, inherited by every org repo without its own).
// CI enforcement is the org's linked-issue policy (pr-policy.yml); this catches the
// rest before review: empty sections, unticked checks, and requirement IDs
// (FR-01, NFR-01, AC-01) from the issue that the PR never mentions.
//
// Usage: node prcheck.mjs issue <file|->                 issue body as rendered by an org issue form
//        node prcheck.mjs pr <file|-> [--issue <file>]   PR body per the org PULL_REQUEST_TEMPLATE.md
//        --json for machine output. Exit 0 pass, 1 fail, 2 usage or I/O error.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Required text fields of embeddedos-org/.github/.github/ISSUE_TEMPLATE/*.yml (checkboxes excluded).
export const FORMS = {
  bug: ["What happened?", "Expected behavior", "Reproduction steps", "Version or commit", "Environment"],
  feature: ["Problem or use case", "Proposed outcome", "Scope and compatibility"],
  documentation: ["Documentation location", "What is wrong or missing?"],
};
export const PR_SECTIONS = ["Closing issue", "Summary", "Validation", "Risk and rollout"];
const NONE_OK = new Set(["risk and rollout", "scope and compatibility", "environment"]);

const norm = (h) => h.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[*_`:]/g, "").trim();
const strip = (s) => s.replace(/<!--[\s\S]*?-->/g, "").trim();
const PLACEHOLDER = /^(_no response_|tbd|todo|\.\.\.|-|\?)$/i;
const NONE = /^(none|n\/?a|no)\.?$/i;

export function sections(md) {
  const out = {};
  let cur = null, fence = null;
  for (const line of md.replace(/\r\n/g, "\n").split("\n")) {
    const f = line.match(/^\s*(`{3,}|~{3,})/);
    if (f) fence = fence === null ? f[1][0] : (f[1][0] === fence ? null : fence);
    const h = fence === null && !f && line.match(/^#{1,4}\s+(.+?)\s*#*\s*$/);
    if (h) { cur = norm(h[1]); out[cur] ??= ""; continue; } // a repeated heading adds to the first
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
  if (score < 2) return { form: null, errors: [`issue: not written with an org issue form (bug, feature, documentation); headings found: ${[...have].join(", ") || "none"}`], ids: [] };
  const errors = [];
  for (const r of FORMS[form]) {
    if (!have.has(norm(r))) { errors.push(`issue: missing section "${r}"`); continue; }
    const e = emptyMsg(r, s[norm(r)]); if (e) errors.push("issue: " + e);
  }
  return { form, errors, ids: requirementIds(strip(body || "")) };
}

// The org policy accepts only a closing keyword + an issue in the SAME repository.
export function linkedIssue(body) {
  const text = strip(body || "");
  const same = text.match(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+#(\d+)\b/i);
  if (same) return { number: +same[1], crossRepo: false };
  const cross = text.match(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+(?:[\w.-]+\/[\w.-]+#|https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/)(\d+)/i);
  return cross ? { number: +cross[1], crossRepo: true } : null;
}

export function checkPR(body, issueIds = []) {
  const s = sections(body || "");
  const errors = [];
  const link = linkedIssue(body);
  if (!link) errors.push('pr: no closing issue; write "Fixes #<number>" (an issue in this repository) under "Closing issue"');
  else if (link.crossRepo) errors.push("pr: the closing issue must be in this repository and written as #<number>; cross-repository links do not satisfy the org policy");
  for (const name of PR_SECTIONS) {
    const k = norm(name);
    if (!(k in s)) { errors.push(`pr: missing section "${name}" (org PULL_REQUEST_TEMPLATE.md)`); continue; }
    if (name === "Closing issue" || name === "Validation") continue;
    const e = emptyMsg(name, s[k]); if (e) errors.push("pr: " + e);
  }
  if ("validation" in s) {
    const lines = s.validation.split("\n").map((l) => l.trim()).filter(Boolean);
    const isBox = (l) => /^[-*]\s*\[[ xX]\]/.test(l);
    if (!lines.some((l) => !isBox(l))) errors.push('pr: "Validation" lists no commands or checks that were run (only the checklist)');
    const boxes = lines.filter(isBox);
    if (!boxes.length) errors.push('pr: "Validation" checklist was removed');
    for (const b of boxes) {
      if (/\[[xX]\]/.test(b) || /\bN\/A\b\s*[:—–-]\s*\S/.test(b)) continue;
      errors.push(`pr: "Validation" item not ticked (or N/A: reason): ${b.replace(/^[-*]\s*\[ \]\s*/, "").slice(0, 80)}`);
    }
  }
  const missing = issueIds.filter((id) => !new RegExp(`\\b${id}\\b`).test(strip(body || "")));
  if (missing.length) errors.push(`pr: does not mention ${missing.join(", ")} from the issue (say where each is implemented and verified)`);
  return { link, errors };
}

async function main() {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : null; };
  const [mode, file] = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--issue");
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
  if (mode === "pr" && file === "-" && opt("--issue") === "-") { console.error("prcheck: only one of the PR body and --issue can be read from stdin"); process.exit(2); }
  if (mode === "pr" && file) {
    const iss = opt("--issue") ? checkIssue(readIn(opt("--issue"))) : null;
    const p = checkPR(readIn(file), iss ? iss.ids : []);
    return report({ link: p.link, form: iss?.form, ids: iss?.ids, errors: [...p.errors, ...(iss ? iss.errors : [])] });
  }
  console.error(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(7, 10).join("\n").replace(/^\/\/ ?/gm, ""));
  process.exit(2);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error("prcheck: " + e.message); process.exit(2); });
