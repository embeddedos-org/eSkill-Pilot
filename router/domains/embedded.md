# Domain: embedded (C firmware, builds, RTOS, boot, simulation, debug)

Org repos: `router/org-repos.md`. One skill per step: a review or org-workflow step → the org card (`embedded-c-review`, `secure-boot-review`, `ebuild`, `eosim`); running a specific tool (clang-tidy, fuzzer, west, linker) → that tool's skill.

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Review C11/C99 firmware or a C library diff (UB, bounds, ISR, error paths) | `embedded-c-review` | `skills/embedded-c-review` | ~0.8k |
| Bootloader, signed image, update, rollback, keys, recovery (eBoot, eFirmware, eSec, eIPC) | `secure-boot-review` | `skills/secure-boot-review` | ~0.8k |
| Build or test through ebuild / `build.yaml`, or a failing `ebuild build` | `ebuild` | `skills/ebuild` | ~0.6k |
| Run firmware or an EoS build in simulation (EoSim, QEMU/Renode, MCP) | `eosim` | `skills/eosim` | ~0.6k |
| CMakeLists, presets, toolchain files, configure errors | `cmake` | `vendor/lowlevel/skills/build-systems/cmake` | ~1.7k |
| Cross compiler, sysroot, target triples, `arm-none-eabi` flags | `cross-gcc` | `vendor/lowlevel/skills/compilers/cross-gcc` | ~1.3k |
| clang-tidy, cppcheck, scan-build, compile_commands.json | `static-analysis` | `vendor/lowlevel/skills/build-systems/static-analysis` | ~1.5k |
| ASan/UBSan/TSan on host tests | `sanitizers` | `vendor/lowlevel/skills/runtimes/sanitizers` | ~2.2k |
| Harden C without a rewrite (FORTIFY, bounds annotations, init) | `memory-safe-c-cpp` | `vendor/lowlevel/skills/security/memory-safe-c-cpp` | ~2.6k |
| Fuzz a parser, image format or protocol | `fuzzing` | `vendor/lowlevel/skills/runtimes/fuzzing` | ~2.3k |
| Zephyr: west, Kconfig, devicetree, native_sim | `zephyr` | `vendor/lowlevel/skills/embedded/zephyr` | ~1.4k |
| FreeRTOS tasks, queues, priorities, stack sizing | `freertos` | `vendor/lowlevel/skills/embedded/freertos` | ~2.3k |
| Linker script, memory regions, section overflow, map file | `linker-scripts` | `vendor/lowlevel/skills/embedded/linker-scripts` | ~2.4k |
| Interrupts, vector table, faults, NVIC priorities | `interrupts-and-exceptions-baremetal` | `vendor/lowlevel/skills/baremetal/interrupts-and-exceptions-baremetal` | ~1.0k |
| Bootloader jump, VTOR relocation, DFU, dual-bank mechanics | `bootloaders-embedded` | `vendor/lowlevel/skills/baremetal/bootloaders-embedded` | ~1.1k |
| Plain QEMU bare-metal run or GDB stub, without EoSim | `qemu-embedded-simulation` | `vendor/lowlevel/skills/qemu/qemu-embedded-simulation` | ~1.0k |
| Flash or debug real hardware over JTAG/SWD (outward: ask first) | `openocd-jtag` | `vendor/lowlevel/skills/embedded/openocd-jtag` | ~1.8k |
| GDB session: breakpoints, core files, remote target | `gdb` | `vendor/lowlevel/skills/debuggers/gdb` | ~1.6k |
| C/C++ host unit tests: GoogleTest/CTest, flaky tests, coverage | `cpp-testing` | `vendor/ecc/skills/cpp-testing` | ~2.3k |
| Reset to main: startup code, vector table, .data/.bss init, stack setup | `baremetal-startup` | `vendor/lowlevel/skills/baremetal/baremetal-startup` | ~1.2k |
| MCU sleep/stop modes, clock gating, wake sources, current draw | `low-power-embedded` | `vendor/lowlevel/skills/baremetal/low-power-embedded` | ~1.0k |
| CPU hot spots on a host build: perf record/report, counters | `linux-perf` | `vendor/lowlevel/skills/profilers/linux-perf` | ~1.5k |
| Leaks, use-after-free, callgrind on a host build without recompiling | `valgrind` | `vendor/lowlevel/skills/profilers/valgrind` | ~1.3k |
| MISRA C:2012 pass with cppcheck's addon, deviation record (no compliance claim) | `misra-check` | `skills/misra-check` | ~0.4k |
| Quantize a model for on-device use (GGUF/llama.cpp, ONNX Runtime) and measure the loss | `model-quantization` | `skills/model-quantization` | ~0.5k |

Org repos: `eos-architecture` (domain `architecture`) comes first; it overrides upstream advice such as register-level drivers. Tie-breakers: review → `embedded-c-review`; running clang-tidy/cppcheck → `static-analysis`; sanitizer runs → `sanitizers`. Simulation: `eosim` for org targets, `qemu-embedded-simulation` otherwise. Flashing, erasing, OTP or debug-lock writes on hardware: always ask first. Boards, RTL, FPGA: `router/domains/hardware.md`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"` (the other 132 `lowlevel` skills: kernel, profilers, Rust, ELF, DMA, SPI/I2C...).
