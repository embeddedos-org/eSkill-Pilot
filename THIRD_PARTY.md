# Third-party skills

SkillPilot Nexus does **not** include upstream code. `scripts/install.sh` fetches each project from its own repository at the commit pinned in `sources.json`, into the gitignored `vendor/` folder. Each project stays under its own license:

| Skill | Repository | License |
|---|---|---|
| teardown | https://github.com/elvarofficial/teardown | MIT |
| anatomy | https://github.com/wheresryan22/anatomy | MIT |
| factory | https://github.com/AirsupHQ/factory-skill | MIT (bundles three.js, MIT) |
| anima | https://github.com/Garinmckayl/anima | MIT |
| tinycharts | https://github.com/tunglt1810/tinycharts | PolyForm Noncommercial 1.0.0 |
| seecode | https://github.com/Aryanutkarsh/SeeCode | MIT |
| sales | https://github.com/ethanplusai/sellbird (`skills/` only) | AGPL-3.0 |
| ui-ux-pro-max, ui-styling, design-system, brand, design, banner-design, slides | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (`.claude/skills/` only) | MIT |

**tinycharts:** noncommercial use only. Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810). License: https://polyformproject.org/licenses/noncommercial/1.0.0

**sellbird:** if you modify its files and offer them to others over a network, AGPL-3.0 obligations apply to those files.

| impeccable | https://github.com/pbakaus/impeccable | Apache-2.0 |
| taste | https://github.com/Leonxlnx/taste-skill | MIT |
| design-md | https://github.com/VoltAgent/awesome-design-md | MIT |
| anthropic (suite) | https://github.com/anthropics/skills | Apache-2.0 per skill folder; no repo-level license; doc-coauthoring has no license file |
| vercel (suite) | https://github.com/vercel-labs/agent-skills | **no license stated** |
| superpowers (suite) | https://github.com/obra/superpowers | MIT |
| mattpocock (suite) | https://github.com/mattpocock/skills | MIT |
| zaks (suite) | https://github.com/zaks-io/skills | MIT |
| gh-skills (suite) | https://github.com/odykyi/gh-skills | MIT (LICENSE file; GitHub's API reports NOASSERTION) |
| lowlevel (suite) | https://github.com/mohitmishra786/low-level-dev-skills | MIT |
| use-kicad-cli | https://github.com/FradSer/dotclaude (`hardware/skills/use-kicad-cli`) | MIT |
| cad-pcb | https://github.com/earthtojake/text-to-cad (`skills/pcb`) | MIT |
| mindrally (suite) | https://github.com/Mindrally/skills (5 folders) | Apache-2.0 |
| openai (suite) | https://github.com/openai/skills | Apache-2.0 per skill folder; figma-* under Figma's terms; notion-* © Notion (not routed) |
| ecc (suite) | https://github.com/affaan-m/ECC | MIT |
| shadcn | https://github.com/shadcn-ui/ui (`skills/shadcn`) | MIT |
| magic-ui | https://github.com/magicuidesign/magicui (`skills/magic-ui`) | MIT |
| heroui (suite) | https://github.com/heroui-inc/heroui (`skills/`) | Apache-2.0 |
| daisyui | https://github.com/saadeghi/daisyui (`skills/daisyui`) | MIT |
| vc-fundraising (suite) | https://github.com/tjboudreaux/cc-skills-vc-fundraising (`skills/` and `agents/` only) | MIT |

**No license stated (vercel-labs/agent-skills):** Nexus does not redistribute it; `install.sh` fetches it for local use. Check the owner's terms before commercial redistribution.

**Per-skill licenses (anthropics, openai):** read the `LICENSE.txt` inside a skill folder before reusing its files.

Skill names and descriptions in `skills/*/CARD.md` and `router/domains/*.md` are summaries written for this project.
