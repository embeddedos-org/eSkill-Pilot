# context-handoff (built in)

Covers: context-compressor, context-pruner, history-summarizer, workflow-compressor, execution-checkpoint, agent-context-sharing, agent-result-merger, smart-memory, deduplication-engine.

**When:** a long task nears a context limit, before `/compact` or `/clear`, before handing work to a subagent or a new session, or after each milestone (checkpoint).

**Do:** write `handoff.md` in the task's working folder from [handoff-template.md](handoff-template.md). Fill every section in short lines; paths and commands, not prose. Then:
- new session or `/clear`: the first message is "read `<path>/handoff.md` and continue".
- `/compact`: pass the section names as the instruction, e.g. `/compact keep Goal, Constraints, Decisions, Done, Open, Next`.
- subagent: pass the handoff path plus one task line. Ask for a structured result (≤ 15 lines: findings with file:line, what was not checked). Never paste the conversation.

**Pruning rules:** keep the user's constraints verbatim; drop tool output once its conclusion is in Done with evidence; drop failed approaches to one line each under "Don't redo"; list files by path, never by content.
**Merging agent results:** dedupe by file:line; keep disagreements and resolve them by re-checking the source, not by averaging.
**Memory:** one fact per file with a one-line description; find with `rg -l` over descriptions and read only matches.
