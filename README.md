# SkillPilot Nexus

**One skill installed. 129 curated skills routed by domain, ~480 searchable. About 9,100 fewer tokens on every turn.**

Agent Skills cost tokens in two ways. Each installed skill's *description* goes into every turn; its *body* loads only when the skill is used. Installing the 119 routed upstream skills directly would cost about 9.3k tokens per turn before you ask for anything. SkillPilot Nexus installs one router skill (about 120 tokens per turn). The router picks a domain, then one skill, and loads only that.

```
agent turn ── 1 description (~120 tok) ── task matches ── router (~1.3k tok)
                                                            └─ one domain index (0.3-0.9k tok)
                                                                 └─ ONE skill's SKILL.md (or find-skill for the long tail)
```

## Domains

| Domain | Examples of routed skills | Upstream |
|---|---|---|
| ui-design | `ui-ux-pro-max`, `impeccable`, `taste`, `design-md`, `frontend-design`, `web-design-guidelines` | uipro, impeccable, taste-skill, awesome-design-md, anthropics, vercel |
| frontend | `shadcn`, `heroui-*`, `daisyui`, `magic-ui`, `ui-styling`, `react-best-practices` | shadcn, heroui, daisyui, magicui, uipro, vercel, ECC |
| animation | `motion-foundations`, `motion-patterns`, `react-view-transitions` | ECC, vercel |
| brand-graphics | `brand`, `design`, `banner-design`, `slides`, `theme-factory` | uipro, anthropics |
| visuals | `teardown`, `anatomy`, `factory`, `anima`, `tinycharts`, `seecode`, `algorithmic-art` | 6 single repos, anthropics |
| engineering | `brainstorming`, `writing-plans`, `test-driven-development`, `systematic-debugging`, `to-spec`, `mcp-builder` | superpowers, mattpocock, openai, anthropics |
| delivery | `issue-to-pr`, `ziw-triage`, `ziw-implement`, `ziw-pr`, `ziw-code-review`, `pr-reviewer`, `pr-queue-digest`, `using-git-worktrees` | built in, zaks, gh-skills, mattpocock, superpowers, openai |
| architecture | `system-architect`, `api-design`, `database-migrations`, `codebase-design`, `kubernetes-patterns` | built in, ECC, mattpocock |
| quality | `web-qa`, `webapp-testing`, `playwright`, `accessibility`, `security-threat-model` | built in, anthropics, openai, ECC |
| documents | `local-files`, `docx`, `xlsx`, `pptx`, `pdf`, `internal-comms` | built in, anthropics |
| business | `sales`, `market-research`, `marketing-campaign`, `seo`, `investor-materials` | sellbird, ECC |
| tokens | `log-trim`, `repo-map`, `code-first`, `context-handoff`, `token-stats` | built in, ECC |

Full rows with folders and body costs: [router/domains/](router/domains/). Department → domain map and approval rules: [router/departments.md](router/departments.md). What was evaluated and why each repo was or wasn't adopted: [integrations/skill-library.md](integrations/skill-library.md).

**Long tail:** `node scripts/find-skill.mjs "terraform modules"` searches every installed skill (all 328 ECC skills, all suites) and prints the top 5 with folder and cost.

### Built-in token savers (scripts tested by `node scripts/test.mjs`)

| Skill | Does |
|---|---|
| `log-trim` | build/test/simulator log → errors with context, repeats collapsed (341 → 15 lines on the gcc fixture) |
| `repo-map` | repo map (dirs, symbols, includes) and diff map (touched functions) |
| `local-files` | PDF pages, DOCX/XLSX/PPTX text, OCR, image resize/convert/dedupe, locally |
| `code-first` | code → tool → smallest-model ladder; budgets and stop rules |
| `context-handoff` | compact `handoff.md` for /compact, new sessions and subagents |
| `token-stats` | real token usage per session from Claude Code transcripts |

### Issue → PR delivery

Every change starts as an issue written with a form in `.github/ISSUE_TEMPLATE/` (requirements `FR-01`, criteria `AC-01`) and ends as a PR that links it and traces every ID to an implementation and a verification. `skills/issue-to-pr/prcheck.mjs` checks both, locally and in CI (`pr-requirements`); `ci` (`nexus-check`) runs the secret scan, `check.mjs` and `test.mjs`. Rules, status and the proposed branch ruleset: [CORE/DELIVERY.md](CORE/DELIVERY.md).

## Install

Needs `git` and `node`. Individual skills have their own needs (see `skills/<name>/CARD.md`).

```bash
git clone git@github.com:embeddedos-org/eSkill-Pilot.git
cd eSkill-Pilot
scripts/install.sh                      # everything (~430 MB in vendor/, measured 2026-12-14)
scripts/install.sh --only uipro,shadcn  # or pick sources; suite skill names also work
node scripts/measure.mjs                # token estimate
```

`install.sh` fetches each source at the commit pinned in `sources.json` into `vendor/` (gitignored), using sparse checkouts where only a skills folder is needed. Suites (several skills from one repo) share one checkout. It writes the router to `~/.claude/skills/skillpilot-nexus/SKILL.md`; use `--skills-dir DIR` for another agent. Re-running skips sources already at their pin. If a routed skill is *also* installed directly in the skills dir, the script warns: that cancels the saving.

## Measured

`node scripts/measure.mjs` with all sources installed (estimate: chars / 4):

| | tokens |
|---|---|
| Descriptions of the 119 routed upstream skills, installed directly (every turn) | ~9,256 |
| Description, Nexus router (every turn) | ~121 |
| **Saving per turn** | **~9,135** |
| Router body + one domain index (once per routed task) | ~1,600-2,250 |
| Skill body (only the chosen one) | 0.3k-8.4k |

Static estimates. Billed savings depend on the agent, prompt caching and how often the router fires; measure real sessions with `token-stats`.

## Layout

```
.github/         issue forms, PR template, CODEOWNERS, workflows ci + pr-requirements
CORE/            MASTER.md (index), CONTEXT.md, TOKEN-RULES.md, PLATFORM.md (company-platform roadmap), DELIVERY.md
skill/SKILL.md   the router, the only skill that gets installed
router/domains/  one index per domain: task → skill → folder → cost
router/          departments.md, skill-detection.md (domain signals), task-routing.md (eval prompts)
skills/<name>/   CARD.md per skill or suite; built-in scripts live here too
scripts/         install.sh, check.mjs, test.mjs, measure.mjs, find-skill.mjs
integrations/    skill-library.md, token-tools.md, embeddedos-token-plan.md
sources.json     pinned upstream repos, suites, built-ins
tests/           fixtures for test.mjs
```

## Develop

```bash
node scripts/check.mjs   # router + budgets, domain rows match sources.json dirs, cards, examples, links, pins, no vendor/ in git
node scripts/test.mjs    # built-in scripts, prcheck, find-skill ranking (needs git, rg, python3, vendor/)
```

To add a skill, see "Adding a skill" in [CORE/CONTEXT.md](CORE/CONTEXT.md).

## Licenses

This repo contains only routing, cards and scripts. Upstream skills are fetched from their own repositories and keep their own licenses: see [THIRD_PARTY.md](THIRD_PARTY.md). `tinycharts` is noncommercial only; `vercel-labs/agent-skills` states no license.
