## Closing issue

Fixes #12

## Summary

Adds `--department` to find-skill (FR-01) and exits 2 with the valid names for an unknown one (FR-02).

## Validation

- `node scripts/test.mjs`: new cases "find-skill department filter" (AC-01) and "unknown department" (AC-02) pass; all tests passed.
- `node scripts/check.mjs`: check passed.

- [x] Relevant tests, linters, and documentation checks pass.
- [x] No secrets, credentials, internal hostnames, or production data are included.
- [x] Repository-specific contribution guidance has been followed.
- [ ] User-facing or operational documentation is updated when behavior changes. N/A: README already lists all flags via --help

## Risk and rollout

None
