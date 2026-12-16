## Linked issue

Closes #12

## Summary

Adds `--department` to find-skill; departments are read from router/departments.md.

## Requirements traceability

| Requirement | Implementation | Verification |
|---|---|---|
| FR-01, AC-01 | scripts/find-skill.mjs `--department` | test.mjs "find-skill department filter" |
| FR-02, AC-02 | scripts/find-skill.mjs exit 2 | test.mjs "find-skill unknown department" |

## Architecture compliance

- [x] Follows the existing structure
- [x] Reuses existing scripts and cards
- [x] No new dependencies
- [x] No unrelated refactoring or files

## Testing

- [x] `node scripts/check.mjs` passes
- [x] `node scripts/test.mjs` passes
- [x] New or changed behavior has a test
- [ ] Error paths are tested — N/A: covered by AC-02 test above

## Security

- [x] No secrets committed
- [x] No upstream code copied
- [x] New outward actions ask first

## Documentation

- [x] README updated
- [ ] measure.mjs output — N/A: routing unchanged

## Evidence

```
$ node scripts/test.mjs
all tests passed
```

## Limitations

None

## Declaration

- [x] This PR implements only the linked issue
- [x] Every acceptance criterion was verified
