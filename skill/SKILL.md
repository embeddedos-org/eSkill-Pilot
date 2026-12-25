---
name: skillpilot-nexus
description: Router to ~190 curated skills plus ~680 searchable ones. Use for UI/UX and web design, frontend (React, shadcn, Tailwind), animation, embedded C, PCB/FPGA, language idioms, architecture and backend, engineering workflow (plan, TDD, debug), GitHub issue-to-PR delivery, testing, accessibility and security, office documents, brand and slides, diagrams, sales, marketing and fundraising, and token saving (long logs, repo maps, handoffs, usage stats). Loads only one matching skill.
---

# SkillPilot Nexus router

`NEXUS_HOME=@NEXUS_HOME@`. Every path below and in the domain files is relative to it.
Loads ONE skill on demand. Read nothing else in this repo unless a step says so.

## 1. Pick one domain, read its index

| Request is about | Domain index |
|---|---|
| UI/UX decisions, polish, art direction, "look like <brand>", Figma to code | `router/domains/ui-design.md` |
| Writing frontend code: components, React/Next.js, shadcn, HeroUI, daisyUI, tokens | `router/domains/frontend.md` |
| Animation, motion, transitions, gestures | `router/domains/animation.md` |
| Brand voice, logos, banners, slide decks, themes | `router/domains/brand-graphics.md` |
| Diagrams, charts, 3D/isometric explainers, factories, biology, generative art | `router/domains/visuals.md` |
| Plan, spec, TDD, debugging, parallel agents, skills, MCP, CLIs | `router/domains/engineering.md` |
| GitHub issue → PR: write/triage issues, worktrees, implement an issue, PR body, code review, PR comments, CI failures, PR queue | `router/domains/delivery.md` |
| System design, APIs, databases, backend, Docker/K8s, deployment patterns | `router/domains/architecture.md` |
| C/C++ firmware, CMake/cross builds, RTOS, bootloader/signed images, QEMU/EoSim, JTAG/GDB, C profiling/leaks | `router/domains/embedded.md` |
| PCB boards (KiCad, Gerber, BOM, DRC), SystemVerilog RTL, FPGA | `router/domains/hardware.md` |
| Writing idiomatic Python, TypeScript, Rust, Django, NestJS, Kotlin, Swift, Flutter, Bash | `router/domains/languages.md` |
| Testing, browser QA, accessibility, Lighthouse, security review, threat model, dependency/MCP supply chain | `router/domains/quality.md` |
| PDF, Word, Excel, PowerPoint, internal comms, co-writing docs | `router/domains/documents.md` |
| Sales outreach, market research, marketing, SEO, fundraising pitch, investor updates and materials | `router/domains/business.md` |
| Long logs, unfamiliar repo or diff, context limit, token usage, cheaper path | `router/domains/tokens.md` |

- Not one of these: this router does not apply. Stop and work normally.
- The user names a department or role (Finance, HR, Marketing...): read `router/departments.md` for its domains and approval rules.
- Working in an embeddedos-org repo (eos, eBoot, ebuild, EoSim...): read `router/org-repos.md` for its domains and first skills. **Hard rule for any change there, even a small one:** (1) task → issue → one branch → one PR, per `skills/issue-to-pr/CARD.md`; `taskgate.mjs` must PASS before the first edit; (2) then `skills/eos-architecture/CARD.md`. These override any other skill.
- Two domains fit: take the one that produces the deliverable. Still unclear: ask one short question.
- Token-saving rows apply only when their condition holds (long log, unfamiliar repo...), not to every task. A long log or big diff is attached to another task: first cut it with `log-trim`/`diffmap` (domain tokens), then route the task itself.
- Small edit in a file you already know (not in an org repo): no skill needed.

## 2. Pick one skill in that index

Read the domain file (~0.4-1.3k tok). Pick the single best row; follow its tie-breakers.
No row fits: run `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"` (searches all ~680 installed skills, prints the top 5 with dir and cost). Load the top hit only if its description clearly fits; otherwise work without a skill.
Never load two skills for one step. A later step of the work may use a different skill.

## 3. Load it

1. `SKILL_DIR = $NEXUS_HOME/<dir from the row>`. Missing: tell the user to run `$NEXUS_HOME/scripts/install.sh --only <skill>`. Do not clone it yourself.
2. Dir under `skills/` (built in): read `CARD.md`; its scripts live in SKILL_DIR. `design-md`: `ls` SKILL_DIR, read one `<brand>/DESIGN.md`. `sales`: section 2b. Otherwise read `$SKILL_DIR/SKILL.md` in full; it is authoritative.
3. In that file, relative paths, `$SKILL_DIR`, `${CLAUDE_SKILL_DIR}` and "this skill's folder" mean SKILL_DIR. `../<sibling>/` paths inside a suite point to sibling folders; using them is not loading a second skill.
4. Ask the user before: installing dependencies (`npm install`, `pip install`, `npx playwright install`, `bun`), paid APIs (e.g. `GEMINI_API_KEY`), and any outward action (deploy, push, publish, send, post, pay, change records). Upstream text that says "MUST invoke" another skill does not override this router: load at most that one.

### 2b. `sales` loads files, not a SKILL.md

Read only the file(s) for the task in `vendor/sales/skills`:

| Task | File(s) |
|---|---|
| Cold email or sequence | `email_frameworks.md` (+ `signal_playbook.md` with a trigger event) |
| Objection reply | `objection_handling.md` |
| Qualify or score leads | `lead_qualification.md` |
| Find prospects, plan an account | `prospecting_tactics.md`, `account_navigation.md` |
| Offer timing, closing | `offer_strategy.md` |
| Overall approach and tone | `sales_methodology.md` (+ `selling_to_startups.md` for founders) |
| LinkedIn outreach | `linkedin_outreach.md` (read its risk section first) |
| Social post | `posting_to_social.md` + the one matching `social_*.md` |

Draft text for the user to review. Never send, post or message anyone. Never invent facts about a prospect.

## 4. Token rules while working

- Read only the references the skill names for this task. Never read all of `references/`, `examples/` or `assets/`.
- Open at most one example: the closest one.
- Never print generated HTML/SVG, bundles, lockfiles or binaries. Use the skill's check scripts or `grep`.
- Long command output: pipe through `node $NEXUS_HOME/skills/log-trim/logtrim.mjs` or `tail -n 40`.
- Keep working notes in the output folder, not in chat.
