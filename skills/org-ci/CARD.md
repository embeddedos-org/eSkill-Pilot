# org-ci (built in)

- **What:** The embeddedos-org GitHub governance every repo inherits from [embeddedos-org/.github](https://github.com/embeddedos-org/.github) (read at `e192ef1`, 2026-12-25): templates, the linked-issue policy, the workflow allowlist, and reusable SBOM, CISA KEV and approval-gate workflows.
- **Use for:** Adding or changing a workflow in any org repo; a red "Linked Issue Gate" or "Workflow allowlist"; adding SBOM/KEV scanning; writing issues/PRs that pass org policy (`issue-to-pr`).
- **Not for:** Changing org policy itself: that is a PR to `embeddedos-org/.github` with an owner's approval.

## Inherited, do not copy into a repo

Issue forms (bug, feature, documentation; blank issues off; security reports go to `SECURITY.md`), `PULL_REQUEST_TEMPLATE.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`. A repo file with the same name overrides the org one: add one only with a reason.

## Rules

- **Allowed workflow files** (`governance/workflows.json`): `ci.yml`, `pr-policy.yml`, `codeql.yml`, `scorecard.yml`, `scheduled.yml`, `release.yml`, `docs.yml`. Add a job to one of them instead of a new file. Check locally: `python3 scripts/check_workflow_allowlist.py --repo <name> --workflows-dir .github/workflows --policy governance/workflows.json` (both files from the `.github` repo).
- **Linked issue:** every human-authored PR has a closing keyword + an issue **in the same repo** (`Fixes #12`); cross-repo links and placeholders fail. Trusted bots are listed in `governance/repositories.json`.
- **Approval gate is required:** on pull requests every CI/CD job has `needs: approval` and `if: needs.approval.outputs.approved == 'true'`. Only cheap policy checks (workflow guard, linked issue) run before approval. A draft PR is never approved.
- **`pull_request`, not `pull_request_target`:** GitHub blocks `pull_request_target` by default in public repos since 2026-12-02 (runs end in `startup_failure`, `.github#29`).
- **Pin org reusables by full SHA** and pass the same SHA as `policy_ref`.
- **Commits:** Conventional Commits (`feat(scope):`, `fix(scope):`, ...). License MIT unless a repo says otherwise.

## Callers (copy shape, update the SHA)

```yaml
# .github/workflows/pr-policy.yml: see eSkill-Pilot's pr-policy.yml
jobs:
  policy:
    uses: embeddedos-org/.github/.github/workflows/linked-issue-policy.yml@<sha>
    with: { policy_ref: <sha> }

# in ci.yml; triggers: pull_request [opened, synchronize, reopened, ready_for_review] and pull_request_review [submitted]
  approval:
    if: github.event_name != 'pull_request_review' || github.event.review.state == 'approved'
    permissions: { contents: read, pull-requests: read }
    uses: embeddedos-org/.github/.github/workflows/reusable-approval-gate.yml@<sha>
    with: { policy_ref: <sha> }
  build:
    needs: approval
    if: needs.approval.outputs.approved == 'true'
  workflow-guard:
    uses: embeddedos-org/.github/.github/workflows/reusable-workflow-guard.yml@<sha>
    with: { policy_ref: <sha> }
  sbom:                     # CycloneDX + SPDX artifacts (EU CRA readiness)
    uses: embeddedos-org/.github/.github/workflows/reusable-sbom.yml@<sha>
    with: { path: ./dist, artifact-name: myapp-sbom }
  kev:                      # fails on a dependency in CISA's Known Exploited Vulnerabilities
    uses: embeddedos-org/.github/.github/workflows/reusable-kev-scan.yml@<sha>
    with: { sbom-path: sbom.cyclonedx.json }
```

Approvals that count: owners, members, collaborators, or `coderabbitai[bot]`, with no open "changes requested".
