# Project summary

Running log of decisions. Newest first. Keep each entry to a few lines.

## 2026-12-24: eos-architecture (draft, needs owner approval)
- New built-in `eos-architecture`: change-placement table, ADR rules and `archcheck.mjs`, which checks a diff against `rules.json` (12 rules, including the eos layer order taken from its CMake link graph). Router and org-repos make it step 1 in org repos.
- **Decision to confirm: strictness follows ratification.** Every ADR was Proposed on 2026-12-24, so rules warn; setting a rule to `accepted` makes it fail. `--strict` fails on all.
- **Hard rule (owner, 2026-12-25):** in org repos every change starts as a task, gets one issue, one branch and one PR, and is finished there. `skills/issue-to-pr/taskgate.mjs` checks it and stops when it cannot.
- Fixed two spots in `secure-boot-review` that did not match eBoot ADR-020 and ADR-021. `org-ci` now states that the approval gate is required. 194 routed.

## 2026-12-22: vc-fundraising suite (business domain)
- Adopted `tjboudreaux/cc-skills-vc-fundraising` @ `dc227c8` (MIT, 151 stars) as suite `vc-fundraising`: routes `fundraising-narrative` and `investor-relations`. It is a Claude Code plugin; its 5 agent prompts are checked out (`agents/`) as one-per-step reference playbooks named in the card (needed for scoring, Q&A and a raise plan), its 6 slash commands are not. 193 routed.
- **Decision: knowledge only, founder decides.** The card forbids invented metrics and sending anything to investors, and flags that upstream quotes statistics without sources. `investor-materials` (ECC) keeps one-pagers, memos and models; tie-breakers in `router/domains/business.md`.

## 2026-12-16: v0.8 gap cards
- Seven built-in cards for needs with no maintained upstream skill: `load-testing`, `model-quantization`, `misra-check`, `functional-safety-docs`, `changelog`, `license-compliance`, `llm-evals`. Commands checked against each tool's README/source (k6 run examples, Locust headless flags, llama.cpp quantize README, ONNX Runtime `quantize_dynamic` signature, cppcheck misra.py usage, git-cliff args, pip-licenses/go-licenses/license-checker gates, promptfoo); tools not installed locally, so not executed. 191 routed.

## 2026-12-16: v0.7 audit: bugs, routing eval, coverage
- Independent script review reproduced 17 bugs; fixed and covered by regression tests: logtrim (CRLF logs came out empty, tail folded into repeats, unbounded lines, --context 0), diffmap (renames/deletes/spaces/unicode attributed to the wrong file, `--` lines dropped), prcheck (headings inside code fences, IDs inside comments, stdin twice), install.sh (empty sparse field shifted columns, unknown --only names exited 0, sed broke on & in paths), officetext (content controls, tabs, cells without `r`, slide order, bad files), tokstats relative --project, find-skill --source for knowledge sources and --n validation, repomap dotfiles, measure without skill_path, CI pipefail.
- Blind routing eval: an agent given only the router answered 83 prompts: 79 matched (the 2 real misses led to a long-log rule and a fixed example); a second run on the 12 ambiguous + 12 new prompts matched 23/24 (the miss was a stale example). Router wording clarified where it disagreed with itself.
- Committed the original log fixtures (`!tests/fixtures/*.log`), fixing the red CI (issue #1).
- Coverage: +23 installed skills routed, new domains `languages` and `hardware`, Mindrally gap-fill (5). 184 routed in 15 domains, ~670 searchable.

## 2026-12-16: v0.6 org skill pack + org governance
- **Decision: inherit embeddedos-org/.github governance.** Removed local issue forms, PR template and `pr-requirements.yml` (pull_request_target is blocked by GitHub since 2026-12-02; the file name is not in the org workflow allowlist). Added `pr-policy.yml` (org linked-issue policy @ `d676dde` + "Linked Issue Gate") and a `workflow-guard` job in `ci.yml`. `prcheck.mjs` now pre-checks the org forms/template plus requirement IDs.
- New domain `embedded` (20 rows) and `router/org-repos.md` (31 repos → domains → first skills). Adopted `mohitmishra786/low-level-dev-skills` @ `92ded2d` (14 of 150 routed), `use-kicad-cli` (FradSer/dotclaude @ `bd1eb89`), text-to-cad `pcb` @ `5ee29e3` (review-only by default: nightly KiCad). Routed 5 more ECC skills (FastAPI, Go, pytest, React tests, MCP servers).
- Built-in org cards written from the org READMEs: `embedded-c-review`, `secure-boot-review`, `ebuild`, `eosim`, `org-ci`, `honest-status`. 156 routed, ~660 searchable.
- Gaps kept honest: no adopted SystemVerilog/FPGA, quantization, functional-safety or MISRA-rule skill (MISRA text is licensed).

## 2026-12-16: v0.5 delivery (issue → PR)
- New domain `delivery` (20 rows; 8 moved from engineering). Adopted `zaks-io/skills` @ `fc709fc` (5 ziw-* skills, MIT) and `odykyi/gh-skills` @ `82c7830` (3, MIT by LICENSE file); routed `matt-pr`, `matt-triage`, `implement-spec` from the existing mattpocock pin. 129 routed.
- Built-in `issue-to-pr`: `prcheck.mjs` checks issue forms and PR traceability (every FR/NFR/AC ID). Added `.github/` issue forms, PR template, CODEOWNERS, workflows `ci` (`nexus-check`) and `pr-requirements` (pull_request_target, base-branch checker).
- **Decision: GitHub enforces, not prompts.** Branch ruleset proposed in `CORE/DELIVERY.md`, not applied (maintainer setting; one-maintainer approval caveat).
- Not adopted: gemini-cli skills (tied to Gemini CLI), spec-kit (per-project generator), `pr-merger`/autonomous orchestrators (merging stays human), ziw-orchestrate (Linear). `check.mjs` gained budgets and a no-`vendor/`-in-git rule.
- Found: v0.4 push omitted `tests/fixtures/*.log` (`*.log` ignored) → issue #1, fix in PR #2 by kalyank232.

## 2026-12-14: v0.4 skill library + two-level router
- Adopted 13 more sources (impeccable, taste-skill, awesome-design-md, anthropics/skills, vercel-labs/agent-skills, superpowers, mattpocock/skills, openai/skills, ECC, shadcn, magicui, heroui, daisyui): 117 routed skills, ~480 searchable. Evaluation of every listed repo: `integrations/skill-library.md`.
- **Decision: two-level router.** Flat table would grow with every skill and be paid on every routed task. Router (~1.3k tok) → one domain index (0.3-1.1k) → one skill; `scripts/find-skill.mjs` (BM25) for the long tail.
- **Decision: adopt only user-facing Agent Skills.** Library repos without one (GSAP, Tailwind, three.js, axe, Lighthouse...) are covered by adopted skills or built-ins `web-qa`, `system-architect`; repo-maintenance skills (Playwright, Storybook, Mermaid) are skipped.
- **Decision: company platform is a separate service.** Router-side pieces done (departments, approval rules); identities, permissions, audit, connectors need a server. Roadmap: `CORE/PLATFORM.md`.
- `vercel-labs/agent-skills` has no license: fetched locally, never redistributed.

## 2026-12-14: v0.3 token-saving built-ins
- Adopted the owner's EmbeddedOS token plan (~75 items) as 6 built-in skills: log-trim, repo-map, local-files, code-first, context-handoff, token-stats. Mapping of every item: `integrations/embeddedos-token-plan.md`.
- **Decision: merge, don't multiply.** Each router row is paid on every routed task, so overlapping items share one skill.
- **Decision: runtime features stay in product repos.** Semantic/exact/inference caches, model routing, build and simulation caches need product code (eAI/eLLM, ebuild, EoSim, EoStudio, eOffice, eDB, eIPC). The shared engine is recommended there, not built here.
- `token-stats` reads real API usage from Claude Code transcripts. The before/after benchmark itself has not been run yet.
- `scripts/test.mjs` covers the built-in scripts on fixtures.

## 2026-12-14: v0.2 design suite
- Added 7 skills from nextlevelbuilder/ui-ux-pro-max-skill @ `8b1c526` (MIT), matching the owner's local `~/.claude/skills`: ui-ux-pro-max, ui-styling, design-system, brand, design, banner-design, slides. Pinned at upstream HEAD; the owner's local copies are older (Jul 18).
- **Decision: one checkout, `mode: suite`.** Their SKILL.md/references call siblings via `../<skill>/scripts`, so separate per-skill checkouts would break paths. `vendor/uipro` sparse-checks `.claude/skills` (~10 MB).
- `ui-ux` (built in) is now a fallback for when `uipro` is not installed.
- Not added: local `fw-task` (owner's employer-internal firmware workflow, not a public skill).

## 2026-12-14: v0.1
- Created `srpatcha/skillpilot-nexus` (private). Name chosen by owner: **skillpilot-nexus**.
- Adopted 7 upstream skills, pinned by commit in `sources.json`: teardown, anatomy, factory, anima, tinycharts, seecode, sales (sellbird playbooks). `ui-ux` is built in.
- **Decision: route, don't vendor.** Upstream code is fetched into gitignored `vendor/`, not committed. Reasons: smaller repo, upstream stays authoritative, and license compliance (tinycharts is PolyForm Noncommercial, sellbird is AGPL-3.0).
- **Decision: sellbird = knowledge only.** Only `skills/*.md` is checked out (sparse). The router never sends email or posts; the platform is a separate install.
- Measured (chars/4 estimate): the 6 SKILL.md upstream descriptions cost ~1.1k tok/turn if installed directly; the router description costs ~110 tok/turn.
- Correction to the original brief: `anima` is biology figures, not general animation.
- Not done yet: Codex/Cursor install targets; integrations from `integrations/token-tools.md`.
