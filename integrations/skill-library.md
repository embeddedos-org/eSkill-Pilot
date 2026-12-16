# Skill library: what was evaluated and why

Source: the owner's 2026-12-14 list. Each repo was checked with the GitHub API on 2026-12-14 (exists, license, stars, `SKILL.md` count). Adopted skill repos are pinned in `sources.json`; nothing upstream is committed here.

Rule used: adopt a repo only if it ships **Agent Skills for users** (a `SKILL.md` meant for people using the library, not for maintaining the repo itself). Libraries without one are covered by an adopted skill or left to their docs. Nexus does not turn library docs into new skills by copying them.

## Adopted (pinned, routed)

| Repo | License | Routed | Domain |
|---|---|---|---|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | 7 (suite `uipro`) | ui-design, frontend, brand-graphics |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | 1 | ui-design |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT | 1 | ui-design |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | MIT | 1 (134 DESIGN.md, knowledge) | ui-design |
| [anthropics/skills](https://github.com/anthropics/skills) | Apache-2.0 per skill | 14 of 19 | several |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | **none stated** | 7 of 9 | frontend, ui-design, animation, documents, engineering |
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | 13 of 15 | engineering |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) (was everything-claude-code) | MIT | 30 of 328; rest via `find-skill` | several |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | 11 of 30 stable | engineering, architecture |
| [openai/skills](https://github.com/openai/skills) | Apache-2.0 per skill; Figma skills under Figma terms | 9 of 39 curated | engineering, quality, ui-design |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) (`skills/shadcn`) | MIT | 1 | frontend |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) (`skills/magic-ui`) | MIT | 1 | frontend |
| [heroui-inc/heroui](https://github.com/heroui-inc/heroui) (`skills/`) | Apache-2.0 | 4 | frontend |
| [saadeghi/daisyui](https://github.com/saadeghi/daisyui) (`skills/daisyui`) | MIT | 1 | frontend |
| [zaks-io/skills](https://github.com/zaks-io/skills) (added 2026-12-16) | MIT | 5 of 10 | delivery |
| [odykyi/gh-skills](https://github.com/odykyi/gh-skills) (added 2026-12-16) | MIT (LICENSE file; API says NOASSERTION) | 3 of 15 | delivery |

## Not adopted as skills

| Repo | Why | Covered by |
|---|---|---|
| github/spec-kit | A CLI (`specify`); its 2 skills maintain spec-kit itself | `to-spec`, `writing-plans`, `to-tickets` |
| continuedev/continue | An IDE assistant product, not a skill set | n/a |
| tailwindlabs/tailwindcss, DavidHDev/react-bits, tremorlabs/tremor | No Agent Skill in repo | `ui-styling`, `daisyui`, `shadcn`; charts: `seecode` |
| greensock/GSAP | No Agent Skill; repo has no SPDX license | `ui-ux-pro-max` (GSAP motion presets) |
| motiondivision/motion | Its 2 skills maintain the library | `motion-foundations`, `motion-patterns`, `motion-advanced` |
| mrdoob/three.js | No Agent Skill | `teardown`, `factory` (three.js scenes) |
| airbnb/lottie-web, rive-app/rive-runtime | No Agent Skill | official docs |
| donnemartin/system-design-primer | Not a skill; huge README; license not SPDX-detected | `system-architect` (built in) |
| plantuml-stdlib/C4-PlantUML, mermaid-js/mermaid | Diagram tools; mermaid's skills maintain mermaid | `seecode` (renders Mermaid/PlantUML) |
| TNG/ArchUnit | Java test library, no skill | `system-architect`, `hexagonal-architecture` |
| structurizr | `structurizr/java` is archived | `architecture-decision-records`, `seecode` |
| dequelabs/axe-core, GoogleChrome/lighthouse, pa11y/pa11y | CLIs/libraries; Lighthouse's skills maintain Lighthouse | `web-qa` (built in) |
| microsoft/playwright, storybookjs/storybook | Their skills maintain those repos | `playwright`, `webapp-testing`, `e2e-testing` |
| aceternity/ui, chromaui/chromatic | **Not found** at those URLs (404) | n/a |

## Developer-infrastructure plan (2026-12-16)

Checked with the GitHub API and by reading each named SKILL.md at upstream HEAD.

| Repo / skill named in the plan | Found | Decision |
|---|---|---|
| mattpocock/skills `pr`, `code-review`, `git-guardrails-claude-code` | yes | routed as `matt-pr`, `matt-code-review`, `git-guardrails`; also `matt-triage`, `implement-spec` |
| mattpocock/skills `setup-pre-commit` | **no**, not in the repo at HEAD | gap (see `CORE/DELIVERY.md`) |
| obra/superpowers `using-git-worktrees`, `receiving-code-review`, `requesting-code-review`, `finishing-a-development-branch` | yes | already routed; moved to `delivery` |
| github/spec-kit | its 2 SKILL.md files maintain spec-kit (`add-community-extension`, `code-review`) | not routed. `specify init` generates per-project skills (`uv tool install specify-cli`); writing into a project is the user's call |
| zaks-io/skills (3 stars) | 10 ziw-* skills, generic | 5 routed; `ziw-orchestrate` and queue triage read Linear; `ziw-grill`/`ziw-debug`/`ziw-architecture` overlap routed skills |
| google-gemini/gemini-cli `github-issue-creator`, `pr-creator`, `code-reviewer`, `pr-address-comments`, `async-pr-review` | yes, in `.gemini/skills` | not adopted: written for that repo (`npm run preflight`, the `gemini` binary, a `🔒 maintainer only` label; `pr-address-comments` says "for … the Gemini CLI"; `github-issue-creator` suggests a `--field` flag `gh issue create` does not have). `prs` is in the repo's bot tooling |
| odykyi/gh-skills (2 stars) | 15 skills | 3 routed (`pr-reviewer`, `pr-feedback-handler`, `pr-queue-digest`); `pr-merger` and the autonomous orchestrators not routed: merge is a maintainer decision |
| microsoft/agent-framework | 40 SKILL.md: repo maintenance (`.github/skills`) and SDK samples | not adopted |
| modelcontextprotocol/servers | 11 in `.claude/skills`: that repo's issue/PR/release flow | not adopted |
| langfuse/langfuse | 33 in `.agents/skills`: Langfuse development | not adopted |

## Indexes for discovery (not installed)

| Repo | Note |
|---|---|
| [Ezra-Y/awesome-claude-ui-armory](https://github.com/Ezra-Y/awesome-claude-ui-armory) | MIT, 3 stars at check time |
| [nodegenie/awesome-agent-skills](https://github.com/nodegenie/awesome-agent-skills) | license NOASSERTION, 4 stars |

## Company-platform references (studied, not installed)

Checked 2026-12-14. Star counts show maturity; most are very small.

| Repo | License | Stars | What it has |
|---|---|---|---|
| crewAIInc/crewAI | MIT | ~62k | multi-agent framework (Python) |
| langchain-ai/langgraph | MIT | ~46k | stateful agent workflows |
| mittuled/skill-os | MIT | 2 | 527 role-based SKILL.md files grouped by department; quality not reviewed |
| fab-agent/agentic-organization | NOASSERTION | 4 | org hierarchy + delegation concept |
| MarcelLeon/ai-company-os | MIT | 1 | company ops concept |
| EliasHL/cube-pets-office | MIT | 0 | workflow visualization |

## Adding the next one

Follow "Adding a skill" in [../CORE/CONTEXT.md](../CORE/CONTEXT.md). Prefer one curated row per real need; leave the rest to `find-skill`.
