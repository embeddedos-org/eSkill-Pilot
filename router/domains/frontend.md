# Domain: frontend engineering

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Tailwind + Radix/shadcn-style UI when no component library is chosen yet; theme, dark mode | `ui-styling` | `vendor/uipro/.claude/skills/ui-styling` | ~2.7k |
| Add, fix, search or style shadcn components with the official CLI and registry | `shadcn` | `vendor/shadcn/skills/shadcn` | ~5.6k |
| HeroUI v3 React components | `heroui-react` | `vendor/heroui/skills/heroui-react` | ~2.2k |
| HeroUI custom themes (CSS only) | `heroui-theming` | `vendor/heroui/skills/heroui-theming` | ~3.6k |
| HeroUI Native (React Native) | `heroui-native` | `vendor/heroui/skills/heroui-native` | ~2.0k |
| Migrate HeroUI v2 → v3 | `heroui-migration` | `vendor/heroui/skills/heroui-migration` | ~1.1k |
| daisyUI component classes for Tailwind HTML/JSX | `daisyui` | `vendor/daisyui/skills/daisyui` | ~1.3k |
| Magic UI animated React components | `magic-ui` | `vendor/magic-ui/skills/magic-ui` | ~0.9k |
| React/Next.js performance rules (Vercel) | `react-best-practices` | `vendor/vercel/skills/react-best-practices` | ~1.8k |
| React/Next.js performance patterns, deeper (ECC) | `react-performance` | `vendor/ecc/skills/react-performance` | ~3.9k |
| Refactor components: composition over boolean props | `composition-patterns` | `vendor/vercel/skills/composition-patterns` | ~0.7k |
| React Native / Expo app | `react-native-skills` | `vendor/vercel/skills/react-native-skills` | ~1.1k |
| Multi-component single-file HTML artifact (React + Tailwind bundled) | `web-artifacts-builder` | `vendor/anthropic/skills/web-artifacts-builder` | ~0.8k |
| Design tokens, CSS variables, component specs | `design-system` | `vendor/uipro/.claude/skills/design-system` | ~1.9k |
| Add or sync locale keys/languages; find missing or stale translations | `i18n-sync` | `vendor/ecc/skills/i18n-sync` | ~1.8k |

Tie-breakers: the project already uses (or the user names) a library → that library's skill (`shadcn`, `heroui-*`, `daisyui`, `magic-ui`). No library chosen → `ui-styling`. Perf: start with `react-best-practices` (cheaper). Visual direction first → domain `ui-design`. Animation → domain `animation`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
