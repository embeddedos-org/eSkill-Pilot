# eosim (built in)

- **What:** How to test firmware and EoS builds in simulation with [EoSim](https://github.com/embeddedos-org/EoSim) (beta, package 3.1.0, latest tag v3.0.2): 161 platform definitions, QEMU and Renode launchers, a CLI, and an MCP server for agents.
- **Use for:** Running a firmware image on a simulated board, smoke-testing an EoS build, checking a platform definition, testing every org repo in a workspace (`eosim ecosystem`).
- **Not for:** Claims about real hardware. EoSim's README: "Simulation results are simulation results"; nothing is certified. Generic QEMU without EoSim: `qemu-embedded-simulation`.
- **Needs:** `pip install git+https://github.com/embeddedos-org/EoSim.git` (asks first: dependency install); QEMU or Renode for real runs (`eosim doctor` reports them). CI: the org action `embeddedos-org/.github/.github/actions/install-eosim`.

## What each engine can prove

| Engine | Platforms | Meaning of a pass |
|---|---|---|
| QEMU | 10 | firmware booted; with `--expect TEXT`, the guest printed TEXT |
| Renode | 4 | same, needs Renode installed |
| Native | 147 | **behavioural model**: decodes a handful of ARM instructions and halts on others; without `--firmware`, `eosim run` refuses to report success |

Prefer QEMU/Renode platforms for firmware claims, and always pass `--expect` so "ran" means "printed the expected line".

## CLI

```bash
eosim doctor                               # engines and registry
eosim search nrf ; eosim info stm32f4      # find a platform
eosim run stm32f4 --firmware build/app.bin --expect "boot ok" --timeout 30 --log-dir out/logs
eosim run x86_64-linux --dry-run           # print the QEMU command only
eosim test stm32f4 --junit                 # platform validation checks
eosim eos build|test                       # build and test an EoS tree
eosim ecosystem --list ; eosim ecosystem --only eBoot
```

Console output can be long: read it with `log-trim`.

## MCP server (agents)

`python -m eosim.mcp` (stdio). Tools: `list_platforms`, `sim_launch`, `sim_build`, `sim_flash`, `console_tail`, `sim_status`, `gpio_poke`, `net_capture`. Launch, build, flash and GPIO tools are **dry-run by default**; pass `dry_run: false` only when the user wants a real run. Register with Claude Code (changes the user's config, ask first): `claude mcp add eosim -- /path/to/venv/bin/python -m eosim.mcp`.
