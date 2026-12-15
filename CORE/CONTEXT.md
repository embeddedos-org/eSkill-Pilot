# CONTEXT

**SkillPilot Nexus** is a local-first router for Agent Skills. It installs one skill (`skillpilot-nexus`) into the agent's skills directory and keeps the real skills in `vendor/`, fetched at pinned commits. The agent pays for one short description per turn and loads one skill body only when a task needs it.

## Skills

| Name | Kind | Upstream | License |
|---|---|---|---|
| teardown | 3D machine simulator | elvarofficial/teardown | MIT |
| anatomy | isometric technical SVG | wheresryan22/anatomy | MIT |
| factory | factory DES in 3D | AirsupHQ/factory-skill | MIT |
| anima | biology figures | Garinmckayl/anima | MIT |
| tinycharts | playable statechart sheets | tunglt1810/tinycharts | PolyForm Noncommercial |
| seecode | diagrams from JSON spec | Aryanutkarsh/SeeCode | MIT |
| sales | B2B outreach playbooks (Markdown only) | ethanplusai/sellbird | AGPL-3.0 |
| ui-ux | built-in design checklist | none | this repo |

## Layout

- `skill/SKILL.md` is the router template. `install.sh` renders `@NEXUS_HOME@` to the absolute repo path and writes it to `~/.claude/skills/skillpilot-nexus/SKILL.md`.
- `vendor/` is gitignored. Never commit upstream code.
- `scripts/check.mjs` must pass before every commit. `scripts/measure.mjs` reports the token estimate.

## Adding a skill

1. Add an entry to `sources.json` (repo, full commit SHA, `skill_path`, license; `sparse` if only part of the repo is needed).
2. Write `skills/<name>/CARD.md` (use for / not for / needs / cost).
3. Add one row to each table in `skill/SKILL.md` and a tie-breaker if it overlaps an existing skill.
4. Add at least one example to `router/task-routing.md`.
5. `scripts/install.sh --only <name>`, then `node scripts/check.mjs` and `node scripts/measure.mjs`.
