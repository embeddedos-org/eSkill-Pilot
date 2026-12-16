# zaks (ziw-* workflow skills)

Upstream: [zaks-io/skills](https://github.com/zaks-io/skills) @ `fc709fc` · MIT
Folder: `vendor/zaks/skills` (suite)

- **What:** An issue-to-PR workflow: triage one ticket, split a spec into one-PR tickets, implement one ticket as a draft PR, open the PR, and review it against the ticket's acceptance criteria (criterion → evidence → PASS/FAIL/UNVERIFIABLE).
- **Use for:** One stage at a time of `router/domains/delivery.md`.
- **Not for:** `ziw-orchestrate` and queue-mode `ziw-triage`: they read Linear (`linear-graphql.mjs`, Linear states) and a `docs/agents/workflow/planner.json`; not routed. `ziw-grill`, `ziw-debug`, `ziw-architecture` overlap routed skills; `find-skill` reaches them.
- **Routed:** `ziw-triage`, `ziw-to-issues`, `ziw-implement`, `ziw-pr`, `ziw-code-review`.
- **Needs:** git, `gh`. Optional repo config `docs/agents/workflow/config.md` (written by `ziw-setup`); without it the defaults in `ziw-setup/references/workflow.md` apply.
- **Note:** Every routed skill links `../ziw-setup/references/workflow.md` (sibling path inside the suite). `ziw-pr` pushes and opens a PR: ask first. `ziw-code-review` independent mode requires a fresh session; it refuses otherwise. Small repo (3 stars at adoption): reviewed by reading every routed SKILL.md, not battle-tested.
