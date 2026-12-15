# sales

Upstream: [ethanplusai/sellbird](https://github.com/ethanplusai/sellbird) @ `b9787e4` · AGPL-3.0
Entry: `vendor/sales/skills/<file>.md` (sparse checkout: only `skills/` is downloaded)

- **Use for:** writing and planning B2B outreach: cold email and sequences, objection replies, lead qualification (BANT, MEDDIC), prospecting and account plans, offer timing, LinkedIn and social posts.
- **How it loads:** knowledge files, not a SKILL.md. The router picks 1-2 files from the table in `skill/SKILL.md` section 2b.
- **Never:** send email, post, or message anyone; invent facts about a prospect. Output is a draft for the user.
- **Not included:** the Sellbird platform (Python app that finds leads, sends mail, handles replies). Install it from its README if wanted. It needs API keys and sends real email.
- **Cost:** 17 files, ~20k tok total; a typical task reads ~1.5-5k tok.
