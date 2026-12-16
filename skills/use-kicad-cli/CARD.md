# use-kicad-cli

Upstream: [FradSer/dotclaude](https://github.com/FradSer/dotclaude) `hardware/skills/use-kicad-cli` @ `bd1eb89` · MIT
Folder: `vendor/use-kicad-cli/hardware/skills/use-kicad-cli`

- **What:** Drives `kicad-cli` (KiCad 9): ERC and DRC (also in CI), Gerber/drill/pick-and-place exports, BOM and netlist, PDF/SVG/STEP exports.
- **Use for:** Checking or exporting the org's boards (ePhysicalAI-PCB-Hardware-Designs: 335 KiCad files, 826 Gerber-related files, 153 BOM files; eos-health) with the KiCad the user already has.
- **Not for:** Editing a board layout (that is KiCad's GUI, or `cad-pcb` with its caveats).
- **Needs:** KiCad 9 installed (`kicad-cli version`).
- **Note:** Write exports to a new folder; regenerating committed fab outputs is a change the PR must call out.
