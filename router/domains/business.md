# Domain: business, marketing, research

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| B2B sales: cold email, follow-ups, objections, lead qualification, prospecting, social posts | `sales` | `vendor/sales/skills` | 1-2 files ~1-3.5k |
| Market research, competitive analysis, due diligence | `market-research` | `vendor/ecc/skills/market-research` | ~1.0k |
| Cited multi-source research report (needs Firecrawl/Exa MCP) | `deep-research` | `vendor/ecc/skills/deep-research` | ~1.5k |
| Marketing campaign: audience, positioning, channels, calendar | `marketing-campaign` | `vendor/ecc/skills/marketing-campaign` | ~1.3k |
| SEO audit and fixes: technical, on-page, structured data | `seo` | `vendor/ecc/skills/seo` | ~1.1k |
| Pitch deck content, one-pager, investor memo, financial model | `investor-materials` | `vendor/ecc/skills/investor-materials` | ~0.7k |
| VC pitch story: earned secret, "why now", market-size slide, slide order; review or score a pitch; investor Q&A prep | `fundraising-narrative` | `vendor/vc-fundraising/skills/fundraising-narrative` | ~2.6k |
| Investor update, board deck or meeting, bad news or a pivot to investors, pre-raise relationships, raise plan | `investor-relations` | `vendor/vc-fundraising/skills/investor-relations` | ~2.2k |

Tie-breakers: pitch story not settled yet, or a pitch to critique → `fundraising-narrative`; deck text once the story is agreed, one-pager, memo, model → `investor-materials` (deck text with nothing said about the story: `fundraising-narrative` first); writing to people who already invested or sit on the board → `investor-relations`; the slide file itself → `slides` or `pptx` afterwards. Scoring a pitch, Q&A practice and a raise plan need one playbook file, and narrative building or an update may use one: read `skills/vc-fundraising/CARD.md` for which. The playbook is a reference of the skill, not a second skill.

Rules: draft for the user to review. Never send email, post, publish or contact anyone; never invent facts about a person or company, or metrics for a pitch or update, or a deadline, term sheet, round size or investor interest the user has not confirmed; do not repeat a statistic or quote from a skill in a deliverable unless the user can source it. `sales` loads files, not a SKILL.md: see section 2b of the router.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
