### Problem statement

`find-skill` cannot filter by department, so a Finance user gets engineering skills.

### Objective

TBD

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


### Security considerations

_No response_

### Documentation impact

README long-tail section.
