# cad-pcb (text-to-cad `pcb`)

Upstream: [earthtojake/text-to-cad](https://github.com/earthtojake/text-to-cad) `skills/pcb` @ `5ee29e3` · MIT
Folder: `vendor/cad-pcb/skills/pcb`

- **What:** Reads, reviews and edits KiCad boards and schematics (parts, nets, placement, routing, ERC/DRC, pre-order review for JLCPCB/PCBWay, BOM, netlist, STEP) through the `cad` CLI.
- **Use for:** A design review of a board before ordering; understanding a schematic. Reading needs no KiCad.
- **Not for:** Saving changes to org boards unless the user agrees: DRC/ERC and edits use a **nightly KiCad (10.99)** that `cad` downloads (~340 MB), and a file it saves cannot be opened by stable KiCad. Plain checks and exports: `use-kicad-cli`.
- **Needs:** `uv tool install cad` (written for `cad==0.11.30`): ask first.
