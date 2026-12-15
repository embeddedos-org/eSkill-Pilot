# TOKEN-RULES

## When using a skill through Nexus
1. One skill per task. Ask one question rather than load a second skill.
2. Read the skill's SKILL.md once. Read only the references it names for this task.
3. Open at most one example, the closest one.
4. Never print generated HTML/SVG, bundles, lockfiles or binaries. Check with the skill's scripts or `grep`.
5. Trim command output: `| tail -n 40`, or `rtk <cmd>` when RTK is installed.
6. Keep working notes in files, not in chat.

## When editing Nexus
1. The router description must stay short: it is paid on every turn. `check.mjs` enforces <= 1024 chars; aim for under 500.
2. Every byte in `skill/SKILL.md` is paid on every routed task; every byte of a domain index on every task in that domain. Put detail in cards, not in the router. Keep each domain index under ~1k tok; split a domain before it grows past that.
3. Measure before and after a change: `node scripts/measure.mjs`. Estimates are chars/4; confirm real savings by comparing session token counts.
4. Don't stack compression layers that remove the same information. Check that the task still succeeds after each one.
