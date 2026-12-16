# Domain: languages and mobile (idioms and project structure per language, shell)

Use when the work is mainly "write good <language>"; a framework or domain row elsewhere wins when one fits (FastAPI, Go services → architecture; C firmware → embedded; React → frontend; tests → quality).

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Python code: idioms, type hints, PEP 8, packaging, project layout | `python-patterns` | `vendor/ecc/skills/python-patterns` | ~4.2k |
| TypeScript/JavaScript: strict config, type design, narrowing, generics, async errors | `typescript-patterns` | `vendor/ecc/skills/typescript-patterns` | ~5.1k |
| Rust: ownership, errors, traits, concurrency (no_std/FFI/unsafe → find-skill) | `rust-patterns` | `vendor/ecc/skills/rust-patterns` | ~3.4k |
| Django / DRF app: models, ORM queries, caching, middleware | `django-patterns` | `vendor/ecc/skills/django-patterns` | ~5.3k |
| NestJS backend: modules, providers, DTO validation, guards | `nestjs-patterns` | `vendor/ecc/skills/nestjs-patterns` | ~1.6k |
| Kotlin / Android: coroutines, null safety, idioms | `kotlin-patterns` | `vendor/ecc/skills/kotlin-patterns` | ~4.7k |
| SwiftUI (iOS/macOS): @Observable state, navigation, composition | `swiftui-patterns` | `vendor/ecc/skills/swiftui-patterns` | ~1.8k |
| Flutter / Dart: state (BLoC, Riverpod), async, widget architecture | `dart-flutter-patterns` | `vendor/ecc/skills/dart-flutter-patterns` | ~4.0k |
| Bash/shell scripts: strict mode, quoting, input validation, traps, portability | `bash-scripting` | `vendor/mindrally/bash-scripting` | ~0.6k |

Tie-breakers: React Native → `react-native-skills` (frontend). Go → `golang-patterns` (architecture). C/C++ → embedded (`embedded-c-review`, `cpp-testing`). Language-specific testing or security (django-tdd, rust-security, kotlin-testing...): `find-skill`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`.
