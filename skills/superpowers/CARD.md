# superpowers

Upstream: [obra/superpowers](https://github.com/obra/superpowers) @ `522986d` · MIT
Folder: `vendor/superpowers/skills` (suite)

- **What:** A disciplined engineering workflow: brainstorm → plan → execute (alone or with subagents) → TDD → systematic debugging → verify → review → finish the branch.
- **Use for:** One step at a time: pick the skill for the current step.
- **Not for:** Loading the whole chain at once. `using-superpowers` (load-on-every-conversation) is deliberately not routed.
- **Routed:** `brainstorming`, `writing-plans`, `executing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills`. Rows, dirs and body costs: `router/domains/*.md`.
- **Needs:** git.
- **Note:** using-superpowers is not routed: it asks to load on every conversation, which defeats the router.
