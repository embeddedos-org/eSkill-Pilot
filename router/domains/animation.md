# Domain: animation and motion

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Motion tokens, spring presets, reduced-motion rules for a product | `motion-foundations` | `vendor/ecc/skills/motion-foundations` | ~2.4k |
| React/Next.js UI animations: modal, toast, stagger, page transitions (Motion library) | `motion-patterns` | `vendor/ecc/skills/motion-patterns` | ~3.3k |
| Drag & drop, gestures, text and SVG path animation | `motion-advanced` | `vendor/ecc/skills/motion-advanced` | ~4.7k |
| Native page/element transitions with React's View Transition API | `react-view-transitions` | `vendor/vercel/skills/react-view-transitions` | ~3.6k |

Not routed as their own skills (no upstream Agent Skill exists; checked 2026-12-14): **GSAP/ScrollTrigger** → `ui-ux-pro-max` (16 GSAP motion presets, domain `ui-design`); **three.js** → `teardown`/`factory` (domain `visuals`); **Lottie, Rive** → use their official docs. Animated components → `magic-ui` (domain `frontend`).
Tie-breakers: tokens/rules first → `motion-foundations`; one concrete UI animation → `motion-patterns`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
