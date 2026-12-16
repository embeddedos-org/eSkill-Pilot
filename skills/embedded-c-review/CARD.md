# embedded-c-review (built in)

- **What:** Review checklist for C11/C99 firmware and C libraries in embeddedos-org (eos, eBoot, eFirmware, eAI, eLLM, eNI, eBrowser, eos-health). Finds defects with a concrete failure path; style is the formatter's job.
- **Use for:** Reviewing a diff or a file in C; hardening a module; deciding which tool to run next.
- **Not for:** Boot, signature and update code: also use `secure-boot-review`. C++: `cpp-coding-standards` (find-skill).
- **Needs:** the repo's own build (see "Run" below); optional `cppcheck`, `clang-tidy`, sanitizers.

## Checklist (apply to every changed function)

1. **Bounds and lengths:** every index, `memcpy`/`memmove` size and loop bound derives from a checked length; length math cannot wrap (`a + b > cap` written as `b > cap - a`).
2. **Integer conversions:** signed↔unsigned compares, narrowing to `uint8_t`/`uint16_t`, `size_t` vs `int` returns, shifts ≥ width, signed overflow (undefined), division by a value that can be 0.
3. **Undefined behavior:** uninitialized reads, strict-aliasing casts (use `memcpy`), unaligned access through casted pointers, `NULL` deref on an error path, use after free/scope, modifying a string literal.
4. **Error paths:** every return code checked; cleanup on each early return releases what was acquired, once; no partial state left behind after a failure.
5. **Ownership and lifetime:** who frees each buffer; no pointer to a stack buffer escapes; DMA buffers stay valid and cache-maintained until the transfer completes.
6. **Concurrency and ISRs:** no blocking, allocation or logging floods in ISR context; shared state is `volatile` only for MMIO and atomic/locked for data; lock order consistent; critical sections short.
7. **Stack and memory budgets:** no large locals or recursion on small stacks; no `malloc` after init where the repo forbids it; flash/RAM growth noted in the PR.
8. **Configuration:** the code path is actually compiled for the target (CMake option, `#if` guard, board selection); a feature flag off does not leave a dangling call.
9. **Tests:** a host unit test (or fuzz harness) covers the new branch and the failure path.

MISRA C: the rule text is licensed; name the category above, not a rule number, unless the repo ships a deviation record.

## Run (from each repo's README)

| Repo | Host tests |
|---|---|
| eos | `cmake -B build/host -DEOS_BUILD_TESTS=ON -DEOS_PRODUCT=vbox_test && cmake --build build/host --parallel && ctest --test-dir build/host --output-on-failure` |
| eBoot | `cmake -S . -B build -DCMAKE_BUILD_TYPE=Release -DEBLDR_BUILD_TESTS=ON && cmake --build build --parallel && ctest --test-dir build --output-on-failure` (on arm64 hosts 5 stm32f4 tests do not compile: `cmake --build build -- -k`) |
| any | `python3 run_all_tests.py` where present (pytest suites) |

Deeper tools, one skill each: `static-analysis` (clang-tidy, cppcheck, compile_commands.json), `sanitizers` (ASan/UBSan on host tests), `fuzzing` (parsers, image formats), `memory-safe-c-cpp` (hardening flags). Long build output: `log-trim`.

## Report

`file:line` → defect → failure scenario (inputs/state) → smallest fix. Mark anything you could not build or run as NOT RUN with the reason.
