# ecc

Upstream: [affaan-m/ECC](https://github.com/affaan-m/ECC) @ `c4c6251` · MIT
Folder: `vendor/ecc/skills` (suite)

- **What:** Everything Claude Code (now affaan-m/ECC): 328 skills. 30 are routed by domain (backend, architecture, motion, a11y, security, SEO, research, token budgets); the rest are reachable with `scripts/find-skill.mjs`.
- **Use for:** Backend/infra patterns, motion, accessibility, research when no curated row is better.
- **Not for:** Skills tied to ECC's own tooling (configure-ecc, ecc-*), or niche domains unless `find-skill` ranks them clearly first.
- **Routed:** `api-design`, `backend-patterns`, `database-migrations`, `postgres-patterns`, `redis-patterns`, `docker-patterns`, `kubernetes-patterns`, `deployment-patterns`, `hexagonal-architecture`, `architecture-decision-records`, `error-handling`, `e2e-testing`, `browser-qa`, `accessibility`, `frontend-a11y`, `ecc-security-review`, `seo`, `motion-foundations`, `motion-patterns`, `motion-advanced`, `react-performance`, `market-research`, `deep-research`, `marketing-campaign`, `investor-materials`, `dashboard-builder`, `context-budget`, `token-budget-advisor`, `cost-aware-llm-pipeline`, `regex-vs-llm-structured-text`, `fastapi-patterns`, `python-testing`, `golang-patterns`, `mcp-server-patterns`, `react-testing` (for org Python/Go/MCP/React repos), `python-patterns`, `typescript-patterns`, `rust-patterns`, `django-patterns`, `nestjs-patterns`, `kotlin-patterns`, `swiftui-patterns`, `dart-flutter-patterns`, `git-workflow`, `conventional-commit-review`, `cpp-testing`, `contract-first`, `terraform-patterns`, `mcp-dependency-review`, `i18n-sync`, `article-writing`, `agent-harness-construction`, `prompt-caching-strategy`. Rows, dirs and body costs: `router/domains/*.md`.
- **Needs:** varies per skill.
- **Note:** 328 skills checked out; 30 are routed by domain, the rest are found with scripts/find-skill.mjs. Formerly everything-claude-code.
