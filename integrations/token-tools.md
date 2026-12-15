# External token-saving tools

Nexus saves **skill** tokens (descriptions and bodies). These tools save other kinds of tokens. They are complementary; Nexus does not bundle or install them.

Checked on 2026-12-14 with the GitHub API. Repo existence and license were verified, not the tools' savings claims: those are the projects' own numbers.

## Recommended layers

| Layer | Tool | What it trims | License |
|---|---|---|---|
| Command output | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | shell/git/test output before it reaches the agent (project claims 60-90%) | Apache-2.0 |
| Tool output, logs, files | [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | logs, JSON, RAG chunks; library, proxy and MCP | Apache-2.0 |
| Prompt text | [microsoft/LLMLingua](https://github.com/microsoft/LLMLingua) | long prompts (LLMLingua and LLMLingua-2) | MIT |
| Structured data | [toon-format/toon](https://github.com/toon-format/toon) | JSON with repeated object arrays | MIT |
| Context selection | [yvgude/lean-ctx](https://github.com/yvgude/lean-ctx) | file reads, context gateway, CLI/MCP/hooks | see repo |

## Skill collections to study

| Repo | Focus | License |
|---|---|---|
| [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) | context-engineering skills | MIT |
| [otnc/skills_ai-agent-saving-tech](https://github.com/otnc/skills_ai-agent-saving-tech) | token-saving skills | MIT |
| [arjunkshah/token-skill](https://github.com/arjunkshah/token-skill) | reversible context compression | MIT |
| [pbeens/token-saver-skill](https://github.com/pbeens/token-saver-skill) | token-saver skill | MIT |
| [fkiene/llmtrim-herdr](https://github.com/fkiene/llmtrim-herdr) | request compression for herdr panes | MPL-2.0 |
| [congvmit/awesome-llm-token-reduction](https://github.com/congvmit/awesome-llm-token-reduction) | curated list | CC0-1.0 |
| [pleasedodisturb/awesome-llm-token-optimization](https://github.com/pleasedodisturb/awesome-llm-token-optimization) | curated list | no SPDX id |
| [imDev2023/agent-skills-index](https://github.com/imDev2023/agent-skills-index) | index of agent-skill repos | none stated |

## Not verified

Named in planning notes, but no matching repo was found by search: **Sigmap**, **Engram**, **snip**, **Caveman**. Add them here only with a confirmed URL.

## Rule

Measure before stacking. Two layers that drop the same information can drop an instruction the task needed. Track input tokens, output tokens, cache hits and task success before and after each layer.
