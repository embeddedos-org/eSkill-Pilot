# Domain: documents and office files

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Read only: PDF pages, DOCX/XLSX/PPTX text, OCR, image resize/convert (no AI, local) | `local-files` | `skills/local-files` | ~0.5k |
| Create or edit a Word document (tracked changes, formatting) | `docx` | `vendor/anthropic/skills/docx` | ~1.9k |
| Create or edit a spreadsheet with formulas, charts, formatting | `xlsx` | `vendor/anthropic/skills/xlsx` | ~2.4k |
| Create or edit a PowerPoint deck | `pptx` | `vendor/anthropic/skills/pptx` | ~7.0k |
| Create, merge, split, fill or OCR PDFs | `pdf` | `vendor/anthropic/skills/pdf` | ~2.0k |
| Co-write a doc with the user (proposal, spec, RFC) | `doc-coauthoring` | `vendor/anthropic/skills/doc-coauthoring` | ~4.0k |
| Internal comms: status report, newsletter, incident note, FAQ | `internal-comms` | `vendor/anthropic/skills/internal-comms` | ~0.4k |
| Review prose against writing guidelines | `writing-guidelines` | `vendor/vercel/skills/writing-guidelines` | ~0.3k |

Tie-breakers: reading/extracting → `local-files` (cheapest, no generation); producing or editing a file → `docx`/`xlsx`/`pptx`/`pdf`. Numbers in a spreadsheet: compute with code (`code-first`), then write with `xlsx`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
