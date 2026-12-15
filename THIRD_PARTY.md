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

**tinycharts:** noncommercial use only. Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810). License: https://polyformproject.org/licenses/noncommercial/1.0.0

**sellbird:** if you modify its files and offer them to others over a network, AGPL-3.0 obligations apply to those files.

Skill names and descriptions in `skills/*/CARD.md` are summaries written for this project.
