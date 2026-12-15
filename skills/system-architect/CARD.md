# system-architect (built in)

Covers: system-architect, software-architecture-review, microservices-architect, database-architect, api-architect, scalability-review (from the plan). A short review frame; go deeper with one skill from domain `architecture`.

**Start from facts:** users and traffic (now, 10×), data size and growth, latency and availability targets, team size, budget. Unknown → ask; don't design for imagined scale.

**Review in this order; for each, write one line: risk · evidence · fix.**
1. **Boundaries:** modules/services own their data; no shared tables across services. Monolith first unless teams or scaling needs differ (`codebase-design`, `hexagonal-architecture`).
2. **APIs:** resource naming, versioning, idempotent writes, pagination, error shape (`api-design`).
3. **Data:** source of truth per entity, indexes for real queries, migration path, backups tested (`database-migrations`, `postgres-patterns`).
4. **Scale:** where state lives; cache what is read often and changes rarely (`redis-patterns`); queues for slow or bursty work; know the first bottleneck.
5. **Failure:** timeouts and retries with backoff, idempotency, graceful degradation, single points of failure.
6. **Security:** authn/authz at each boundary, secrets out of code, input validation (`security-threat-model`).
7. **Operability:** health checks, logs with request IDs, metrics that answer operator questions, rollback (`deployment-patterns`, `dashboard-builder`).

**Output:** risks most severe first; one diagram via `seecode` if asked; record decisions as ADRs (`architecture-decision-records`). Embedded/firmware systems: add memory and timing budgets, ISR vs thread context, power states.
