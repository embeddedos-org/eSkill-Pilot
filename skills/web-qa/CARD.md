# web-qa (built in)

Covers: axe-core, Lighthouse, pa11y, Playwright (from the plan's testing list). Flags checked against each project's README on 2026-12-14.

| Check | Command | Output to read |
|---|---|---|
| Accessibility (axe) | `npx @axe-core/cli <url> --stdout > axe.json` (`--tags wcag2a,wcag2aa` to narrow) | violations: `jq '.[0].violations[] \| {id, impact, n: (.nodes\|length)}' axe.json` |
| Accessibility (pa11y) | `npx pa11y <url> --reporter json > pa11y.json` (`--standard WCAG2AA`, `--runner axe`) | `jq 'group_by(.code) \| map({code: .[0].code, n: length})' pa11y.json` |
| Performance, SEO, best practices | `npx lighthouse <url> --only-categories=performance,accessibility,seo --output json --output-path=lh.json --chrome-flags="--headless"` | `jq '.categories \| map_values(.score)' lh.json`, then failing audits only |
| E2E / interaction | `npm init playwright@latest` once, then `npx playwright test`; traces: `npx playwright show-trace trace.zip` | failures only (`log-trim`) |

- **Read results with `jq`, never the raw report**: a Lighthouse JSON is often several MB.
- **Fix order:** critical/serious axe violations → Lighthouse failing audits with the largest savings → the rest.
- **This Mac:** Chrome cannot launch inside an agent session. Run these in your own terminal (or connect to a Chrome started with `--remote-debugging-port=9222`) and give the agent the JSON file.
- **Ask first:** `npx` downloads packages; licenses: axe-core MPL-2.0, Lighthouse Apache-2.0, pa11y LGPL-3.0, Playwright Apache-2.0.
- Deeper skills: `e2e-testing`, `accessibility`, `frontend-a11y`, `webapp-testing` (domain `quality`).
