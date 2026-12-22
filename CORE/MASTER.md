# MASTER: instruction index

Start here. Each line points at one file. Read only the one you need.

| Need | File |
|---|---|
| What Nexus is, the skills, the paths | [CONTEXT.md](CONTEXT.md) |
| Token rules for agents using or editing Nexus | [TOKEN-RULES.md](TOKEN-RULES.md) |
| The one skill that gets installed (router) | [../skill/SKILL.md](../skill/SKILL.md) |
| Domain indexes (task → skill → folder → cost) | [../router/domains/](../router/domains/) |
| Departments → domains, approval rules | [../router/departments.md](../router/departments.md) |
| Company-platform roadmap (what exists, what needs a server) | [PLATFORM.md](PLATFORM.md) |
| Issue → PR rules, CI checks, branch ruleset | [DELIVERY.md](DELIVERY.md) |
| embeddedos-org repos → domains → first skills | [../router/org-repos.md](../router/org-repos.md) |
| Every evaluated repo and why it was or wasn't adopted | [../integrations/skill-library.md](../integrations/skill-library.md) |
| Signals that pick a domain | [../router/skill-detection.md](../router/skill-detection.md) |
| Example prompts and the expected skill | [../router/task-routing.md](../router/task-routing.md) |
| One card per skill | [../skills/](../skills/) |
| Pinned upstream sources | [../sources.json](../sources.json) |
| External token-saving tools | [../integrations/token-tools.md](../integrations/token-tools.md) |
| EmbeddedOS token plan: item → skill / runtime | [../integrations/embeddedos-token-plan.md](../integrations/embeddedos-token-plan.md) |
| Decisions and current state | [../memory/project-summary.md](../memory/project-summary.md) |

## Architecture

```
agent turn
  └─ sees ONE description: skillpilot-nexus  (~120 tok, instead of ~13.3k for 170 upstream skills)
       └─ task matches → reads skill/SKILL.md (router, ~1.5k tok) → one router/domains/<d>.md (0.3-1.1k)
            └─ picks ONE skill (or find-skill for the long tail) → reads its SKILL.md  (or 1-2 sales files)
                 └─ reads only the references that skill names
```

Three rules hold the design together:
1. **One always-on description.** Upstream skills are never placed in the agent's skills dir.
2. **One skill per step.** The domain index breaks ties or asks; it never loads two at once.
3. **Don't fork upstream.** Pin a commit, fetch on install, keep upstream's SKILL.md authoritative.
