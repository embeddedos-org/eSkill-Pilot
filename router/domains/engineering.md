# Domain: engineering workflow (plan, build, review, ship)

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Unclear feature idea: explore options before any code | `brainstorming` | `vendor/superpowers/skills/brainstorming` | ~4.4k |
| Turn a vague ask into a measurable goal | `define-goal` | `vendor/openai/skills/.curated/define-goal` | ~1.4k |
| Stress-test a plan or decision by interview | `grilling` | `vendor/mattpocock/skills/productivity/grilling` | ~0.5k |
| Conversation → spec document | `to-spec` | `vendor/mattpocock/skills/engineering/to-spec` | ~0.8k |
| Spec/requirements → step-by-step implementation plan | `writing-plans` | `vendor/superpowers/skills/writing-plans` | ~2.6k |
| Plan → vertical-slice tickets | `to-tickets` | `vendor/mattpocock/skills/engineering/to-tickets` | ~1.4k |
| Work too big for one session: plan across sessions | `wayfinder` | `vendor/mattpocock/skills/engineering/wayfinder` | ~3.1k |
| Execute a written plan yourself | `executing-plans` | `vendor/superpowers/skills/executing-plans` | ~5.0k |
| Execute a plan with one subagent per task | `subagent-driven-development` | `vendor/superpowers/skills/subagent-driven-development` | ~5.0k |
| 2+ independent tasks to run in parallel | `dispatching-parallel-agents` | `vendor/superpowers/skills/dispatching-parallel-agents` | ~1.5k |
| Write tests first for a feature or bugfix | `test-driven-development` | `vendor/superpowers/skills/test-driven-development` | ~2.4k |
| Any bug or test failure, before proposing a fix | `systematic-debugging` | `vendor/superpowers/skills/systematic-debugging` | ~2.4k |
| About to claim done/fixed/passing | `verification-before-completion` | `vendor/superpowers/skills/verification-before-completion` | ~0.9k |
| Throwaway prototype to answer a design question | `prototype` | `vendor/mattpocock/skills/engineering/prototype` | ~0.6k |
| Ask for a review of finished work | `requesting-code-review` | `vendor/superpowers/skills/requesting-code-review` | ~0.6k |
| Review changes since a commit/branch/tag | `matt-code-review` | `vendor/mattpocock/skills/engineering/code-review` | ~1.7k |
| Act on review feedback (verify before applying) | `receiving-code-review` | `vendor/superpowers/skills/receiving-code-review` | ~1.5k |
| Address comments on the open GitHub PR | `gh-address-comments` | `vendor/openai/skills/.curated/gh-address-comments` | ~0.3k |
| Fix failing GitHub Actions checks on a PR | `gh-fix-ci` | `vendor/openai/skills/.curated/gh-fix-ci` | ~0.9k |
| Isolate feature work in a git worktree | `using-git-worktrees` | `vendor/superpowers/skills/using-git-worktrees` | ~2.2k |
| Work done: merge, PR or clean up the branch | `finishing-a-development-branch` | `vendor/superpowers/skills/finishing-a-development-branch` | ~2.8k |
| Block dangerous git commands with Claude Code hooks | `git-guardrails` | `vendor/mattpocock/skills/misc/git-guardrails-claude-code` | ~0.6k |
| Deploy a site to Vercel (outward action: ask first) | `deploy-to-vercel` | `vendor/vercel/skills/deploy-to-vercel` | ~2.4k |
| Build a CLI from API docs or an OpenAPI spec | `cli-creator` | `vendor/openai/skills/.curated/cli-creator` | ~2.6k |
| Build an MCP server | `mcp-builder` | `vendor/anthropic/skills/mcp-builder` | ~2.8k |
| Create or improve an Agent Skill, with evals | `skill-creator` | `vendor/anthropic/skills/skill-creator` | ~8.2k |
| Write or edit a skill, TDD-style | `writing-skills` | `vendor/superpowers/skills/writing-skills` | ~4.2k |
| Write any document an agent will read (CLAUDE.md, prompts) | `writing-for-agents` | `vendor/mattpocock/skills/productivity/writing-for-agents` | ~2.7k |
| Create or edit a Jupyter notebook | `jupyter-notebook` | `vendor/openai/skills/.curated/jupyter-notebook` | ~1.0k |

Tie-breakers: one skill per step of the work, not the whole chain at once. Plans: `writing-plans` (single session) vs `wayfinder` (multi-session). Skills: `skill-creator` (with evals) vs `writing-skills` (cheaper). Firmware/embedded tasks with their own workflow: follow that workflow; use these only where it is silent.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
