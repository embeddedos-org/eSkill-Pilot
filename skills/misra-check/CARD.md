# misra-check (built in)

- **What:** Check C code against MISRA C:2012 with cppcheck's open-source MISRA addon, and record deviations. MISRA rule texts are licensed: neither cppcheck nor this repo ships them.
- **Use for:** A MISRA-style pass on eos, eBoot, eFirmware or other C11 code; preparing a deviation record.
- **Not for:** Claiming compliance. An open-source checker covers a subset of rules; compliance needs the full standard, a qualified tool or review, and a documented deviation process (`honest-status`).
- **Needs:** `cppcheck` with its `addons/misra.py` (ask before installing); optionally the user's own licensed MISRA rule-text file for readable messages.

## Run (cppcheck's documented addon usage)

```bash
cppcheck --dump src/module.c                                   # writes src/module.c.dump
python3 <cppcheck>/addons/misra.py src/module.c.dump           # findings by rule number
python3 <cppcheck>/addons/misra.py --rule-texts=<your-misra-rules.txt> src/module.c.dump
```

For a whole project, generate `compile_commands.json` (see `static-analysis`) so includes and defines match the real build for the target board; a dump without the target's defines checks the wrong code.

## Triage each finding

| Field | Content |
|---|---|
| Rule | number (no rule text unless the user owns it) |
| Location | `file:line` |
| Real issue? | yes → fix; no → deviation |
| Deviation | rationale, scope (one site / file / project), risk, reviewer |

Prioritise rules that map to real defects (undefined behaviour, uninitialised data, unchecked returns, implicit narrowing) over stylistic ones; fix those with tests, deviate the rest explicitly. Combine with `embedded-c-review` for defects MISRA does not cover.
