# DELIVERY: every change starts as an issue and ends as a PR that proves it

Owner's plan of 2026-12-16 ("developer infrastructure"), mapped onto this repo. Principle: every skill versioned (pinned commit), every requirement traceable (IDs), every implementation tested (CI), every PR independently verifiable (review in a fresh session, maintainer merge).

## Status

| Control | Where | Status |
|---|---|---|
| Issue forms with required fields | `.github/ISSUE_TEMPLATE/{feature,bug,architecture,security}.yml`, blank issues off | in repo; GitHub enforces required fields on the web form |
| PR template | `.github/pull_request_template.md` | in repo |
| Linked, complete issue + traceability | `pr-requirements` workflow → `skills/issue-to-pr/prcheck.mjs github` | in repo; **advisory until required by the ruleset** |
| Repo gate: secrets, pins, router budgets, domain rows, cards, links, no `vendor/` in git, tests | `ci` workflow, job `nexus-check` → `check.mjs`, `test.mjs`, gitleaks | in repo; **advisory until required** |
| Code owners for protected areas | `.github/CODEOWNERS` | in repo; effective only with "require code owner review" |
| Protected default branch | GitHub ruleset (below) | **not applied**: needs the maintainer's go-ahead |
| Independent review | `ziw-code-review` in a fresh session; human review | instructions + ruleset |
| Merge | maintainer only | instructions; ruleset makes it enforceable |

Neither workflow has run on GitHub yet: their first run is on the commit that adds them.

## Issue rules (requirement engineering)

- Use a form. Feature: problem, objective, functional requirements (`FR-01`…), optional non-functional (`NFR-01`…), acceptance criteria (`AC-01`…, testable list items), architecture impact, dependencies, verification plan, security, documentation. Bug, architecture and security-hardening forms have their own required sets (`FORMS` in `prcheck.mjs`; `test.mjs` keeps forms and checker in sync).
- "None" is a valid answer where nothing applies; `TBD` and `_No response_` are not.
- Acceptance criteria plus verification plan are the definition of done (the plan's separate "completion definition" field folded into them).
- Architecture issues touching `skill/`, `router/`, `sources.json`, `scripts/`, `.github/` need a maintainer's approval on the issue before a PR.
- Exploitable vulnerabilities never go in a public issue. Private vulnerability reporting is **off** for this repo today (checked 2026-12-16); enabling it is a maintainer setting.

## PR rules

`prcheck.mjs` fails the PR when any of these is missing: `Closes #N` to an **open** issue written with a form; the issue's required sections; a non-empty Summary, Evidence and Limitations; a traceability row for **every** `FR-`/`NFR-`/`AC-` ID in the issue; every checklist item ticked or `N/A: reason`; both Declaration boxes. Editing the PR body re-runs the check.

Why `pull_request_target`: the check runs from the base branch, so a PR cannot weaken `prcheck.mjs` to pass itself. It never checks out or runs PR code, and its token is read-only.

What it cannot prove: that a ticked box is true. That is what `nexus-check`, the reviewer and the evidence section are for.

## Branch ruleset (not applied)

Proposed payload for `gh api -X POST repos/embeddedos-org/eSkill-Pilot/rulesets --input ruleset.json`. I have not applied or tested it.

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
        "required_status_checks": [ { "context": "nexus-check" }, { "context": "pr-requirements" } ] } }
  ]
}
```

Before applying:
- With one maintainer, "1 approval" blocks the maintainer's own PRs (authors cannot approve themselves). Either add a second reviewer or add yourself as a bypass actor (Settings → Rules) limited to pull requests.
- Open PRs #2 and #4 predate the templates: `pr-requirements` fails them on their next push or edit (verified against PR #2's live body: 10 missing sections, and issue #1 is not a form). Merge or update them first.
- Run both workflows once on a PR so the check names exist before requiring them.

## Plan → repo mapping

| Plan item | Here |
|---|---|
| `.github/ISSUE_TEMPLATE`, `pull_request_template.md`, `CODEOWNERS` | added |
| `issue-validation.yml`, `requirements-check.yml`, `pr-validation.yml` | one workflow, `pr-requirements.yml`: issues are validated when a PR links them (the enforcement point); forms validate at creation |
| `architecture-check.yml`, lint, unit tests, security-scan | one job, `nexus-check` in `ci.yml` (`check.mjs` holds the architecture rules: router ≤1.6k tok, description ≤500 chars, domain index ≤1.2k tok, domain rows match `sources.json`, no `vendor/` in git) |
| `integration-tests` | `test.mjs` runs the built-in scripts on fixtures and `find-skill` on the real installed vendor tree |
| `release.yml`, changelog | not added: no releases or tags yet |
| `independent-review` check | not automatable here without a model in CI; `ziw-code-review` (fresh session) + required human review |
| `developer-infrastructure/{requirements-engine,...,release-manager}/` | not created as empty folders. Requirements engine = issue forms + `prcheck.mjs`; worktree manager = `using-git-worktrees`; review engine = `ziw-code-review`/`matt-code-review`/`pr-reviewer`; PR manager = `ziw-pr`, `pr-queue-digest`; developer agents = the user's agent following `router/domains/delivery.md` |
| `skills/{requirements,coding,github,...}/` category folders | categories are `router/domains/*.md`; `skills/` keeps one folder per skill (convention since v0.1) |
| `policies/*.md` | this file |
| `evaluations/` | `router/task-routing.md` (eval prompts) + `test.mjs` ranking cases |

## Additional areas from the plan

Checked with `find-skill` on 2026-12-16 (`*` = routed).

| Area | Skill | Fit |
|---|---|---|
| Dependency mapping | `repo-map --deps`*, `change-impact` | good |
| DB schema/migrations | `database-migrations`* | good |
| API contracts | `contract-first` (ECC), `api-design`* | good |
| Accessibility testing | `accessibility`*, `web-qa`* | good |
| IaC validation | `terraform-patterns` (ECC) | good |
| Documentation | `docs-governance` (ECC), `doc-coauthoring`* | partial |
| Performance/load testing | none found | gap |
| Release/changelog | none fits (`opensource-pipeline` is for publishing private repos) | gap |
| Observability/incident response | none found | gap |
| License/supply-chain (SBOM) | none found; CI scans secrets only | gap |
| Pre-commit hooks | `setup-pre-commit` was removed from mattpocock/skills; `git-guardrails`* covers agent-side git safety | gap |

Repos evaluated for this plan, adopted or not: [../integrations/skill-library.md](../integrations/skill-library.md).
