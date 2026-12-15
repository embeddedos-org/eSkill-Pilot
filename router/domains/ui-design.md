# Domain: UI/UX and visual design quality

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Decide how a screen/page should look: style, palette, font pairing, layout; UX/accessibility review | `ui-ux-pro-max` | `vendor/uipro/.claude/skills/ui-ux-pro-max` | ~4.7k |
| Polish, critique or audit an existing frontend; "make it look less generic"; design vocabulary | `impeccable` | `vendor/impeccable/.claude/skills/impeccable` | ~1.9k |
| A full company/marketing website with strong art direction (anti-generic, reference-driven) | `taste` | `vendor/taste/skills/taste-skill` | ~7.7k |
| "Make it look like <brand>": a real brand's design system as a DESIGN.md | `design-md` | `vendor/design-md/design-md` | 1 file ~2-5k |
| New UI with a distinctive, intentional look (short guide) | `frontend-design` | `vendor/anthropic/skills/frontend-design` | ~2.3k |
| Review UI code against web interface guidelines (checklist) | `web-design-guidelines` | `vendor/vercel/skills/web-design-guidelines` | ~0.5k |
| Turn a Figma design into code (needs the Figma MCP server) | `figma-implement-design` | `vendor/openai/skills/.curated/figma-implement-design` | ~2.9k |
| UI review when the skills above are not installed | `ui-ux` | `skills/ui-ux` | ~0.6k |

Tie-breakers: decide/review → `ui-ux-pro-max`; polish an existing UI → `impeccable`; whole marketing site → `taste`; quick checklist → `web-design-guidelines`. `design-md`: `ls` the folder, read only the one closest `<brand>/DESIGN.md`. Writing component code → domain `frontend`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
