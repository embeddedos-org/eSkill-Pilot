# SkillPilot Nexus

**One skill installed, seven skills available, about 1,000 fewer tokens on every turn.**

Agent Skills cost tokens in two ways. Each installed skill's *description* goes into every turn. Its *body* loads only when the skill is used. Install six visual-explainer skills directly and you pay about 1.1k tokens per turn before you ask for anything. SkillPilot Nexus installs one router skill (about 110 tokens per turn). The router picks the right skill for the task and loads only that one.

```
agent turn ── sees 1 description (~110 tok) ── task matches ── router (~1.2k tok)
                                                                  └─ ONE skill's SKILL.md
                                                                       └─ only the references it names
```

## Skills

| Skill | Makes | Upstream | License |
|---|---|---|---|
| `teardown` | interactive 3D machine you can take apart, plus 60 fps film | [elvarofficial/teardown](https://github.com/elvarofficial/teardown) | MIT |
| `anatomy` | detailed isometric SVG of a technical object | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | MIT |
| `factory` | factory as a live 3D discrete event simulation | [AirsupHQ/factory-skill](https://github.com/AirsupHQ/factory-skill) | MIT |
| `anima` | sourced isometric biology and pharmacology figures | [Garinmckayl/anima](https://github.com/Garinmckayl/anima) | MIT |
| `tinycharts` | hand-drawn clickable statechart sheets | [tunglt1810/tinycharts](https://github.com/tunglt1810/tinycharts) | PolyForm Noncommercial |
| `seecode` | animated diagrams and charts from a JSON spec | [Aryanutkarsh/SeeCode](https://github.com/Aryanutkarsh/SeeCode) | MIT |
| `sales` | B2B outreach drafts from Sellbird's playbooks | [ethanplusai/sellbird](https://github.com/ethanplusai/sellbird) (`skills/` only) | AGPL-3.0 |
| `ui-ux` | UI layout and accessibility checklist | built in | |

## Install

Needs `git` and `node`. Individual skills have their own needs (see `skills/<name>/CARD.md`).

```bash
git clone https://github.com/srpatcha/skillpilot-nexus.git
cd skillpilot-nexus
scripts/install.sh            # all skills; or: --only seecode,anatomy
node scripts/measure.mjs      # token estimate
```

`install.sh` fetches each skill at the commit pinned in `sources.json` into `vendor/` (gitignored). It writes the router to `~/.claude/skills/skillpilot-nexus/SKILL.md`; use `--skills-dir DIR` to target another agent's skills folder. Re-running is safe: skills already at their pinned commit are skipped. If an upstream skill is *also* installed directly, the script warns you, because that cancels the saving.

## Measured

`node scripts/measure.mjs` on the pinned commits (estimate: chars / 4):

| | tokens |
|---|---|
| Descriptions, 6 skills installed directly (paid every turn) | ~1,124 |
| Description, Nexus router (paid every turn) | ~112 |
| **Saving per turn** | **~1,012** |
| Router body (paid once per routed task) | ~1,228 |
| Skill bodies (paid only for the chosen skill) | 1.0k-8.4k |

These are static estimates. Billed savings depend on your agent, prompt caching and how often the router fires. To measure them, compare token counts from real sessions.

## Layout

```
CORE/          MASTER.md (index), CONTEXT.md, TOKEN-RULES.md
skill/         SKILL.md: the router, the only skill that gets installed
skills/<name>/ CARD.md: use for / not for / needs / cost
router/        skill-detection.md (signals), task-routing.md (example prompts)
memory/        project-summary.md (decisions log)
integrations/  token-tools.md (RTK, Headroom, LLMLingua, TOON, lean-ctx)
scripts/       install.sh, check.mjs, measure.mjs
sources.json   pinned upstream repos
```

## Develop

```bash
node scripts/check.mjs   # router frontmatter, cards, routes, links, vendor pins
```

To add a skill, see "Adding a skill" in [CORE/CONTEXT.md](CORE/CONTEXT.md).

## Licenses

This repo contains only routing, cards and scripts. Upstream skills are fetched from their own repositories and keep their own licenses: see [THIRD_PARTY.md](THIRD_PARTY.md). `tinycharts` is for noncommercial use only.
