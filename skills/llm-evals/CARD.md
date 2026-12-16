# llm-evals (built in)

- **What:** Build an evaluation set and a repeatable eval run for an LLM feature (prompt, agent, RAG pipeline, MCP tool), so changes to prompts, models or retrieval are measured instead of eyeballed. Tool option: [promptfoo](https://github.com/promptfoo/promptfoo).
- **Use for:** eVera agents, eFlow/EoSim MCP tools, on-device model output checks, any "did this prompt change make it better?" question; a CI regression gate.
- **Not for:** Evaluating Claude Code sessions themselves (`token-stats`), or model quantization loss (`model-quantization`).
- **Needs:** the app's own entry point; optionally `npx promptfoo@latest` (ask first: it may call paid model APIs).

## Steps

1. **Golden set:** 20–100 real inputs with expected properties (not only exact answers): typical cases, edge cases, past bugs, adversarial/prompt-injection cases. Version it in the repo.
2. **Graders, cheapest first:** exact/regex/JSON-schema checks → code assertions (tool called with right args, citation present) → model-graded rubric only for what code cannot judge. Calibrate a model grader against 10–20 human labels before trusting it.
3. **RAG:** score retrieval separately (is the right chunk in the top k?) from generation (is the answer supported by the retrieved text, does it say "I don't know" when it should?).
4. **Run:** fixed model version, temperature and seed where supported; several samples for non-deterministic outputs; record cost and latency per case.
5. **Compare:** baseline vs candidate on the same set; report pass rate per category and every case that flipped from pass to fail.
6. **Gate:** in CI, fail on a drop below the baseline on must-pass cases; keep the full report as an artifact.

## promptfoo

```bash
npx promptfoo@latest init --example getting-started   # scaffold promptfooconfig.yaml
npx promptfoo@latest eval                              # run prompts × providers × test cases
npx promptfoo@latest view                              # browse results locally
```

## Report

Pass rate overall and per category, regressions listed by case ID, cost/latency deltas, model and prompt versions. A small set is a smoke test, not proof of quality (`honest-status`).
