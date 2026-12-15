# Domain: testing, QA, accessibility, security

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Accessibility, performance or SEO audit of a URL (axe, Lighthouse, pa11y CLIs) | `web-qa` | `skills/web-qa` | ~0.4k |
| Drive a local web app with Playwright to test it | `webapp-testing` | `vendor/anthropic/skills/webapp-testing` | ~1.0k |
| Automate a real browser from the terminal (Playwright CLI) | `playwright` | `vendor/openai/skills/.curated/playwright` | ~0.9k |
| Playwright E2E suite: page objects, config, CI | `e2e-testing` | `vendor/ecc/skills/e2e-testing` | ~2.0k |
| Post-deploy UI verification with a browser MCP | `browser-qa` | `vendor/ecc/skills/browser-qa` | ~1.0k |
| Design and audit accessible UI to WCAG 2.2 AA (web, iOS, Android) | `accessibility` | `vendor/ecc/skills/accessibility` | ~1.8k |
| Accessibility fixes in React/Next.js code | `frontend-a11y` | `vendor/ecc/skills/frontend-a11y` | ~3.2k |
| Language/framework security best-practice review | `security-best-practices` | `vendor/openai/skills/.curated/security-best-practices` | ~2.2k |
| Threat model a repository (trust boundaries, abuse paths) | `security-threat-model` | `vendor/openai/skills/.curated/security-threat-model` | ~1.4k |
| Security checklist while adding auth, input handling, secrets | `ecc-security-review` | `vendor/ecc/skills/security-review` | ~5.0k |

Tie-breakers: one-off audit of a page → `web-qa`; write tests → `e2e-testing`; poke at a local app → `webapp-testing`. On this Mac, Chrome cannot launch inside an agent session: run browser tools in your own terminal or connect to a Chrome you started.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
