# Domain: delivery (GitHub issue → spec → PR → review → maintainer merge)

Rule for every row: work starts from an issue with acceptance criteria and ends in the one PR that traces each one (`issue-to-pr` card; `taskgate.mjs` must PASS before the first edit). Never merge; a maintainer does.

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Write an issue as an implementation-ready requirement, or check an issue/PR body before submitting | `issue-to-pr` | `skills/issue-to-pr` | ~1.1k |
| Make one existing issue agent-ready (scope, criteria, checks, likely files) | `ziw-triage` | `vendor/zaks/skills/ziw-triage` | ~0.9k |
| Sort an inbound queue of issues and outside PRs (labels, roles, briefs) | `matt-triage` | `vendor/mattpocock/skills/engineering/triage` | ~1.6k |
| Ready spec or epic → fewest one-PR issues, full bodies, dependency order | `ziw-to-issues` | `vendor/zaks/skills/ziw-to-issues` | ~0.6k |
| Isolate the work in a git worktree | `using-git-worktrees` | `vendor/superpowers/skills/using-git-worktrees` | ~2.2k |
| Implement one issue end to end, ending in a draft PR | `ziw-implement` | `vendor/zaks/skills/ziw-implement` | ~0.6k |
| Implement the output of `to-spec` / `to-tickets` | `implement-spec` | `vendor/mattpocock/skills/engineering/implement-spec` | ~0.7k |
| Commit, push, open a draft PR linked to its issue (outward: ask first) | `ziw-pr` | `vendor/zaks/skills/ziw-pr` | ~0.4k |
| Write or improve a PR description | `matt-pr` | `vendor/mattpocock/skills/engineering/pr` | ~1.0k |
| Check a diff against the issue's acceptance criteria (independent: fresh session) | `ziw-code-review` | `vendor/zaks/skills/ziw-code-review` | ~0.7k |
| Review changes since a commit/branch/tag for bugs and standards | `matt-code-review` | `vendor/mattpocock/skills/engineering/code-review` | ~1.7k |
| Post a quality/security review on a GitHub PR (outward: ask first) | `pr-reviewer` | `vendor/gh-skills/skills/pr-reviewer` | ~1.9k |
| Ask for a review of finished work | `requesting-code-review` | `vendor/superpowers/skills/requesting-code-review` | ~0.6k |
| Act on review feedback (verify before applying) | `receiving-code-review` | `vendor/superpowers/skills/receiving-code-review` | ~1.5k |
| Address comments on the open GitHub PR | `gh-address-comments` | `vendor/openai/skills/.curated/gh-address-comments` | ~0.3k |
| Many PR comments: fix or reply to each, in the PR's worktree | `pr-feedback-handler` | `vendor/gh-skills/skills/pr-feedback-handler` | ~1.7k |
| Fix failing GitHub Actions checks on a PR | `gh-fix-ci` | `vendor/openai/skills/.curated/gh-fix-ci` | ~0.9k |
| PR queue status: blocked, awaiting review, ready, no linked issue (read-only) | `pr-queue-digest` | `vendor/gh-skills/skills/pr-queue-digest` | ~0.9k |
| Work done: hand off for merge, or clean up the branch | `finishing-a-development-branch` | `vendor/superpowers/skills/finishing-a-development-branch` | ~2.8k |
| Block dangerous git commands with Claude Code hooks | `git-guardrails` | `vendor/mattpocock/skills/misc/git-guardrails-claude-code` | ~0.6k |
| embeddedos-org CI: allowed workflow files, linked-issue policy, SBOM/KEV, a red org check | `org-ci` | `skills/org-ci` | ~0.7k |
| Git itself: branching, rebase vs merge, tidy commits, resolve conflicts | `git-workflow` | `vendor/ecc/skills/git-workflow` | ~4.3k |
| Draft or fix a Conventional Commits message from staged changes | `conventional-commit-review` | `vendor/ecc/skills/conventional-commit-review` | ~1.2k |
| Changelog entry or release notes from Conventional Commits (git-cliff or git log) | `changelog` | `skills/changelog` | ~0.4k |

Tie-breakers: review for the issue's criteria → `ziw-code-review`; general bug review → `matt-code-review`; the result posted on GitHub → `pr-reviewer`. Comments: few → `gh-address-comments`, many → `pr-feedback-handler`. PR text only → `matt-pr`; commit + push + open → `ziw-pr`, with the org PR template body (Closing issue, Summary, Validation, Risk and rollout). `finishing-a-development-branch` offers a local merge: in a repo with a protected default branch, choose "push and open a PR". Spec writing before an issue exists: `router/domains/engineering.md`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
