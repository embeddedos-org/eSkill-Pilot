# load-testing (built in)

- **What:** Plan, run and read HTTP/API load tests with [k6](https://github.com/grafana/k6) (JavaScript scripts) or [Locust](https://github.com/locustio/locust) (Python users).
- **Use for:** Capacity checks, latency SLOs, regression comparisons before/after a change (eDB, eVera, eFlow FastAPI services, portals).
- **Not for:** Browser Web Vitals (`web-qa`); CPU profiling of one process (`linux-perf`).
- **Needs:** `k6` or `pip install locust` (ask first). **Target only a local or staging host the user names; load against production or a third-party host is an outward action: ask first.**

## Plan (write it down before running)

Endpoint mix and weights, ramp shape, duration, pass/fail thresholds (e.g. p95/p99 latency, error rate), the host, and what "baseline" you compare against.

## k6

```js
import http from "k6/http";
import { check, sleep } from "k6";
export const options = {
  thresholds: { http_req_duration: ["p(99) < 3000"], http_req_failed: ["rate < 0.01"] },
  stages: [{ duration: "30s", target: 15 }, { duration: "1m", target: 15 }, { duration: "20s", target: 0 }],
};
export default function () {
  const res = http.get(`${__ENV.BASE_URL}/health`);
  check(res, { "status 200": (r) => r.status === 200 });
  sleep(1);
}
```

```bash
k6 run script.js                       # one VU, once (smoke test first)
k6 run -u 5 -d 10s script.js           # 5 VUs for 10 s
BASE_URL=http://localhost:8000 k6 run script.js   # thresholds fail the run (non-zero exit)
```

## Locust

```python
from locust import HttpUser, task, between
class ApiUser(HttpUser):
    wait_time = between(1, 2)
    @task(3)
    def read(self): self.client.get("/items")
    @task
    def write(self): self.client.post("/items", json={"name": "x"})
```

```bash
locust -f locustfile.py --headless --users 10 --spawn-rate 1 -H http://localhost:8000
```

## Report

Thresholds pass/fail, p50/p95/p99, error rate, throughput at each stage, the knee where latency rises, and the environment (host size, data volume). Compare against the baseline run, same script and host; one run is a sample, not a result (`honest-status`).
