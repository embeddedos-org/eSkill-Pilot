# lowlevel (systems and embedded suite)

Upstream: [mohitmishra786/low-level-dev-skills](https://github.com/mohitmishra786/low-level-dev-skills) @ `92ded2d` · MIT
Folder: `vendor/lowlevel/skills` (suite, grouped by category: `build-systems/`, `embedded/`, `baremetal/`, `qemu/`, `runtimes/`, `debuggers/`, `security/`, `kernel/`, ...)

- **What:** 150 short, command-first skills for C/C++ and systems work: CMake and cross toolchains, static analysis, sanitizers, fuzzing, hardening, Zephyr, FreeRTOS, linker scripts, interrupts, bootloaders, QEMU bare-metal, OpenOCD/JTAG, GDB, plus kernel, profilers, Rust, Zig and GPU.
- **Use for:** The tool or subsystem step inside an org C task (eos, eBoot, eAI, eLLM, eNI, eFirmware, eos-health).
- **Not for:** Org-specific conventions: `embedded-c-review`, `secure-boot-review`, `ebuild`, `eosim` come first; these give the tool detail.
- **Routed:** `cmake`, `cross-gcc`, `static-analysis`, `sanitizers`, `memory-safe-c-cpp`, `fuzzing`, `zephyr`, `freertos`, `linker-scripts`, `interrupts-and-exceptions-baremetal`, `bootloaders-embedded`, `qemu-embedded-simulation`, `openocd-jtag`, `gdb`, `linux-perf`, `valgrind`, `baremetal-startup`, `low-power-embedded` (rows in `router/domains/embedded.md`). The other 132 via `find-skill`.
- **Needs:** the toolchain each skill names (gcc/clang, cmake, west, qemu, openocd, gdb). Installing any of them: ask first.
- **Note:** STM32-flavoured examples; translate board names, memory maps and vector tables to the target port before applying.
