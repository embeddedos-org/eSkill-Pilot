#!/usr/bin/env node
// tokstats: real token usage from Claude Code session transcripts (not estimates).
// Reports billed-style counts the API returned (input, cache write, cache read, output),
// tool calls per tool, and how much context each tool's results added (chars/4 estimate).
//
// Usage: node tokstats.mjs [session.jsonl ...] [--project DIR] [--last N] [--json]
//   no files: the N most recent sessions (default 5) of the project for the current dir
//   --project DIR: a project folder under ~/.claude/projects, or a repo path
// Subagent transcripts (<session>/subagents/*.jsonl) are counted with their session.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, basename, resolve } from "node:path";
import { homedir } from "node:os";

const args = process.argv.slice(2);
let project = process.cwd(), last = 5, json = false;
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--project") project = args[++i];
  else if (args[i] === "--last") last = +args[++i];
  else if (args[i] === "--json") json = true;
  else if (args[i] === "-h" || args[i] === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 9).join("\n")); process.exit(0); }
  else files.push(args[i]);
}

const ROOT = join(homedir(), ".claude", "projects");
if (!files.length) {
  // Claude Code names a project folder after its path with every non-alphanumeric char -> "-"
  const abs = resolve(project); // "." or a relative path must become the absolute path Claude Code used
  const dir = abs.startsWith(ROOT) ? abs : join(ROOT, abs.replace(/[^A-Za-z0-9]/g, "-"));
  if (!existsSync(dir)) { console.error(`no transcripts at ${dir}`); process.exit(1); }
  files.push(...readdirSync(dir).filter((f) => f.endsWith(".jsonl")).map((f) => join(dir, f))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs).slice(0, last));
}

function parse(file, s) {
  const toolName = new Map();
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (!line) continue;
    let e; try { e = JSON.parse(line); } catch { s.skipped++; continue; }
    if (e.type === "assistant" && e.message) {
      const m = e.message;
      for (const c of m.content || []) if (c.type === "tool_use") {
        toolName.set(c.id, c.name);
        s.tools[c.name] = (s.tools[c.name] || 0) + 1;
      }
      // one API response is split into one entry per content block: count usage once per id
      const id = m.id || e.requestId || e.uuid;
      if (m.usage && !s.seen.has(id)) {
        s.seen.add(id);
        const u = m.usage;
        s.requests++;
        s.input += u.input_tokens || 0;
        s.cacheWrite += u.cache_creation_input_tokens || 0;
        s.cacheRead += u.cache_read_input_tokens || 0;
        s.output += u.output_tokens || 0;
        s.thinking += u.output_tokens_details?.thinking_tokens || 0;
        if (m.model) s.models[m.model] = (s.models[m.model] || 0) + 1;
      }
    } else if (e.type === "user" && Array.isArray(e.message?.content)) {
      for (const c of e.message.content) if (c.type === "tool_result") {
        const len = typeof c.content === "string" ? c.content.length : JSON.stringify(c.content ?? "").length;
        const name = toolName.get(c.tool_use_id) || "?";
        s.resultChars[name] = (s.resultChars[name] || 0) + len;
        s.biggest.push({ tool: name, chars: len });
      }
    }
  }
}

const sessions = files.map((file) => {
  const s = { session: basename(file, ".jsonl"), requests: 0, input: 0, cacheWrite: 0, cacheRead: 0, output: 0,
    thinking: 0, models: {}, tools: {}, resultChars: {}, biggest: [], seen: new Set(), subagents: 0, skipped: 0 };
  parse(file, s);
  const sub = join(file.replace(/\.jsonl$/, ""), "subagents");
  if (existsSync(sub)) for (const f of readdirSync(sub).filter((f) => f.endsWith(".jsonl"))) { s.subagents++; parse(join(sub, f), s); }
  s.biggest = s.biggest.sort((a, b) => b.chars - a.chars).slice(0, 3);
  delete s.seen;
  return s;
});

if (json) { console.log(JSON.stringify(sessions, null, 2)); process.exit(0); }

const k = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "k" : String(n));
for (const s of sessions) {
  const totalIn = s.input + s.cacheWrite + s.cacheRead;
  console.log(`session ${s.session.slice(0, 8)}  requests ${s.requests}${s.subagents ? ` (incl. ${s.subagents} subagents)` : ""}  models ${Object.keys(s.models).join(",") || "-"}`);
  console.log(`  input ${k(totalIn)} = uncached ${k(s.input)} + cache write ${k(s.cacheWrite)} + cache read ${k(s.cacheRead)} (${totalIn ? Math.round((100 * s.cacheRead) / totalIn) : 0}% read from cache)`);
  console.log(`  output ${k(s.output)} (thinking ${k(s.thinking)})`);
  if (s.skipped) console.log(`  WARNING: skipped ${s.skipped} line(s) that are not valid JSON; totals may be low`);
  const tools = Object.entries(s.tools).sort((a, b) => (s.resultChars[b[0]] || 0) - (s.resultChars[a[0]] || 0));
  if (tools.length) console.log("  tool results added ~tok (calls): " + tools.map(([t, n]) => `${t} ${k(Math.round((s.resultChars[t] || 0) / 4))} (${n})`).join(", "));
  if (s.biggest.length) console.log("  largest results ~tok: " + s.biggest.map((b) => `${b.tool} ${k(Math.round(b.chars / 4))}`).join(", "));
}
console.log("\nToken counts are the API's usage fields. Tool-result sizes are chars/4 estimates.");
