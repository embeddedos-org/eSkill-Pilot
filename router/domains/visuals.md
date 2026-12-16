# Domain: visual explainers

| Task looks like | Skill | SKILL_DIR (under NEXUS_HOME) | Body |
|---|---|---|---|
| Machine/mechanism as interactive 3D: take apart, cutaway, exploded view, simulator, video tour | `teardown` | `vendor/teardown` | ~2.9k |
| Isometric SVG figure or product illustration of a technical object for docs, blog, landing page | `anatomy` | `vendor/anatomy` | ~8.4k |
| Factory or production line with throughput, takt, buffers, bottleneck | `factory` | `vendor/factory` | ~3.5k |
| Biology: human/animal anatomy, neurons, receptors, drugs, cells, molecules | `anima` | `vendor/anima` | ~8.0k |
| Process or place as a clickable hand-drawn statechart sheet with events | `tinycharts` | `vendor/tinycharts/tinycharts` | ~2.4k |
| Software, system, data or C4-style diagram; charts; Mermaid/DOT/PlantUML/D2/SQL/CSV; export PNG/SVG/GIF/MP4 | `seecode` | `vendor/seecode/skills/seecode` | ~1.0k |
| Generative/algorithmic art with p5.js, seeded randomness | `algorithmic-art` | `vendor/anthropic/skills/algorithmic-art` | ~4.9k |
| Poster or static art piece as PNG/PDF | `canvas-design` | `vendor/anthropic/skills/canvas-design` | ~3.0k |

Tie-breakers: "anatomy" of a body/organ/cell/drug → `anima`; of a machine → `anatomy`. Production-flow numbers → `factory`. 3D, take-apart or video → `teardown`; static figure → `anatomy`. Chart or software diagram → `seecode` (cheapest); playable states → `tinycharts`. Unclear (e.g. "draw a factory") → ask one question.

No row fits: `node $NEXUS_HOME/scripts/find-skill.mjs "<task words>"`, load the top hit only if its description clearly fits.
