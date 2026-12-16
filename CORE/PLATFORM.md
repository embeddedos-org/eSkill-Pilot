# PLATFORM: from skill router to company AI workforce

The owner's 2026-12-14 plan asks eSkill-Pilot to become the foundation of a company-wide platform (departments, agents, permissions, approvals, integrations, dashboard). This file maps that plan onto what the repo **is today**, so the next steps extend it instead of inventing a second system.

## What exists (inspected, not assumed)

| Plan component | Today in this repo | Status |
|---|---|---|
| Skill registry | `sources.json` (pinned upstream, suites, built-ins) | done |
| Skill loader | `skill/SKILL.md` router → `router/domains/*.md` → one skill; `scripts/install.sh` fetches at pinned commits | done |
| Skill discovery | domain indexes + `scripts/find-skill.mjs` (BM25 over ~480 installed skills) | done |
| Task router | router step 1-2, tie-breakers per domain | done (agent-side, instructions) |
| Departments | `router/departments.md`: department → domains, approval list | done (routing only) |
| Approvals | "ask before" rules in router step 3 and departments table | instructions only; not enforced |
| Issue → PR delivery | `router/domains/delivery.md`, org forms/template/policies (inherited), `prcheck.mjs`, CI | done in repo; GitHub ruleset not applied |
| Org repo map | `router/org-repos.md`: 31 embeddedos-org repos → domains → first skills | done |
| Token intelligence | built-ins `log-trim`, `repo-map`, `code-first`, `context-handoff`, `token-stats`; `scripts/measure.mjs` | done |
| Execution engine | the user's agent (Claude Code) executes; Nexus has no runtime | by design |
| Orchestrator / agent manager | the agent's own subagents (`dispatching-parallel-agents`, `subagent-driven-development`) | borrowed, not built |
| Organizations, users, teams, permissions | none | not started |
| Audit log | none (agent transcripts exist; `token-stats` reads them) | not started |
| Integrations (Microsoft 365, Google Workspace, Slack, Notion) | none | not started |
| Company dashboard | none | not started |

## The line between router and platform

Nexus is a **local, single-user, instruction layer**: files an agent reads. Everything in the "not started" rows needs a **server**: identities, stored permissions, an audit store, OAuth to SaaS tools, a UI. A Markdown router cannot enforce who may read finance records; only a service that holds the credentials can.

So the platform should be a separate service that **uses** this repo as its skill registry, not a rewrite of it:

```
Company workspace service (new)                 eSkill-Pilot (this repo)
  users · teams · roles · permissions    uses    sources.json registry
  approvals queue · audit log           ───────▶ domain indexes + departments
  connectors (M365, Google, Slack, MCP)          find-skill, install.sh
  orchestrator: plan → assign → review           built-in token tools
  dashboard
```

Candidate home for the service, from repo descriptions only (code not read): `embeddedos-org/eVera` ("local-first multi-agent AI assistant", Python/FastAPI). Decide after reading its code.

## Roadmap (each step shippable on its own)

1. **Registry metadata (this repo).** Add optional `departments`, `risk` (`read` / `write` / `outward`) and `requires` (MCP servers, API keys) per skill in `sources.json`; `check.mjs` validates them; `find-skill --department X` filters. *No server needed.*
2. **Machine-readable export (this repo).** `scripts/export.mjs` writes `registry.json` (skills, dirs, domains, departments, risk) for any orchestrator to consume.
3. **Delivery gate (this repo, done 2026-12-16).** Org governance inherited (forms, PR template, linked-issue policy, workflow guard), `nexus-check` CI, local `prcheck`; see [DELIVERY.md](DELIVERY.md). Branch ruleset pending maintainer approval.
4. **Approvals as hooks (this repo, Claude Code).** Ship optional Claude Code hooks that block `outward` actions (git push, deploy CLIs, mail/post MCP tools) until the user confirms. Enforced locally, still single-user.
5. **Workspace service (new repo or eVera).** Identities and roles; permission checks happen in the connectors, not in prompts; every tool call and approval written to an audit log.
6. **Connectors via MCP.** Microsoft 365, Google Workspace, Slack, Notion as MCP servers with per-role scopes; Nexus routes to skills, the service decides which connectors a user's session receives.
7. **Orchestrator.** Plan → assign one skill per step → human review gates for `outward` steps → deliver. Evaluate LangGraph (stateful, MIT) vs CrewAI (MIT) vs the agent's native subagents before writing one.
8. **Dashboard and analytics.** Tasks, approvals, and token usage per team (extend `token-stats` to the service's logs).

## Non-negotiables carried from the plan

- Least privilege: a user's agent gets only the connectors and documents their role allows.
- Human approval for sending external email, payments, employee-record changes, publishing.
- Task-specific context loading: one domain index and one skill per step (already how Nexus works).
- Caches keyed on model version, inputs, permissions and freshness; cheaper paths benchmarked against quality (see [../integrations/embeddedos-token-plan.md](../integrations/embeddedos-token-plan.md)).
