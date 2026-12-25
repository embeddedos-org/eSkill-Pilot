# Task routing examples

Expected route for sample prompts. Use as a manual eval set: give the prompt to an agent with only `skillpilot-nexus` installed and check which domain and skill it loads. `node scripts/find-skill.mjs` must also rank the expected skill first for the long-tail rows.

| Prompt | Expected |
|---|---|
| "Show me how a Cessna's landing gear retracts, as something I can take apart" | `teardown` |
| "Make a 3D cutaway of a gearbox with a video tour" | `teardown` |
| "An isometric figure of a dial indicator for our docs page" | `anatomy` |
| "Premium Linear-style illustration of a mechanical keyboard switch" | `anatomy` |
| "A line that makes 2,000 e-bike motors a day; where's the bottleneck?" | `factory` |
| "Simulate a bakery that bakes 10,000 croissants an hour" | `factory` |
| "How semaglutide acts on GLP-1 receptors, as an interactive figure" | `anima` |
| "The anatomy of a neuron's synapse" | `anima` |
| "The anatomy of a mechanical watch" | `anatomy` |
| "A clickable hand-drawn sheet of how a vending machine handles coins" | `tinycharts` |
| "Architecture diagram of our API gateway, export as SVG" | `seecode` |
| "Turn this Mermaid sequence diagram into a clean animated one" | `seecode` |
| "Bar chart of monthly signups from this CSV" | `seecode` |
| "Review this settings page for accessibility and layout issues" | `ui-ux-pro-max` (`ui-ux` if `uipro` not installed) |
| "Pick a color palette and font pairing for a fintech dashboard" | `ui-ux-pro-max` |
| "Build this settings form with shadcn/ui and dark mode" | `shadcn` (no library named: `ui-styling`) |
| "Set up primitive, semantic and component tokens as CSS variables" | `design-system` |
| "Write brand voice guidelines for our dev-tools startup" | `brand` |
| "Design a logo and a matching icon set for a coffee app" | `design` |
| "A LinkedIn cover banner for our product launch" | `banner-design` |
| "A 10-slide pitch deck for our seed round, as HTML" | `slides` |
| "One bar chart for slide 4" | `seecode` |
| "Write a cold email to a VP Eng at a Series A startup" | `sales` |
| "They said 'no budget this quarter', how do I reply?" | `sales` |
| "Our seed pitch feels flat. What's our 'why now' and how should the story go?" | `fundraising-narrative` |
| "Score this pitch deck the way a VC partner would" | `fundraising-narrative` (+ playbook `pitch-analyst.md`, per the card) |
| "Grill me with the questions a Series A partner will ask" | `fundraising-narrative` (+ playbook `qa-coach.md`, per the card) |
| "The story is agreed. Write the text for our seed deck" | `investor-materials` |
| "Draft this month's investor update from these numbers" | `investor-relations` |
| "Plan our Series A raise: are we ready, and what happens week by week?" | `investor-relations` (+ playbook `fundraise-strategist.md`, per the card) |
| "We missed the quarter. How do I tell the board?" | `investor-relations` |
| "Write a one-page investor memo and a 3-year model" | `investor-materials` |
| "The ebuild run failed, here's 3,000 lines of output" | `log-trim` |
| "EoSim test log is huge, find why the UART test failed" | `log-trim` |
| "I'm new to the eos repo, where is the scheduler and what calls it?" | `repo-map` |
| "Review what changed since main" | `matt-code-review` (big diff: `diffmap` first) |
| "What does page 40 of this datasheet PDF say about sleep current?" | `local-files` |
| "Pull the numbers out of power-budget.xlsx" | `local-files` |
| "Count failed jobs per board in this results.json" | `code-first` |
| "We're near the context limit, save state so a new session can continue" | `context-handoff` |
| "How many tokens did my last session use, and where did they go?" | `token-stats` |
| "This landing page looks generic, polish it" | `impeccable` |
| "Build our company website, it has to look premium, not AI-made" | `taste` |
| "Restyle the dashboard to feel like Linear" | `design-md` (read `linear.app/DESIGN.md` only) |
| "Create a .docx report from these notes" | `docx` |
| "Make our Next.js app faster" | `react-best-practices` |
| "Fix this bug: login fails after refresh" | `systematic-debugging` |
| "Turn what we discussed into a spec" | `to-spec` |
| "Threat model this repo" | `security-threat-model` |
| "Design the REST API for orders" | `api-design` |
| "Add a dialog with shadcn" | `shadcn` |
| "Animated marquee of customer logos" | `magic-ui` |
| "Theme our HeroUI app with brand colors" | `heroui-theming` |
| "Use daisyUI cards for this pricing grid" | `daisyui` |
| "Review the architecture of our notification service before we scale 10x" | `system-architect` |
| "Run an accessibility and Lighthouse audit on staging" | `web-qa` |
| "I'm in Finance: compare this month's expenses with last month in Excel" | `router/departments.md` → `code-first` for the numbers, then `xlsx` |
| "Skill for Terraform modules?" (no row) | `find-skill` → top hit only if it clearly fits |
| "Fix the null check in uart.c" (small, known file) | none, just do it |
| "Explain how gears work" (no visual asked) | none, answer directly |
| "Draw a factory" (no numbers, unclear) | ask one question: simulation (`factory`) or figure (`anatomy`) |
| "Write a GitHub issue for adding Terraform support, ready for an agent to implement" | `issue-to-pr` |
| "Does my PR description satisfy the repo's PR rules for issue #12?" | `issue-to-pr` |
| "Issue #12 is vague; make it ready to implement" | `ziw-triage` |
| "Split this approved spec into one-PR issues in dependency order" | `ziw-to-issues` |
| "Implement issue #12 and open a draft PR" | `ziw-implement` |
| "Open the PR for this branch and link issue #12" | `ziw-pr` (push: ask first) |
| "Write the description for this PR" | `matt-pr` |
| "Independently check PR #14 against issue #12's acceptance criteria" | `ziw-code-review` (fresh session) |
| "Review PR #14 and post the review on GitHub" | `pr-reviewer` (posting: ask first) |
| "PR #14 has 15 review comments, work through them" | `pr-feedback-handler` |
| "What in our PR queue needs me today?" | `pr-queue-digest` |
| "Triage the new issues and outside PRs that came in this week" | `matt-triage` |
| "Add an nRF52 HAL to eos" | `eos-architecture` first, then the tool skill |
| "Which repo should this TLS code go in?" | `eos-architecture` |
| "Does this eBoot PR follow our architecture?" | `eos-architecture` |
| "Review this eos scheduler diff for undefined behavior and ISR safety" | `embedded-c-review` |
| "Check eBoot's new rollback counter change before I merge it" | `secure-boot-review` |
| "ebuild test says no tests were found in eAI, why?" | `ebuild` |
| "Boot the eBoot stm32f4 image in simulation and confirm it prints the banner" | `eosim` |
| "Add an SBOM and KEV scan to eDB's CI" | `org-ci` |
| "Make the eNI README status section match what actually works" | `honest-status` |
| "arm-none-eabi link fails: region FLASH overflowed" | `linker-scripts` |
| "Set up a CMake toolchain file for riscv64-unknown-elf" | `cmake` |
| "Run clang-tidy over eLLM with compile_commands.json" | `static-analysis` |
| "Fuzz eFirmware's image header parser" | `fuzzing` |
| "Port the eos-health band firmware to Zephyr with a devicetree overlay" | `zephyr` |
| "Run DRC and export Gerbers for the HEALTH-BAND board" | `use-kicad-cli` |
| "Review this KiCad board before we order it from JLCPCB" | `cad-pcb` (read-only unless the user agrees) |
| "Review eIPC's broker goroutines for races" | `golang-patterns` |
| "Add JWT/RBAC to eDB's FastAPI service" | `fastapi-patterns` |
| "Write pytest fixtures for EoSim's platform registry" | `python-testing` |
| "Add Vitest tests for eOffice's sheets toolbar" | `react-testing` |
| "Review EoSim's MCP tool schemas" | `mcp-server-patterns` |
| "Add type hints and clean up this Python CLI module" | `python-patterns` |
| "Tighten our tsconfig and fix the any types in eOffice" | `typescript-patterns` |
| "Rebase my branch onto master and squash the fixup commits" | `git-workflow` |
| "Write a Conventional Commits message for what I staged" | `conventional-commit-review` |
| "Profile eLLM's matmul on my Linux box" | `linux-perf` |
| "Find the leak in this host test without rebuilding" | `valgrind` |
| "eos-health band drains its battery in sleep" | `low-power-embedded` |
| "Define one OpenAPI contract for eDB that clients are generated from" | `contract-first` |
| "Check our .mcp.json for unpinned servers" | `mcp-dependency-review` |
| "to-tickets says the issue tracker was never set up" | `setup-matt-pocock-skills` |
| "Add German and Japanese to the portal's locale files" | `i18n-sync` |
| "Build a SwiftUI settings screen with @Observable state" | `swiftui-patterns` |
| "Write a SystemVerilog FIFO with a testbench for eFPGA" | `systemverilog` |
| "Our Vivado build misses timing on the AXI clock" | `fpga` |
| "Harden this deploy shell script: quoting and error handling" | `bash-scripting` |
| "Add OpenTelemetry traces and structured logs to eVera" | `observability-guidelines` |
| "Explore this CSV of sensor readings in pandas and chart the drift" | `data-analysis-jupyter` |
| "Load test eDB's API on localhost: 50 users, p95 under 300 ms" | `load-testing` |
| "Quantize this model to Q4_K_M GGUF for eLLM and compare perplexity" | `model-quantization` |
| "Run a MISRA check on eBoot's core and draft deviations" | `misra-check` |
| "Draft a hazard log and FMEA for the eos-health band" | `functional-safety-docs` |
| "Write the changelog for eSkill-Pilot since the last tag" | `changelog` |
| "Can we ship this with these npm and pip dependencies? Check their licenses" | `license-compliance` |
| "Build an eval set for eVera's router agent and compare two prompts" | `llm-evals` |
