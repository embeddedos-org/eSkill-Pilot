# ebuild (built in)

- **What:** How to drive and debug [ebuild](https://github.com/embeddedos-org/ebuild), the org's Python build tool: one `build.yaml` → dependency and toolchain graph → Ninja, or CMake/Make/Meson/Cargo/Kbuild backends; firmware and system-image workflows. PyPI name `embeddedos-ebuild` (unrelated to Gentoo's ebuild).
- **Use for:** Building or testing an org repo through ebuild; a failing `ebuild build`/`ebuild test`; writing or fixing `build.yaml`.
- **Not for:** Plain CMake projects built without ebuild (`cmake`); cross toolchain flags (`cross-gcc`).
- **Needs:** Python 3.8+; `pip install -e .` or `./install.sh` in the ebuild repo; `ninja` (falls back to `python -m ninja`).

## Commands

```bash
ebuild doctor           # host environment first
ebuild info             # what was parsed from build.yaml
ebuild build [-j N]     # -j = packages in parallel, dependency order kept
ebuild test             # runs the project's tests
ebuild clean
ebuild <command> --help # full list: configure, install, add, firmware, flash, sim, system, ...
```

## Read results correctly

- `ebuild test` treats **zero tests run as a failure** (ctest exits 0 with "No tests were found!!!"); do not "fix" that by removing the check.
- It reports only counts the runner printed; no counts means none were recognised, not "all passed".
- Maturity differs (README Status table): `build.yaml`/graph/Ninja and backend dispatch are tested; `ebuild firmware` (Zephyr/FreeRTOS/NuttX) is tested with a stubbed `subprocess.run`, not end to end; `ebuild system` is unit-tested only; `ebuild sim` runs Cortex-M on QEMU `lm3s6965evb`, **not EoSim**; `ebuild quantize` writes nothing and exits 2. State this when a task depends on those paths.

## Failing build: order of work

1. `ebuild doctor`, then `ebuild info` (is the parsed graph what you expect?).
2. Run the failing step once with output to a file; trim it with `log-trim` (`--level error`).
3. Backend errors: `cmake` skill (configure/target issues), `cross-gcc` (toolchain/sysroot), `linker-scripts` (memory regions, section overflow).
4. ebuild's own repo: `pip install -e ".[dev]" && pytest`; CI also runs `ruff check .`, `yamllint .`, `mypy`. Tests marked `qemu` skip without QEMU.
