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
| "Build this settings form with shadcn/ui and dark mode" | `ui-styling` |
| "Set up primitive, semantic and component tokens as CSS variables" | `design-system` |
| "Write brand voice guidelines for our dev-tools startup" | `brand` |
| "Design a logo and a matching icon set for a coffee app" | `design` |
| "A LinkedIn cover banner for our product launch" | `banner-design` |
| "A 10-slide pitch deck for our seed round, as HTML" | `slides` |
| "One bar chart for slide 4" | `seecode` |
| "Write a cold email to a VP Eng at a Series A startup" | `sales` |
| "They said 'no budget this quarter', how do I reply?" | `sales` |
| "The ebuild run failed, here's 3,000 lines of output" | `log-trim` |
| "EoSim test log is huge, find why the UART test failed" | `log-trim` |
| "I'm new to the eos repo, where is the scheduler and what calls it?" | `repo-map` |
| "Review what changed since main" | `repo-map` (diffmap) |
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
