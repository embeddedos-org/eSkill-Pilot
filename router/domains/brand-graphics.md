# Domain: brand and graphics

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Brand voice, messaging, style guide, brand asset checks | `brand` | `vendor/uipro/.claude/skills/brand` | ~1.0k |
| Logo, icon set, corporate identity (CIP), mockups, social photos | `design` | `vendor/uipro/.claude/skills/design` | ~3.7k |
| Banner: social cover, ad, website hero, print | `banner-design` | `vendor/uipro/.claude/skills/banner-design` | ~1.8k |
| Slide deck, pitch deck, HTML presentation | `slides` | `vendor/uipro/.claude/skills/slides` | ~0.4k |
| Apply a ready-made color/font theme to slides, docs or pages | `theme-factory` | `vendor/anthropic/skills/theme-factory` | ~0.8k |

Tie-breakers: brand words/rules → `brand`; one banner → `banner-design`; logo/icons/CIP → `design`; a deck → `slides` (a .pptx file → `pptx`, domain `documents`; investor deck content → domain `business` (its tie-breakers pick the skill)).

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
