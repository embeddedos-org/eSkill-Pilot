# EmbeddedOS token-saving plan: where each item lives

Source: the owner's 2026-12-14 plan (~75 proposed skills for eAI, ebuild, EoStudio, EoSim, eOffice, eDB, eIPC). Repos confirmed to exist in `embeddedos-org` with `gh repo list` on 2026-12-14.

Nexus adds a routed skill only when it is agent instructions or a local script. Adding ~75 one-line skills would add ~75 router rows to every routed task, so duplicates are merged into one skill. Anything that has to run inside a product (caches, model routing, build reuse) is listed as **product runtime**: it needs code in that product's repo, and a skill cannot provide it.

## Status key
- **Nexus**: the router itself.
- **skill `x`**: built into this repo; script tested by `node scripts/test.mjs`.
- **existing**: already provided by a routed skill or an external tool.
- **runtime `repo`**: needs product code; not a skill.
- **not done**: reason given.

## 1. Highest priority
| Item | Status |
|---|---|
| context-compressor, history-summarizer | skill `context-handoff` (+ Claude Code `/compact` with section list) |
| context-pruner, deduplication-engine | skill `context-handoff` (pruning rules); `log-trim` collapses duplicate lines |
| smart-memory | skill `context-handoff` (one fact per file, grep descriptions) |
| prompt-optimizer | `scripts/measure.mjs` + `CORE/TOKEN-RULES.md` for skill text; `token-stats` to measure real prompts |
| token-budget-manager | skill `code-first` (budget + stop rules) |
| model-router | skill `code-first` (smallest passing model, benchmark first); **runtime `eAI`/`eVera`** for automatic routing |
| task-router | Nexus (skills) + skill `code-first` (code vs tool vs model) |
| response-compressor | skill `code-first` (output rules) |
| semantic-cache, exact-cache | **runtime** (shared engine below). Agent-side exact reuse: `code-first` step 1, `local-files` extract cache |
| batch-executor, parallel-executor | skill `code-first` (one message, parallel tool calls; one script over many files) |
| agent-context-sharing | skill `context-handoff` (pass the handoff path, not the conversation) |

## 2. Code-first
| Item | Status |
|---|---|
| python-executor, shell-executor, json-transformer, xml-processor, csv-processor, regex-extractor | skill `code-first` (jq, python3 -I stdlib, rg -o) |
| output-validator | skill `code-first` step 5 |
| code-search, code-analyzer, repo-indexer, dependency-analyzer | skill `repo-map` (`repomap.mjs --symbols/--deps`) |
| diff-analyzer | skill `repo-map` (`diffmap.mjs`) |
| log-compressor | skill `log-trim` |
| code-generator | not done: template generation is per-project; see EoStudio codegen below |

## 3. PDF, images, documents
| Item | Status |
|---|---|
| pdf-extractor, pdf-page-selector, document-parser, table-extractor, ocr-extractor | skill `local-files` (pdftotext, `officetext.py`, tesseract) |
| image-optimizer, image-resizer, image-converter, thumbnail-generator | skill `local-files` (sips, cwebp, ImageMagick, rsvg-convert) |
| image-duplicate-detector | skill `local-files`: exact duplicates only (sha256). Perceptual matching not done |
| chart-generator, diagram-generator | existing: `seecode` |
| pdf-generator | existing: HTML (e.g. `slides`, `seecode`) + browser print to PDF |
| pdf-merger, pdf-compressor | not done: needs `qpdf` or Ghostscript, not installed on the dev machine |

## 4. Orchestration
| Item | Status |
|---|---|
| lazy-skill-loader, skill-discovery | Nexus (one description per turn, one skill body per task) |
| smart-orchestrator, tool-selector, agent-selector, agent-planner, token-aware-planner | skill `code-first` (decision ladder) |
| agent-delegator, agent-result-merger, workflow-compressor, execution-checkpoint | skill `context-handoff` |
| agent-stop-controller, retry-manager | skill `code-first` (stop rules) |
| tool-result-filter | skill `log-trim`; RTK for shell output (see [token-tools.md](token-tools.md)) |
| workflow-cache | **runtime** (shared engine) |

## 5. EmbeddedOS-specific
| Item | Target | Status |
|---|---|---|
| firmware-code-analyzer | eos | skill `repo-map` (C symbols, `#include` graph); tested on embeddedos-org/eos |
| build-output-compressor | ebuild | skill `log-trim` |
| hardware-log-compressor | EoSim | skill `log-trim` (`--grep` for target-specific markers) |
| build-cache-manager, incremental-build-analyzer | ebuild | **runtime `ebuild`** (content-hash build graph); `diffmap.mjs` can list changed components meanwhile |
| simulation-result-cache | EoSim | **runtime `EoSim`** |
| embedded-model-router, inference-cache, prompt-context-manager | eAI | **runtime `eAI`/`eLLM`** |
| CAD-preview-optimizer, codegen-template-engine | EoStudio | **runtime `EoStudio`** |
| document-cache, spreadsheet-engine | eOffice | **runtime `eOffice`**; agent-side: `local-files` |
| database-query-optimizer | eDB | **runtime `eDB`**; agent-side: query with SQL, not by reading rows (`code-first`) |
| IPC-message-compressor | eIPC | **runtime `eIPC`** (payload size is a protocol concern, not an LLM-token one) |
| token-analytics | all | skill `token-stats` (real usage from transcripts) |

## Shared token optimization engine (recommended, not built)

Agreed with the plan: one engine, not one per product. It is product code, so it belongs in a product repo, not in Nexus. Candidate homes, from their repo descriptions only (code not read): `eVera` (local-first multi-agent assistant, Python) for the agent-facing cache/router/context manager; `eAI`/`eLLM` (C) for on-device inference caching and model selection.

Minimum design rules for its caches (from the plan's caution, kept):
- Key = hash(normalized input, model id + version, tool/skill versions, input file hashes, permission scope).
- Exact cache first; semantic cache only behind a similarity threshold measured on a labeled set, and never for actions with side effects.
- TTL / freshness per source; invalidate on input-file change.
- Every cheaper path (smaller model, shorter prompt, cache hit) is benchmarked against output quality before it becomes the default, and `token-stats`-style numbers are recorded before and after.
