# SkillPilot Nexus

**One skill installed. 194 curated skills routed by domain, ~680 searchable. About 13,200 fewer tokens on every turn.**

Agent Skills cost tokens in two ways. Each installed skill's *description* goes into every turn; its *body* loads only when the skill is used. Installing the 170 routed upstream skills directly would cost about 13.3k tokens per turn before you ask for anything. SkillPilot Nexus installs one router skill (about 120 tokens per turn). The router picks a domain, then one skill, and loads only that.

```
agent turn ── 1 description (~120 tok) ── task matches ── router (~1.5k tok)
                                                            └─ one domain index (0.3-1.0k tok)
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
| architecture | `eos-architecture`, `system-architect`, `api-design`, `database-migrations`, `fastapi-patterns`, `golang-patterns`, `kubernetes-patterns` | built in, ECC, mattpocock |
| embedded | `embedded-c-review`, `secure-boot-review`, `ebuild`, `eosim`, `cmake`, `zephyr`, `linker-scripts`, `fuzzing`, `valgrind` | built in (org), lowlevel, ECC |
| hardware | `use-kicad-cli`, `cad-pcb`, `systemverilog`, `fpga` | FradSer/dotclaude, text-to-cad, Mindrally |
| languages | `python-patterns`, `typescript-patterns`, `rust-patterns`, `django-patterns`, `swiftui-patterns`, `bash-scripting` | ECC, Mindrally |
| quality | `web-qa`, `webapp-testing`, `playwright`, `accessibility`, `security-threat-model` | built in, anthropics, openai, ECC |
| documents | `local-files`, `docx`, `xlsx`, `pptx`, `pdf`, `internal-comms` | built in, anthropics |
| business | `sales`, `market-research`, `marketing-campaign`, `seo`, `investor-materials`, `fundraising-narrative`, `investor-relations` | sellbird, ECC, vc-fundraising |
| tokens | `log-trim`, `repo-map`, `code-first`, `context-handoff`, `token-stats` | built in, ECC |

Full rows with folders and body costs: [router/domains/](router/domains/). Department → domain map and approval rules: [router/departments.md](router/departments.md). embeddedos-org repo → domains → first skills: [router/org-repos.md](router/org-repos.md). What was evaluated and why each repo was or wasn't adopted: [integrations/skill-library.md](integrations/skill-library.md).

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

### Built-in org cards (embeddedos-org)

| Skill | Does |
|---|---|
| `issue-to-pr` | hard rule for org repos: task → issue → one branch → one PR, checked by `taskgate.mjs` |
| `eos-architecture` | where a change belongs, which ADR binds it, and `archcheck.mjs` to check a diff |
| `embedded-c-review` | C11/C99 firmware review checklist + each repo's host-test commands |
| `secure-boot-review` | eBoot/eFirmware/eSec/eIPC: verify-before-use, keys, rollback, A/B, AES-GCM, layout parity |
| `ebuild` | drive and debug ebuild (`build.yaml`), read its test results correctly |
| `eosim` | simulate firmware with EoSim (QEMU/Renode/native), CLI and MCP server |
| `org-ci` | inherited templates, linked-issue policy, workflow allowlist, SBOM/KEV reusables |
| `honest-status` | keep README/status/release claims aligned with evidence |

### Built-in gap cards (no maintained upstream skill found; commands checked against each tool's README/source)

| Skill | Does |
|---|---|
| `load-testing` | k6 / Locust load tests with thresholds; local or staging hosts only unless the user agrees |
| `model-quantization` | GGUF (llama.cpp) and ONNX Runtime quantization, with perplexity/KLD or accuracy before vs after |
| `misra-check` | cppcheck MISRA addon run + deviation record; never a compliance claim |
| `functional-safety-docs` | hazard log, FMEA, traceability matrix, safety-case outline for research-stage work |
| `changelog` | changelog / release notes from Conventional Commits (git-cliff or git log) |
| `license-compliance` | dependency and file license inventory (npm, pip, Go, REUSE, SBOM) and conflict flags |
| `llm-evals` | golden sets, graders, RAG retrieval vs answer scoring, regression gate (promptfoo optional) |

### Issue → PR delivery

This repo follows the embeddedos-org governance from [embeddedos-org/.github](https://github.com/embeddedos-org/.github): inherited issue forms and PR template, the org linked-issue policy (`pr-policy.yml`, check **Linked Issue Gate**) and workflow allowlist. `ci.yml` (`nexus-check`) adds the secret scan, `check.mjs` and `test.mjs`. `skills/issue-to-pr/prcheck.mjs` pre-checks issue and PR bodies locally, including requirement IDs (`FR-01`, `AC-01`). Status and the proposed branch ruleset: [CORE/DELIVERY.md](CORE/DELIVERY.md).

## Install

Needs `git` and `node`. Individual skills have their own needs (see `skills/<name>/CARD.md`).

```bash
git clone https://github.com/embeddedos-org/eSkill-Pilot.git
cd eSkill-Pilot
scripts/install.sh                      # everything (~434 MB in vendor/, measured 2026-12-16)
scripts/install.sh --only uipro,shadcn  # or pick sources; suite skill names also work
node scripts/measure.mjs                # token estimate
```

`install.sh` fetches each source at the commit pinned in `sources.json` into `vendor/` (gitignored), using sparse checkouts where only a skills folder is needed. Suites (several skills from one repo) share one checkout. It writes the router to `~/.claude/skills/skillpilot-nexus/SKILL.md`; use `--skills-dir DIR` for another agent. Re-running skips sources already at their pin. If a routed skill is *also* installed directly in the skills dir, the script warns: that cancels the saving.

## Measured

`node scripts/measure.mjs` with all sources installed (estimate: chars / 4):

| | tokens |
|---|---|
| Descriptions of the 170 routed upstream skills, installed directly (every turn) | ~13,304 |
| Description, Nexus router (every turn) | ~120 |
| **Saving per turn** | **~13,184** |
| Router body + one domain index (once per routed task) | ~1,750-2,550 |
| Skill body (only the chosen one) | 0.3k-8.4k |

Static estimates. Billed savings depend on the agent, prompt caching and how often the router fires; measure real sessions with `token-stats`.

## Layout

```
.github/         CODEOWNERS, workflows ci (nexus-check + org workflow guard) and pr-policy (org linked-issue policy)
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
