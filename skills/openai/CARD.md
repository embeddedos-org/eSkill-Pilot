# openai

Upstream: [openai/skills](https://github.com/openai/skills) @ `49f948f` · Apache-2.0 per skill; figma-* under Figma's terms
Folder: `vendor/openai/skills/.curated` (suite)

- **What:** OpenAI's curated Codex skills, routed subset: Playwright CLI, security best practices, threat modeling, GitHub PR comments and CI fixes, Jupyter, goal definition, CLI creation, Figma to code.
- **Use for:** Security review and threat models; GitHub PR chores (needs `gh`).
- **Not for:** Codex-only skills (migrate-to-codex, hatch-pet) and deploy/SaaS skills not routed; find them with `find-skill` if needed.
- **Routed:** `playwright`, `security-best-practices`, `security-threat-model`, `gh-fix-ci`, `gh-address-comments`, `jupyter-notebook`, `define-goal`, `cli-creator`, `figma-implement-design`. Rows, dirs and body costs: `router/domains/*.md`.
- **Needs:** gh (gh-*), node + npx playwright (playwright), Figma MCP server (figma-*).
- **Note:** Written for Codex; the instructions apply to Claude Code too. figma-implement-design needs the Figma MCP server.
