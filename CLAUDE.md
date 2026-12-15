# SkillPilot Nexus

Index: [CORE/MASTER.md](CORE/MASTER.md). Read only the file it points to for your task.

- Never commit `vendor/` or copy upstream code into the repo.
- Keep `skill/SKILL.md` short: its description is paid every turn, its body on every routed task.
- Before committing: `node scripts/check.mjs` must pass; include `node scripts/measure.mjs` output in the PR if routing changed.
