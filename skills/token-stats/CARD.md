# token-stats (built in)

Covers: token-analytics. Real numbers, not estimates: the API's own `usage` fields from Claude Code transcripts.

- **Use for:** "how many tokens did this session use", "did this change save tokens", "which tool floods my context".
- **Run:** `node "$SKILL_DIR/tokstats.mjs"` (last 5 sessions of the current project) · `--project <repo path>` · `--last N` · `<session>.jsonl` · `--json`.
- **Reports per session:** API requests; input = uncached + cache write + cache read (and cache-hit %); output and thinking tokens; tool calls and the context each tool's results added (chars/4); the 3 largest tool results. Subagent transcripts are included.
- **To measure a saving:** run the same task twice (before/after a change) in fresh sessions, then compare input, output and tool-result totals. One run each is an anecdote; repeat before claiming a number.
- **Does not:** price tokens (no pricing table is bundled), or see non-Claude-Code agents.
- **Needs:** node. Reads `~/.claude/projects/` only; never sends data anywhere.
