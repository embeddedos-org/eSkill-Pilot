### Problem or use case

`find-skill` cannot filter by department, so a Finance user gets engineering skills.

### Proposed outcome

- FR-01: add `--department NAME` to scripts/find-skill.mjs
- FR-02: an unknown department exits 2 and lists the valid names
- AC-01: `--department finance "invoice"` returns only documents or tokens skills
- AC-02: `--department nope` exits 2

### Alternatives considered

_No response_

### Scope and compatibility

scripts/find-skill.mjs only; existing flags unchanged.

### Submission checks

- [X] I searched existing issues and Discussions for this request.
- [X] This request does not disclose a security vulnerability.
