# MASTER: instruction index

Start here. Each line points at one file. Read only the one you need.

| Need | File |
|---|---|
| What Nexus is, the skills, the paths | [CONTEXT.md](CONTEXT.md) |
| Token rules for agents using or editing Nexus | [TOKEN-RULES.md](TOKEN-RULES.md) |
| The one skill that gets installed (router) | [../skill/SKILL.md](../skill/SKILL.md) |
| Signals that pick a skill | [../router/skill-detection.md](../router/skill-detection.md) |
| Example prompts and the expected skill | [../router/task-routing.md](../router/task-routing.md) |
| One card per skill | [../skills/](../skills/) |
| Pinned upstream sources | [../sources.json](../sources.json) |
| External token-saving tools | [../integrations/token-tools.md](../integrations/token-tools.md) |
| Decisions and current state | [../memory/project-summary.md](../memory/project-summary.md) |

## Architecture

```
agent turn
  └─ sees ONE description: skillpilot-nexus  (~110 tok, instead of ~1.1k for 6 skills)
       └─ task matches → reads skill/SKILL.md (router, ~1.2k tok)
            └─ picks ONE skill → reads vendor/<skill>/SKILL.md  (or 1-2 sales files)
                 └─ reads only the references that skill names
```

Three rules hold the design together:
1. **One always-on description.** Upstream skills are never placed in the agent's skills dir.
2. **One skill per task.** The router breaks ties or asks; it never loads two.
3. **Don't fork upstream.** Pin a commit, fetch on install, keep upstream's SKILL.md authoritative.
