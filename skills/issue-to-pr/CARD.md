# issue-to-pr (built in)

Folder: `skills/issue-to-pr` · script: `prcheck.mjs` (node, no dependencies)

- **What:** The delivery path for embeddedos-org repos, on top of the org's own governance (`org-ci`): the org issue forms and PR template, enforced in CI by the org linked-issue policy. `prcheck.mjs` pre-checks an issue or PR body locally, including requirement IDs the org policy does not check.
- **Use for:** Writing an issue a developer or agent can implement without guessing; checking a PR body before asking for review; knowing which skill handles each stage.
- **Not for:** Merging (a maintainer merges after checks and review). Changing org templates (a PR to `embeddedos-org/.github`).

## Stages (one skill per stage; rows in `router/domains/delivery.md`)

| Stage | Skill | Output |
|---|---|---|
| 1. Requirement | this card, `to-spec`, `grilling` | org form issue (bug, feature, documentation); number requirements `FR-01`, `NFR-01`, criteria `AC-01` in "Proposed outcome" |
| 2. Ready | `ziw-triage` (one issue), `ziw-to-issues` (split a spec) | scoped one-PR issues with checks and likely files |
| 3. Isolate | `using-git-worktrees` | branch + worktree per issue |
| 4. Build | `ziw-implement` or `implement-spec`, with `test-driven-development` | change + tests; each AC matched to evidence seen this session |
| 5. PR | `ziw-pr` (push: ask first), body in the org template | `Fixes #N` (same repo), Summary, Validation with commands run, Risk and rollout |
| 6. Review | `ziw-code-review` in a **fresh** session (criteria), `matt-code-review` (bugs) | criterion → evidence → PASS/FAIL |
| 7. Feedback | `receiving-code-review`, `gh-address-comments` / `pr-feedback-handler`, `gh-fix-ci` | fixes on the same branch |
| 8. Merge | maintainer | required checks green, review approved |

## Writing the issue

Use the org form that fits. With `gh`, write the body as the form renders it (`### <field label>`, then the answer) and check it first:

```bash
node $SKILL_DIR/prcheck.mjs issue body.md        # PASS, or the missing/empty sections
gh issue create --title "..." --label enhancement --body-file body.md   # outward: ask first
```

Acceptance criteria should be testable list items. "None" is fine where nothing applies (Risk and rollout, Scope and compatibility, Environment); `TBD` and `_No response_` fail. Security vulnerabilities: never an issue; `SECURITY.md`.

## Checking the PR

```bash
gh issue view <N> --json body -q .body > issue.md
node $SKILL_DIR/prcheck.mjs pr pr-body.md --issue issue.md    # --json for machine output
```

Fails when: no `Fixes #N`, or the issue is in another repo (the org policy rejects cross-repo links); a template section is missing or empty; "Validation" has only the checklist and no commands; a checklist item is neither ticked nor `N/A: reason`; an `FR-`/`NFR-`/`AC-` ID from the issue is not mentioned.

## Limits

- Structure and coverage, not truth: a ticked box is a claim. Independent review and CI verify it.
- `FORMS` mirrors the org templates at `embeddedos-org/.github@d676dde`; if the org changes a form, update `FORMS` and the fixtures in `tests/fixtures/delivery/`.
