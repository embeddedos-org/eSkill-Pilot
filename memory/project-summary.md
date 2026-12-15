# Project summary

Running log of decisions. Newest first. Keep each entry to a few lines.

## 2026-12-14: v0.1
- Created `srpatcha/skillpilot-nexus` (private). Name chosen by owner: **skillpilot-nexus**.
- Adopted 7 upstream skills, pinned by commit in `sources.json`: teardown, anatomy, factory, anima, tinycharts, seecode, sales (sellbird playbooks). `ui-ux` is built in.
- **Decision: route, don't vendor.** Upstream code is fetched into gitignored `vendor/`, not committed. Reasons: smaller repo, upstream stays authoritative, and license compliance (tinycharts is PolyForm Noncommercial, sellbird is AGPL-3.0).
- **Decision: sellbird = knowledge only.** Only `skills/*.md` is checked out (sparse). The router never sends email or posts; the platform is a separate install.
- Measured (chars/4 estimate): the 6 SKILL.md upstream descriptions cost ~1.1k tok/turn if installed directly; the router description costs ~110 tok/turn.
- Correction to the original brief: `anima` is biology figures, not general animation.
- Not done yet: real-session token benchmark; Codex/Cursor install targets; integrations from `integrations/token-tools.md`.
