# code-first (built in)

Covers: smart-orchestrator, task-router, tool-selector, code-first-executor, python/shell-executor, json-transformer, xml-processor, csv-processor, regex-extractor, output-validator, model-router, token-budget-manager, token-aware-planner, batch/parallel-executor, retry-manager, agent-stop-controller, response-compressor, exact-cache.

**Pick the cheapest path that is correct, in this order:**
1. **Reuse.** Answer already in context, in a file you wrote, or in a cached extract? Use it. Don't recompute or re-read.
2. **Code.** Deterministic task (count, sum, filter, reshape, validate, extract by pattern)? Run code; never do it "by reading".
   JSON `jq '.items[] | {id, status}' f.json` · CSV `python3 -I -c "import csv,sys; ..."` · XML `python3 -I` with `xml.etree.ElementTree` · regex `rg -o 'pattern' -r '$1'` · math `python3 -I -c 'print(...)'`.
3. **Tool.** An existing CLI does it (build, test, lint, git)? Run it; trim its output (`log-trim`); map before reading (`repo-map`).
4. **Model.** Only judgment, design, or prose. Use the smallest model that passes the check: in Claude Code, `Agent` with `model: "haiku"` for mechanical search and summaries, `sonnet` for routine edits; keep the top model for design and hard debugging. Benchmark a cheaper model on real tasks before making it the default.
5. **Validate with code, not by rereading:** run the test, `node --check`, `python3 -m py_compile`, `jq -e`, a schema check, or the repo's check script.

**Batching:** independent tool calls go in one message (they run in parallel). One script over 50 files beats 50 reads.
**Budget:** state a rough budget up front (files to read, tool calls). Over it: stop and report what's known.
**Stop rules:** same failure twice in a row → stop, report the evidence, don't loop. Never repeat a step that already succeeded; keep its result in a file.
**Output:** answer first. No restating the question or the plan. Show diffs or changed lines, not whole files.
