# log-trim (built in)

Covers: log-compressor, build-output-compressor, hardware-log-compressor, tool-result-filter.

- **Use for:** any build, test, flash or simulator output longer than ~40 lines (gcc/clang/ld, make, CMake, ebuild, pytest, EoSim, QEMU, serial logs).
- **Run:** `<cmd> 2>&1 | node "$SKILL_DIR/logtrim.mjs"` or `node "$SKILL_DIR/logtrim.mjs" build.log`.
  Keeps error/warning lines with context, whole Python tracebacks and the last 5 lines; collapses repeats (numbers normalized) to one line with `[×N]`; strips ANSI codes and progress bars.
- **Options:** `--level error` (drop warnings) · `--context N` · `--tail N` · `--max-lines N` (default 150) · `--grep REGEX` (always keep matches, e.g. a test name or `HardFault`).
- **Rule:** the first error is usually the cause; fix it and re-run before reading later ones. If the trim hides what you need, re-run with `--grep`, not the raw log.
- **Measured:** the original fixtures were never committed (see #1), so the 341 → 15 and 89 → 10 figures cannot be reproduced. The synthetic fixtures in `tests/fixtures` give gcc/make 36 → 6 lines (13% of chars) and pytest 7 → 5 lines (73%).
- **Needs:** node. If RTK is installed it trims command output too; use one or the other per command.
