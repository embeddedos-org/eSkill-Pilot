# Domain: hardware (PCB boards, RTL, FPGA)

Org repos: ePhysicalAI-PCB-Hardware-Designs and eos-health (KiCad), eFPGA and epu (RTL/FPGA research). Fabrication orders, board saves in another KiCad version, and bitstream programming: ask first.

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| KiCad ERC/DRC, Gerbers, drill, BOM, netlist with installed KiCad 9 | `use-kicad-cli` | `vendor/use-kicad-cli/hardware/skills/use-kicad-cli` | ~1.4k |
| Review a board or schematic before ordering (read-only by default) | `cad-pcb` | `vendor/cad-pcb/skills/pcb` | ~3.2k |
| SystemVerilog RTL: module structure, synchronous design, testbenches, timing | `systemverilog` | `vendor/mindrally/systemverilog` | ~0.7k |
| FPGA flow: Vivado, constraints, timing closure, AXI interfaces, resources | `fpga` | `vendor/mindrally/fpga` | ~0.7k |

Tie-breakers: KiCad checks/exports → `use-kicad-cli`; a design review before ordering → `cad-pcb` (read-only unless the user agrees). RTL code → `systemverilog`; tool flow, constraints, timing → `fpga`. Firmware for the board: `router/domains/embedded.md`. Reading RTL only, or cocotb/UVM verification: `find-skill`.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`.
