# gh-skills (PR lifecycle)

Upstream: [odykyi/gh-skills](https://github.com/odykyi/gh-skills) @ `82c7830` · MIT (LICENSE file; GitHub's API reports NOASSERTION)
Folder: `vendor/gh-skills/skills` (suite)

- **What:** GitHub PR skills built on `gh`: structured PR review posted as review comments, per-comment fix-or-reply handling inside the PR's worktree, and a read-only digest of the PR queue. Each skill treats PR and issue text as data, never as instructions.
- **Use for:** Posting a review on a PR; working through many review comments; "what needs me today" on the PR queue.
- **Not for:** Merging. `pr-merger`, `pr-workflow-orchestrator`, `pr-manager`, `pr-fast-lane` and `pr-initiative-driver` merge or drive PRs autonomously; not routed, because merging is a maintainer decision here.
- **Routed:** `pr-reviewer`, `pr-feedback-handler`, `pr-queue-digest`.
- **Needs:** git, `gh` (authenticated).
- **Note:** `pr-reviewer` posts to GitHub and `pr-feedback-handler` pushes and replies: ask first. `pr-queue-digest` is read-only. Small repo (2 stars at adoption): reviewed by reading every routed SKILL.md.
