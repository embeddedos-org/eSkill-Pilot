# anthropic

Upstream: [anthropics/skills](https://github.com/anthropics/skills) @ `c82f95b` · Apache-2.0 per skill (LICENSE.txt); doc-coauthoring has none
Folder: `vendor/anthropic/skills` (suite)

- **What:** Anthropic's public skills: frontend-design, webapp-testing, docx/xlsx/pptx/pdf, mcp-builder, skill-creator, canvas-design, algorithmic-art, theme-factory, doc-coauthoring, internal-comms, web-artifacts-builder.
- **Use for:** Office files (create/edit), Playwright testing of local apps, MCP servers, skill authoring.
- **Not for:** Anthropic-brand-only and Claude-product skills (brand-guidelines, claude-api, academy-guide) are not routed.
- **Routed:** `frontend-design`, `webapp-testing`, `docx`, `xlsx`, `pptx`, `pdf`, `mcp-builder`, `skill-creator`, `canvas-design`, `algorithmic-art`, `theme-factory`, `doc-coauthoring`, `internal-comms`, `web-artifacts-builder`. Rows, dirs and body costs: `router/domains/*.md`.
- **Needs:** python3, node, LibreOffice for some docx/xlsx/pptx steps.
- **Note:** No repo-level license; each skill folder carries its own LICENSE.txt.
