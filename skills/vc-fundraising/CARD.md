# vc-fundraising (fundraising-narrative, investor-relations)

Upstream: [tjboudreaux/cc-skills-vc-fundraising](https://github.com/tjboudreaux/cc-skills-vc-fundraising) @ `dc227c8` · MIT
Folder: `vendor/vc-fundraising/skills` (suite; sparse checkout: `skills/` and `agents/`)

- **What:** Two knowledge skills for founders raising venture capital. `fundraising-narrative`: the pitch story (earned secret, "why now", customer as hero, market size, Sequoia 10-slide order, what each stage must prove). `investor-relations`: monthly investor updates (5-15 format), board decks and meetings, bad news and pivots, building investor relationships before a raise, warm-intro requests.
- **Use for:** One of the two per step; rows and tie-breakers in `router/domains/business.md`.
- **Not for:** Deck text once the story is agreed, one-pagers, investor memos and financial models (`investor-materials`); building the slide file (`slides`, `pptx`); customer outreach (`sales`); term sheets, valuation or securities questions (a lawyer or advisor decides; these skills give no legal or financial advice).
- **Routed:** `fundraising-narrative`, `investor-relations`.
- **Playbook:** for a step in the table, read that one file from `vendor/vc-fundraising/agents` after the skill. It is a reference of the skill, not a second skill. Scoring, Q&A and the raise plan need it (the SKILL.md has no rubric, question list or process plan); for the other two rows it is optional. Each file is written as a Claude Code subagent prompt: use its rubric and questions, ignore its `tools:` and `model:` lines.

  | Step | Skill | File |
  |---|---|---|
  | Score a pitch (11 dimensions, 55 points) | `fundraising-narrative` | `pitch-analyst.md` |
  | Build the narrative and slide text from the company's facts (it asks when the earned secret is unclear) | `fundraising-narrative` | `narrative-architect.md` |
  | Prepare for or rehearse investor Q&A | `fundraising-narrative` | `qa-coach.md` |
  | Plan the raise: readiness, phases, funnel, timing | `investor-relations` | `fundraise-strategist.md` |
  | Draft an update, board narrative or crisis note | `investor-relations` | `investor-update-writer.md` |

- **Needs:** nothing to install. The agent files name web search; use it only if the session has it, and do not put the company's unpublished metrics into search queries.
- **Never:** invent or round up metrics, traction, customer names or investor interest: every number comes from the user, and a gap is marked as a gap. Never state a deadline, term sheet, round size or competing interest the user has not confirmed. Never attribute a quote to a named person unless it is verified. Facts about an investor or partner come from the user or a cited search result; otherwise mark them unverified. Never send an update, intro request or any message to an investor: output is a draft for the founder.
- **Note:** Not installed: the plugin's six slash commands (`/pitch-review`, `/build-narrative`, `/qa-prep`, `/fundraise-plan`, `/investor-update`, `/board-deck`) and its manifest; install the plugin from its README if you want those. Both skills end with a table for a companion plugin (`cc-thinking-skills`); it is not routed and not needed. The files quote percentages and investor sayings without sources (for example "68% of seed rounds start with warm intros"): do not repeat a statistic in a deliverable unless the user can source it. `fundraise-strategist.md` includes opinions on term sheets and bridge financing: present them as questions for the founder's lawyer, not advice. Advice reflects US venture practice.
- **Cost:** `fundraising-narrative` ~2.6k tok, `investor-relations` ~2.2k tok; one playbook file adds ~1.9-2.7k tok.
