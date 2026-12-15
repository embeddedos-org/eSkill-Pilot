# Domain: business, marketing, research

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| B2B sales: cold email, follow-ups, objections, lead qualification, prospecting, social posts | `sales` | `vendor/sales/skills` | 1-2 files ~1-3.5k |
| Market research, competitive analysis, due diligence | `market-research` | `vendor/ecc/skills/market-research` | ~1.0k |
| Cited multi-source research report (needs Firecrawl/Exa MCP) | `deep-research` | `vendor/ecc/skills/deep-research` | ~1.5k |
| Marketing campaign: audience, positioning, channels, calendar | `marketing-campaign` | `vendor/ecc/skills/marketing-campaign` | ~1.3k |
| SEO audit and fixes: technical, on-page, structured data | `seo` | `vendor/ecc/skills/seo` | ~1.1k |
| Pitch deck content, one-pager, investor memo, financial model | `investor-materials` | `vendor/ecc/skills/investor-materials` | ~0.7k |

Rules: draft for the user to review. Never send email, post, publish or contact anyone; never invent facts about a person or company. `sales` loads files, not a SKILL.md: see section 2b of the router.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
