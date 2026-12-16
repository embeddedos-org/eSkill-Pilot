# issue-to-pr (built in)

Folder: `skills/issue-to-pr` · script: `prcheck.mjs` (node, no dependencies)

- **What:** The delivery contract: an issue is an implementation-ready requirement, and a PR links it and proves it. `prcheck.mjs` checks both, locally and in CI (`.github/workflows/pr-requirements.yml`).
- **Use for:** Writing an issue that a developer or agent can implement without guessing; checking an issue or PR body before submitting; knowing which skill handles each stage.
- **Not for:** Merging. A maintainer merges after the required checks and review pass.

## Stages (one skill per stage; rows in `router/domains/delivery.md`)

| Stage | Skill | Output |
|---|---|---|
| 1. Requirement | this card, `to-spec`, `grilling` | issue from a `.github/ISSUE_TEMPLATE` form, IDs `FR-01`, `NFR-01`, `AC-01` |
| 2. Ready | `ziw-triage` (one issue), `ziw-to-issues` (split a spec) | scoped one-PR issues with checks and likely files |
| 3. Isolate | `using-git-worktrees` | branch + worktree per issue |
| 4. Build | `ziw-implement` or `implement-spec`, with `test-driven-development` | change + tests; each AC matched to evidence seen this session |
| 5. PR | `ziw-pr` (push: ask first), body from `.github/pull_request_template.md` | draft PR, `Closes #N`, traceability table |
| 6. Review | `ziw-code-review` in a **fresh** session (criteria), `matt-code-review` (bugs) | report with criterion → evidence → PASS/FAIL |
| 7. Feedback | `receiving-code-review`, `gh-address-comments` / `pr-feedback-handler`, `gh-fix-ci` | fixes on the same branch |
| 8. Merge | maintainer | protected branch, required checks green |

## Writing the issue

Use the form that fits: `feature.yml`, `bug.yml`, `architecture.yml`, `security.yml` (hardening only; never post an exploitable vulnerability publicly). With `gh`, write the body as the form renders it (`### <field label>` then the answer) and run the check first:

```bash
node $SKILL_DIR/prcheck.mjs issue body.md           # PASS / FAIL with the missing or empty sections
gh issue create --title "[FEATURE] ..." --label enhancement --body-file body.md   # outward: ask first
```

Every acceptance criterion must be testable (a list item, ideally Given/When/Then). Write "None" where a section truly has nothing; placeholders (`TBD`, `_No response_`) fail.

## Checking the PR

```bash
gh issue view <N> --json body -q .body > issue.md
node $SKILL_DIR/prcheck.mjs pr pr-body.md --issue issue.md   # add --json for machine output
```

Fails when: no `Closes #N`; a template heading is missing or empty; the traceability table has no complete row or misses an issue ID; a checklist item is neither ticked nor `N/A: reason`; a Declaration box is unticked. In CI the same check also fails if the linked issue is closed, is a PR, or is incomplete.

## Limits

- It checks structure and traceability, not truth: a ticked box is a claim. Independent review (stage 6) and CI (`nexus-check`) are what verify it.
- It enforces nothing until the branch ruleset requires `nexus-check` and `pr-requirements` (see `CORE/DELIVERY.md`).
