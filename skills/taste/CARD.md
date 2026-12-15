# taste

Upstream: [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) @ `952435f` · MIT
Folder: `vendor/taste/skills/taste-skill`

- **What:** Anti-generic frontend skill: professional company websites with art direction, dealt layouts, copy lint, photos, icons and a quality gate.
- **Use for:** A whole marketing/company website where the look matters most.
- **Not for:** A single component or app UI (`ui-ux-pro-max`, `impeccable`). Heavy: body ~7.7k tok plus references it names.
- **Routed:** `taste`. Rows, dirs and body costs: `router/domains/*.md`.
- **Needs:** node (scripts/gate.mjs, copy-lint, photos, icons).
- **Note:** ~35 MB: the skill uses its assets/ folder. Its frontmatter quality-gate hook runs only when Claude Code loads it as a normal skill, not through Nexus; run scripts/gate.mjs yourself.
