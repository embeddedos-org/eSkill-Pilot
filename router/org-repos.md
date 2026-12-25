# embeddedos-org repos → domains → first skills

Read when working in an embeddedos-org repository. It narrows the domains; "First skills" are typical starting points, and a domain row that fits the task better wins. Repo facts from `gh repo list embeddedos-org` and each README, 2026-12-16 (31 repos). Org-wide rules for every repo: **`issue-to-pr` (hard rule: task → issue → one branch → one PR; `taskgate.mjs` must PASS before the first edit)**, `eos-architecture` (next step of any code or design change; run its `archcheck.mjs` before the PR), `org-ci` (linked issue, allowed workflows, Conventional Commits) and `honest-status` (claims match evidence). Vulnerabilities: private email per `SECURITY.md`, never a public issue.

| Repo | Stack | Domains | First skills |
|---|---|---|---|
| eos | C11 RTOS kernel, CMake | embedded | `embedded-c-review`, `cmake`, `eosim`, `freertos`/`zephyr` for ports |
| eBoot | C11 verified bootloader, 83 board ports | embedded | `secure-boot-review`, `embedded-c-review`, `fuzzing`, `linker-scripts` |
| eFirmware | C11 image toolkit (`efwtool`) | embedded | `secure-boot-review`, `embedded-c-review` |
| eAI, eLLM, eNI | C11/C99 on-device AI, LLM, BCI | embedded | `embedded-c-review`, `sanitizers`, `static-analysis` |
| eBrowser | C11 browser | embedded, quality | `embedded-c-review`, `fuzzing` (parsers) |
| eos-health | C wearables + 2 KiCad boards | embedded, hardware | `embedded-c-review`, `zephyr`, `use-kicad-cli`; `honest-status` (not a medical device) |
| ebuild | Python build tool | embedded, languages, quality | `ebuild`, `python-patterns`, `python-testing` |
| EoSim | Python simulator + MCP server | embedded, engineering, languages | `eosim`, `mcp-server-patterns`, `python-testing` |
| EoStudio | Python Tkinter IDE (experimental) | engineering | `python-testing` |
| eIPC | Go IPC + C SDK (HMAC, tokens, TLS) | architecture, embedded | `golang-patterns`, `secure-boot-review` (crypto items), `security-threat-model` |
| eSec | policy and design only; code lives in `eos/services/{crypto,security}` | quality | `eos-architecture`, `security-threat-model`, `honest-status` |
| eDB | Python multi-model DB on SQLite | architecture | `fastapi-patterns`, `database-migrations`, `python-testing` |
| eVera | Python/FastAPI multi-agent assistant | architecture, engineering | `fastapi-patterns`, `dispatching-parallel-agents`, `python-testing` |
| eFlow | Python dataflow prototype + MCP | engineering | `mcp-server-patterns`, `python-testing` |
| eNet | networking design record; code lives in `eos/net` | architecture | `eos-architecture`, `honest-status` |
| eSyncBridge-Agents | Python chat sync | architecture | `fastapi-patterns`, `python-testing` |
| eOffice | 11 React/TS apps | frontend, languages, quality | `react-best-practices`, `typescript-patterns`, `react-testing`, `accessibility` |
| eApps | app catalog monorepo, static site | frontend, languages, quality | `react-testing`, `web-qa` |
| embeddedos-org.github.io, www.embeddedos.org, embeddedos-org | portals (HTML / React) | frontend, quality, documents | `web-qa`, `accessibility`, `honest-status` |
| eBooks | GitBook docs | documents | `honest-status`, `doc-coauthoring` |
| ePhysicalAI-PCB-Hardware-Designs | KiCad (335 files), BOMs, Python tooling | hardware | `use-kicad-cli`, `cad-pcb` (review), `python-testing` |
| eFPGA, epu | FPGA/processor research (little HDL) | hardware, architecture | `systemverilog`, `fpga`, `system-architect` |
| eos-aero | aerospace concept + TS dashboard | frontend, documents | `honest-status`, `react-testing` |
| .github, embeddedos-stack | org governance, stack manifest | delivery | `org-ci` |
| eSkill-Pilot | this repo | delivery, tokens | `issue-to-pr`, `org-ci` |
