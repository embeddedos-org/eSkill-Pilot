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
| README Status, release notes, repo description, portal/book page: claims match evidence | `honest-status` | `skills/honest-status` | ~0.5k |
| Long-form guide, tutorial, blog post or newsletter draft in a given voice | `article-writing` | `vendor/ecc/skills/article-writing` | ~0.7k |
| Hazard log, FMEA, safety requirements, traceability matrix for health/BCI/aero research | `functional-safety-docs` | `skills/functional-safety-docs` | ~0.5k |

Tie-breakers: reading/extracting → `local-files` (cheapest, no generation); producing or editing a file → `docx`/`xlsx`/`pptx`/`pdf`. Numbers in a spreadsheet: the spreadsheet is the deliverable → `xlsx` (do the arithmetic in code, per `code-first`, not by hand).

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
