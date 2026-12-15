// Shared helpers for measure.mjs and check.mjs.

// Return the frontmatter `description` of a SKILL.md, or "".
export function description(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return "";
  const lines = m[1].split("\n");
  const i = lines.findIndex((l) => l.startsWith("description:"));
  if (i < 0) return "";
  let out = lines[i].replace(/^description:\s*/, "");
  // folded/multi-line values: take indented continuation lines
  for (let j = i + 1; j < lines.length && /^\s+\S/.test(lines[j]); j++) out += " " + lines[j].trim();
  return out.replace(/^["'>|]-?\s*/, "").replace(/["']$/, "");
}
