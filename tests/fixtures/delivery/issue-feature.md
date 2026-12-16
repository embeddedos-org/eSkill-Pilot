### Problem statement

`find-skill` cannot filter by department, so a Finance user gets engineering skills.

### Objective

`find-skill --department finance` returns only skills mapped to Finance domains.

### Functional requirements

- FR-01: add `--department NAME` to scripts/find-skill.mjs
- FR-02: unknown department exits 2 with the list of valid names

### Non-functional requirements

_No response_

### Acceptance criteria

- AC-01: Given `--department finance`, when searching "invoice", then every hit is in documents or tokens
- AC-02: Given `--department nope`, then exit code 2

### Architecture impact

scripts/find-skill.mjs reads router/departments.md.

### Dependencies

None

### Verification plan

New cases in scripts/test.mjs for AC-01 and AC-02.

### Security considerations

None: read-only local search.

### Documentation impact

README long-tail section.
