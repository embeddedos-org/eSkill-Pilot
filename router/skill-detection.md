# Domain detection signals

Step 1 of the router picks a domain; the domain file's tie-breakers pick the skill. Strong signals pick a domain on their own; anti-signals point elsewhere.

| Domain | Strong signals | Anti-signals |
|---|---|---|
| ui-design | looks generic, polish, redesign, art direction, palette, font pairing, "like <brand>", UX review, Figma | writing component code only |
| frontend | component, React, Next.js, shadcn, HeroUI, daisyUI, Tailwind, React Native, tokens, re-render, bundle | visual direction undecided |
| animation | animate, transition, motion, spring, gesture, drag, scroll animation, GSAP | static design |
| brand-graphics | brand voice, logo, icon set, banner, cover image, slide/pitch deck (HTML), theme | .pptx file (documents) |
| visuals | diagram, chart, flowchart, architecture diagram, 3D, isometric, take apart, factory, biology, generative art | UI screens |
| engineering | plan, spec, tickets, TDD, bug, test failure, parallel agents, MCP server, skill, CLI, notebook | system design (architecture); issue/PR work (delivery) |
| delivery | GitHub issue, triage, acceptance criteria, worktree, implement issue, PR description, open PR, code review, PR comments, failing checks, PR queue | planning before an issue exists (engineering) |
| architecture | system design, scale, API design, database, schema, migration, cache, queue, Docker, Kubernetes, ADR | a single bug (engineering) |
| embedded | C11/C99 firmware, RTOS, Zephyr, FreeRTOS, CMake, cross compile, linker script, bootloader, signed image, rollback, QEMU, Renode, EoSim, ebuild, JTAG, GDB | C++ app code (engineering), board marketing (business) |
| hardware | KiCad, schematic, PCB, Gerber, BOM, DRC/ERC, SystemVerilog, Verilog, RTL, FPGA, Vivado, timing closure | firmware for the board (embedded) |
| languages | idiomatic Python/TypeScript/Rust, Django, NestJS, Kotlin, Android, SwiftUI, iOS, Flutter, Dart, type hints, tsconfig | a framework row elsewhere (FastAPI, React, Go) |
| quality | accessibility, WCAG, Lighthouse, E2E, Playwright, browser test, security review, threat model | writing features |
| documents | PDF, Word, docx, Excel, xlsx, PowerPoint, pptx, extract, OCR, memo, newsletter | HTML slides (brand-graphics) |
| business | cold email, prospect, market research, competitors, campaign, SEO, investor, pitch content, fundraising, pitch story, why now, investor update, board deck content | sending or posting |
| tokens | huge log, new repo, what changed, context limit, handoff, token usage, cheaper model | short task in a known file |
