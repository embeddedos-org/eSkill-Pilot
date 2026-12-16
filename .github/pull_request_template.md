<!-- The pr-requirements check reads this body. Keep every heading. Rules: CORE/DELIVERY.md -->

## Linked issue

Closes #

## Summary

<!-- What changed and why, in a few lines. -->

## Requirements traceability

<!-- One row per FR-/NFR-/AC- ID in the issue. Every ID must appear. -->

| Requirement | Implementation | Verification |
|---|---|---|
|  |  |  |

## Architecture compliance

- [ ] Follows the existing structure (router → domain index → one skill; pinned sources)
- [ ] Reuses existing scripts and cards instead of adding new ones
- [ ] No new dependencies, or each is justified in Summary
- [ ] No unrelated refactoring or files

## Testing

<!-- Tick each item, or write "N/A: reason" on the line. -->

- [ ] `node scripts/check.mjs` passes
- [ ] `node scripts/test.mjs` passes
- [ ] New or changed behavior has a test (regression test for a bug)
- [ ] Error paths are tested

## Security

- [ ] No secrets committed (`gitleaks git . --redact`)
- [ ] No upstream code copied into the repo; `vendor/` not committed
- [ ] New outward actions (push, post, send, deploy) ask the user first

## Documentation

- [ ] README, cards and CORE docs updated where behavior changed
- [ ] `node scripts/measure.mjs` output included below if routing changed

## Evidence

<!-- Commands run and their real output (trimmed). -->

## Limitations

<!-- Known gaps and risks. "None" if none. -->

## Declaration

- [ ] This PR implements only the linked issue
- [ ] Every acceptance criterion was verified, and the evidence is above
