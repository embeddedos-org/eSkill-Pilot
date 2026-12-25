# DELIVERY: issues, PRs and CI follow the embeddedos-org governance

eSkill-Pilot inherits the org's governance from [embeddedos-org/.github](https://github.com/embeddedos-org/.github) instead of keeping its own copy (decision of 2026-12-16; the v0.5 local templates and `pr-requirements.yml` were removed). It adds only what the org does not have: its own repository gate (`nexus-check`) and a local pre-check of issue and PR bodies (`skills/issue-to-pr/prcheck.mjs`). How to work in any org repo: `skills/org-ci/CARD.md`.

## Status

| Control | Where | Status |
|---|---|---|
| Issue forms (bug, feature, documentation), blank issues off, security contact | inherited from `embeddedos-org/.github` | active (repo has no override) |
| PR template (Closing issue, Summary, Validation, Risk and rollout) | inherited | active |
| Linked same-repo closing issue | `.github/workflows/pr-policy.yml` → org `linked-issue-policy.yml@d676dde`, gate job **Linked Issue Gate** | in repo; first run on the next PR |
| Allowed workflow file names | `ci.yml` job `workflow-guard` → org `reusable-workflow-guard.yml@d676dde` | in repo; verified locally with the org checker (`OK: eSkill-Pilot uses only allowed workflow files`) |
| Repository gate: secrets, pins, budgets, domain rows, cards, links, no `vendor/` in git, tests | `ci.yml` job `nexus-check` | runs; red until the log fixtures land (issue #1, PR #2) |
| Requirement IDs and filled sections | `prcheck.mjs` (local, author's pre-check) | in repo; not a CI gate |
| Code owners | `.github/CODEOWNERS` | effective only with "require code owner review" |
| Protected default branch | GitHub ruleset (below) | **not applied** |

## Why these choices

- **No local templates:** a repo file with the same name overrides the org's; keeping copies would drift from the org standard.
- **`pull_request`, not `pull_request_target`:** GitHub blocks `pull_request_target` by default in public repos since 2026-12-02; blocked runs end in `startup_failure` (embeddedos-org/.github#29). The grader stays trustworthy because it runs from the org repo pinned by SHA.
- **Workflow names:** only `ci.yml`, `pr-policy.yml`, `codeql.yml`, `scorecard.yml`, `scheduled.yml`, `release.yml`, `docs.yml` are allowed (`governance/workflows.json`). The org checker rejects the old `pr-requirements.yml` (checked locally).
- **Pin:** eSkill-Pilot pins `d676dde` (org master on 2026-12-16); eos and ebuild pin `9c70a24`, which does not contain `reusable-workflow-guard.yml`.

## Task gate on GitHub (not applied; repository admin)

`taskgate.mjs` guides agents and people locally. To make GitHub refuse a change with no task, require a pull request and the `Linked Issue Gate` check on the default branch.

State of the public repos' workflow files, read 2026-12-25 (`www.embeddedos.org` is private and was not read):

| Repos | State | Do |
|---|---|---|
| eSkill-Pilot, eos, eBoot, ebuild | have a job named `Linked Issue Gate` | apply the ruleset |
| eBooks, eFPGA, epu, eSyncBridge-Agents | no linked-issue workflow found | add `pr-policy.yml` (copy this repo's), then apply |
| the other public repos | run a linked-issue check without that job name | add the `linked-issue-gate` job from this repo's `pr-policy.yml`, then apply |

```bash
gh api repos/embeddedos-org/<repo>/rulesets        # look at what exists first
gh api -X POST repos/embeddedos-org/<repo>/rulesets --input skills/issue-to-pr/task-gate-ruleset.json
```

- The payload has not been tested. Start with eSkill-Pilot: a test PR without `Fixes #N` must be blocked.
- Apply it only where the check already reports on pull requests; otherwise every PR waits forever.
- It also stops direct pushes to the default branch, including from bots.
- GitHub checks that a PR closes an issue. "One PR per issue" and "the issue is complete" are checked only by `taskgate.mjs`.

## Branch ruleset (not applied)

Proposed payload for `gh api -X POST repos/embeddedos-org/eSkill-Pilot/rulesets --input ruleset.json`. Not applied or tested.

```json
{
  "name": "protect-default-branch",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": {
        "required_approving_review_count": 1,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": true,
        "require_last_push_approval": true,
        "required_review_thread_resolution": true } },
    { "type": "required_status_checks", "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [ { "context": "nexus-check" }, { "context": "Linked Issue Gate" } ] } }
  ]
}
```

Before applying: with one maintainer, one required approval blocks the maintainer's own PRs (add a second reviewer or a pull-request bypass); open PRs #2 and #4 must link a same-repo issue (they do: `Fixes #1`, `Fixes #3`); let both checks run once on a PR so the names exist.

## Not done, and where it would go

| Item | Where |
|---|---|
| Add eSkill-Pilot to `governance/repositories.json` | PR to `embeddedos-org/.github` (owner approval) |
| SBOM / KEV jobs | `ci.yml` calling `reusable-sbom.yml` / `reusable-kev-scan.yml` (see `org-ci`); the repo ships no dependencies today, so low value now |
| Approval gate for PR CI | `reusable-approval-gate.yml`; holds CI until a review approves |
| Release/changelog | no releases yet |
| A LICENSE file | the GitHub API reports none for this repo; org default is MIT unless a repo says otherwise |
