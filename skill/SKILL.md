---
name: skillpilot-nexus
description: Router for visual-explainer, UI/UX and sales-writing skills. Use when asked to illustrate, diagram, chart, simulate or take apart something - machines and mechanisms (3D teardown or isometric figure), factories and production lines, biology or drug mechanisms, playable statecharts, software or data diagrams - for UI/UX design work, or to write or plan B2B sales outreach (cold email, objections, qualification). Loads only the one matching skill.
---

# SkillPilot Nexus router

Loads ONE skill on demand. Do not read other files in this repo unless step 1 stays ambiguous.

## 1. Pick exactly one skill

| Request looks like | Skill | Output | Body cost |
|---|---|---|---|
| Machine or mechanism as interactive 3D: take apart, cutaway, exploded view, simulator, video tour | `teardown` | 3D HTML page, 60 fps film | ~2.9k tok |
| Isometric SVG figure of a technical object for docs, blog, landing page | `anatomy` | SVG/HTML card | ~8.4k tok |
| Factory or production line with throughput, takt, buffers, bottleneck | `factory` | 3D discrete-event-sim HTML | ~3.5k tok |
| Biology: human/animal anatomy, neurons, receptors, drugs, cells, molecules | `anima` | sourced isometric SVG | ~8.0k tok |
| Process or place as a clickable hand-drawn statechart sheet with events | `tinycharts` | HTML sheet, SVG/PNG/GIF | ~2.4k tok |
| Software, system, data or everyday diagram; charts; convert Mermaid/DOT/PlantUML/D2/SQL/CSV; export PNG/SVG/GIF/MP4 | `seecode` | HTML from JSON spec | ~1.0k tok |
| Screen, component, layout, design system, UX review | `ui-ux` | code + critique | ~0.6k tok |
| B2B sales: cold email, follow-ups, objections, lead qualification, prospecting plan, social posts | `sales` | text you review | 1-2 files, ~1-3.5k tok each |

Tie-breakers (apply in order):
1. Not a visual, UI or sales-writing task: this router does not apply. Stop.
2. "Anatomy" of a body, organ, cell or drug: `anima`. Of a machine: `anatomy`.
3. Numbers about a production flow (rate, takt, WIP): `factory`, even if machines are named.
4. 3D, simulator, take-apart, or video: `teardown`. Static or 2.5D figure for a page: `anatomy`.
5. Chart or software diagram: `seecode` (cheapest). Playable states and events: `tinycharts`.
6. Still two candidates: ask the user one short question. Never load two skills.

## 2. Load it

`NEXUS_HOME=@NEXUS_HOME@`

| Skill | SKILL_DIR |
|---|---|
| teardown | `@NEXUS_HOME@/vendor/teardown` |
| anatomy | `@NEXUS_HOME@/vendor/anatomy` |
| factory | `@NEXUS_HOME@/vendor/factory` |
| anima | `@NEXUS_HOME@/vendor/anima` |
| tinycharts | `@NEXUS_HOME@/vendor/tinycharts/tinycharts` |
| seecode | `@NEXUS_HOME@/vendor/seecode/skills/seecode` |
| ui-ux | `@NEXUS_HOME@/skills/ui-ux` (read `CARD.md`, built in) |
| sales | `@NEXUS_HOME@/vendor/sales/skills` (knowledge files, see 2b) |

1. If SKILL_DIR is missing, tell the user to run `@NEXUS_HOME@/scripts/install.sh --only <skill>`. Do not clone it yourself.
2. `ui-ux`: read `CARD.md`. `sales`: go to 2b. Others: read `$SKILL_DIR/SKILL.md` in full. It is the authoritative instruction set; follow it.
3. In that file, relative paths, `$SKILL_DIR`, `<skill>` and "this skill's folder" all mean SKILL_DIR. Prefix shell commands with `SKILL_DIR="<path>"`.
4. Before a first-run dependency install (`npm install`, `npx playwright install`, installing `bun`), ask the user: it downloads third-party code.

### 2b. `sales` loads files, not a SKILL.md

Read only the file(s) for the task, never the whole folder:

| Task | File(s) in SKILL_DIR |
|---|---|
| Write a cold email or sequence | `email_frameworks.md` (+ `signal_playbook.md` if there is a trigger event) |
| Reply to an objection | `objection_handling.md` |
| Qualify or score leads | `lead_qualification.md` |
| Find prospects, plan an account | `prospecting_tactics.md`, `account_navigation.md` |
| When to make an offer, closing | `offer_strategy.md` |
| Overall approach and tone | `sales_methodology.md` |
| Prospect is a startup founder | add `selling_to_startups.md` |
| LinkedIn outreach | `linkedin_outreach.md` (read its risk section first) |
| Social post | `posting_to_social.md` + the one matching `social_*.md` |

These are writing guides only. Draft text for the user to review. Never send email, post, or message anyone. Never invent facts about a prospect. Running the full Sellbird platform is a separate install: point the user to its README.

## 3. Token rules while working

- Read only the references the skill's SKILL.md names for this task. Never read all of `references/` or `examples/`.
- Open at most one example: the closest one.
- Never print generated HTML/SVG, bundles (`vendor/*.bundle.js`), lockfiles or binaries. Use the skill's check scripts or `grep`.
- Pipe long build/check output through `tail -n 40` (or `rtk` if installed).
- Keep the figure's working notes in the output folder, not in chat.
