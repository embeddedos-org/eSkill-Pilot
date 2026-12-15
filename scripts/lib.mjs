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

// Routed skills of a sources.json entry as [{ name, dir }], dir relative to the repo root.
// A suite lists `provides` as names (dir = name) or { name, dir } when the name would collide.
export function skillDirs(entry) {
  const base = ["vendor", entry.name, entry.skill_path].filter((p) => p && p !== ".").join("/");
  if (entry.mode !== "suite") return [{ name: entry.name, dir: base }];
  return entry.provides.map((p) => (typeof p === "string" ? { name: p, dir: `${base}/${p}` } : { name: p.name, dir: `${base}/${p.dir}` }));
}

// Routed skill names of a sources.json entry.
export function routed(entry) {
  return skillDirs(entry).map((s) => s.name);
}
