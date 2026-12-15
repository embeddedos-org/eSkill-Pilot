# design

Upstream: [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) @ `8b1c526` · MIT (suite `uipro`, one checkout of `.claude/skills`)
Entry: `vendor/uipro/.claude/skills/design/SKILL.md`

- **Use for:** logos (55 styles), SVG icon sets, corporate identity programs (CIP deliverables and mockups), social photos rendered from HTML.
- **Not for:** a single banner (`banner-design`), a slide deck (`slides`), app UI (`ui-ux-pro-max`). It overlaps both; the router sends those to the narrower skill.
- **Needs:** python3. Image generation needs `GEMINI_API_KEY` and `pip install google-genai pillow` (paid API; ask first). Search scripts work without a key.
- **Cost:** body ~3.7k tok.
