# Domain: token efficiency (apply only when the condition holds)

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Long build, test, flash or simulator output (>40 lines) | `log-trim` | `skills/log-trim` | ~0.3k |
| Orient in a repo or a diff before reading files; symbols, includes, touched functions | `repo-map` | `skills/repo-map` | ~0.3k |
| Count/filter/reshape JSON, CSV, XML; choose code vs tool vs model; budgets, stop rules | `code-first` | `skills/code-first` | ~0.5k |
| Parse structured text: regex vs LLM decision, with confidence fallback | `regex-vs-llm-structured-text` | `vendor/ecc/skills/regex-vs-llm-structured-text` | ~1.7k |
| Near context limit, before /compact or /clear, handing work to a subagent or new session | `context-handoff` | `skills/context-handoff` | ~0.5k |
| Real token usage of sessions; did a change save tokens; which tool floods context | `token-stats` | `skills/token-stats` | ~0.3k |
| Check how much context is left using the native meter | `context-budget` | `vendor/ecc/skills/context-budget` | ~1.6k |
| Offer the user a choice of answer depth with token estimates | `token-budget-advisor` | `vendor/ecc/skills/token-budget-advisor` | ~1.4k |
| Design an LLM pipeline for cost: model routing, caching, budgets | `cost-aware-llm-pipeline` | `vendor/ecc/skills/cost-aware-llm-pipeline` | ~1.5k |
| Restructure an LLM app's prompts for cache hits and measure the cost | `prompt-caching-strategy` | `vendor/ecc/skills/prompt-caching-strategy` | ~2.5k |

Tie-breakers: built-ins first (cheapest, scripts tested). `cost-aware-llm-pipeline` is for designing a product's LLM usage (e.g. eAI), not for the current session.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
