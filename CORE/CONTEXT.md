# CONTEXT

**SkillPilot Nexus** is a local-first router for Agent Skills. It installs one skill (`skillpilot-nexus`) into the agent's skills directory and keeps the real skills in `vendor/`, fetched at pinned commits. The agent pays for one short description per turn; on a matching task it reads the router, one domain index, and one skill body.

Routing is two-level: `skill/SKILL.md` picks one of 15 domains, `router/domains/<domain>.md` lists curated skills with folder and cost, and `scripts/find-skill.mjs` searches every installed skill for the long tail. The full list of sources and licenses is in `sources.json` and [../THIRD_PARTY.md](../THIRD_PARTY.md); the table below lists the first sources only.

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
| ui-ux-pro-max | UI/UX decisions and reviews | nextlevelbuilder/ui-ux-pro-max-skill (suite `uipro`) | MIT |
| ui-styling | shadcn/ui + Tailwind | same suite | MIT |
| design-system | design tokens, component specs | same suite | MIT |
| brand | brand voice and assets | same suite | MIT |
| design | logo, icons, CIP, social photos | same suite | MIT |
| banner-design | banners | same suite | MIT |
| slides | HTML decks | same suite | MIT |
| ui-ux | built-in design checklist (fallback) | none | this repo |
| log-trim, repo-map, local-files, code-first, context-handoff, token-stats | built-in token savers (scripts in `skills/<name>/`) | none | this repo |

## Layout

- `skill/SKILL.md` is the router template. `install.sh` renders `@NEXUS_HOME@` to the absolute repo path and writes it to `~/.claude/skills/skillpilot-nexus/SKILL.md`.
- `vendor/` is gitignored. Never commit upstream code.
- `scripts/check.mjs` must pass before every commit (CI runs it as `nexus-check`). It also enforces budgets: router description ≤500 chars, router ≤1.6k tok, each domain index ≤1.2k tok; split a domain rather than raise a budget. `scripts/measure.mjs` reports the token estimate.
- Changes go through an issue and a PR that traces it: [DELIVERY.md](DELIVERY.md).

## Adding a skill

1. Add an entry to `sources.json` (repo, full commit SHA, `skill_path`, license; `sparse` if only part of the repo is needed). If one repo ships several skills that reference each other, use `"mode": "suite"` with `provides: [names]`; each name is routed at `<skill_path>/<name>/SKILL.md`.
2. Write `skills/<name>/CARD.md` (use for / not for / needs / cost); a suite may have one card `skills/<suite>/CARD.md`.
3. Add one row to the right `router/domains/<domain>.md` (`| task | \`name\` | \`dir\` | cost |`; `check.mjs` verifies the dir against `sources.json`) and a tie-breaker if it overlaps a row. Large suites: route only the skills that win a real task; `find-skill` reaches the rest.
4. Add at least one example to `router/task-routing.md`.
5. `scripts/install.sh --only <name>`, then `node scripts/check.mjs` and `node scripts/measure.mjs`.
6. Built-in skill with a script: add it to `builtin` in `sources.json`, keep the script in `skills/<name>/`, add a case to `scripts/test.mjs`.
