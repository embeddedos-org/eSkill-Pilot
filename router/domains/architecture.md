# Domain: software architecture and backend

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| **Any code or design change in an embeddedos-org repo**: where it belongs, which ADR binds it, compliance check | `eos-architecture` | `skills/eos-architecture` | ~0.9k |
| System design or architecture review: scalability, APIs, data, failure modes | `system-architect` | `skills/system-architect` | ~0.4k |
| Design deep modules; shared design vocabulary | `codebase-design` | `vendor/mattpocock/skills/engineering/codebase-design` | ~1.5k |
| Find refactoring/deepening opportunities in a codebase | `improve-codebase-architecture` | `vendor/mattpocock/skills/engineering/improve-codebase-architecture` | ~1.5k |
| Build or sharpen a domain model (DDD terms) | `domain-modeling` | `vendor/mattpocock/skills/engineering/domain-modeling` | ~0.8k |
| Ports & adapters / hexagonal boundaries | `hexagonal-architecture` | `vendor/ecc/skills/hexagonal-architecture` | ~2.9k |
| Record an architecture decision (ADR) | `architecture-decision-records` | `vendor/ecc/skills/architecture-decision-records` | ~1.8k |
| REST API design: resources, status codes, pagination, errors | `api-design` | `vendor/ecc/skills/api-design` | ~3.3k |
| Server-side patterns: services, caching, auth, background jobs | `backend-patterns` | `vendor/ecc/skills/backend-patterns` | ~3.3k |
| Typed errors and error boundaries (TS, Python, Go) | `error-handling` | `vendor/ecc/skills/error-handling` | ~2.7k |
| Safe, reversible schema migrations | `database-migrations` | `vendor/ecc/skills/database-migrations` | ~4.1k |
| PostgreSQL schema, indexes, query tuning | `postgres-patterns` | `vendor/ecc/skills/postgres-patterns` | ~1.0k |
| Redis caching, locks, rate limits, pub/sub | `redis-patterns` | `vendor/ecc/skills/redis-patterns` | ~3.0k |
| Docker / Compose | `docker-patterns` | `vendor/ecc/skills/docker-patterns` | ~4.2k |
| Kubernetes workloads, probes, RBAC, autoscaling | `kubernetes-patterns` | `vendor/ecc/skills/kubernetes-patterns` | ~4.1k |
| CI/CD, health checks, rollback strategy | `deployment-patterns` | `vendor/ecc/skills/deployment-patterns` | ~2.8k |
| Monitoring dashboards (Grafana etc.) that answer operator questions | `dashboard-builder` | `vendor/ecc/skills/dashboard-builder` | ~0.6k |
| FastAPI service: routers, dependencies, auth (JWT/RBAC), async DB (eDB, eVera, eFlow) | `fastapi-patterns` | `vendor/ecc/skills/fastapi-patterns` | ~3.9k |
| Go service or library: errors, interfaces, goroutines, concurrency (eIPC) | `golang-patterns` | `vendor/ecc/skills/golang-patterns` | ~3.6k |
| One machine-checked API contract (OpenAPI/AsyncAPI/protobuf/JSON Schema) shared by provider and consumers | `contract-first` | `vendor/ecc/skills/contract-first` | ~2.4k |
| Terraform/OpenTofu: modules, remote state, safe plan/apply, CI (apply: ask first) | `terraform-patterns` | `vendor/ecc/skills/terraform-patterns` | ~4.4k |
| Observability design: OpenTelemetry traces, metrics, structured logs, correlation IDs | `observability-guidelines` | `vendor/mindrally/observability-guidelines` | ~0.9k |

Tie-breakers: embeddedos-org repo → `eos-architecture` before any row here; org ADR numbers come from the org register, not from `architecture-decision-records`' local count. Broad review → `system-architect` first, then one specific skill for the weakest area. Architecture diagram → `seecode` (domain `visuals`). Mapping an unfamiliar repo → `repo-map` (domain `tokens`).

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
