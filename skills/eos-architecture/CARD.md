# eos-architecture (built in)

- **What:** The architecture rules for embeddedos-org, as a placement table, ADR rules and a checker for a diff.
- **Use for:** The first step of any code or design change in an org repo; "where does this belong?"; "which layer may depend on the kernel or HAL?"; checking a PR against the architecture.
- **Not for:** Architecture of non-org projects (`system-architect`). Changing the architecture: that is an ADR, decided by the maintainers, never by an agent.
- **Needs:** git and node.

## Authority

1. ADRs: org-wide in `embeddedos-org/.github` `decisions/` (201-210), eos `docs/adr/` (012-019), eBoot `docs/adr/` (020-022).
2. Current state: the repo's own `docs/architecture.md` or `docs/architecture/`.
3. These rules override every other skill. If an upstream skill disagrees, follow the rule and say so.

On 2026-12-24 every ADR was **Proposed**, and 201-210 were on the unmerged branch `docs/ecosystem-v10-2-1`. So: follow the rules for new work, but never write "complies with ADR-NNN" while it is Proposed. Read the ADR's current status before you rely on it.

## Before writing

`issue-to-pr` comes first: the task has an issue and `taskgate.mjs` printed PASS.

1. Name the owner repo from the table. Wrong repo → stop and tell the user.
2. Read the ADR for each rule the change touches.
3. The change needs a new dependency, a new repo, a changed frozen format or an exception to a rule → stop and ask. It needs an ADR first.

| The change is about | It belongs in | Not in |
|---|---|---|
| Kernel, HAL, drivers, BSP | `eos` (`kernel/`, `hal/`, `drivers/`) | a new HAL or driver repo |
| Networking code, MQTT client | `eos/net` | `eNet` (design only) |
| Crypto, keystore, identity code | `eos/services/{crypto,security}` | `eSec` (design only); a local user store |
| Boot authentication, slots, recovery | `eBoot` | `eAI`, `eFirmware` |
| Image tools, packaging, update agent | `eFirmware` | a second boot authority |
| Host messaging and framing | `eIPC` | product repos |
| Model admission, tensor runtime | `eAI` | text generation (`eLLM`), agents (`eFlow`), BCI (`eNI`) |
| Building, adapters, build graph | `ebuild` | `EoStudio` (editor only) |
| Choosing component versions | `embeddedos-stack` | `ebuild` |
| Simulation, hardware-in-the-loop | `EoSim` | |
| Boards, ECAD, BOM, V0-V4 validation | `ePhysicalAI-PCB-Hardware-Designs` | board facts written by hand elsewhere |
| Host data, events, history | `eDB` | a second database or identity store |
| Workflows, tool orchestration | `eFlow` | direct actuator or build control |
| Agent UI / chat connectors | `eVera` / `eSyncBridge-Agents` | direct device access |
| Browser, office apps, app catalog | `eBrowser`, `eOffice`, `eApps` | new copies of other repos; own identity or storage |
| Health / aerospace domain work | `eos-health` / `eos-aero` | claims of clinical or flight approval |
| Websites, docs, books | `www.embeddedos.org`, `embeddedos-org`, `embeddedos-org.github.io`, `eBooks` | hand-written status or compatibility claims |
| Org policy, shared CI, ADR register | `.github` | product code |
| Processor / FPGA fabric research | `epu` / `eFPGA` | |

Rules with their ADR and status: `rules.json` (12 rules, one line each).

**Layers inside `eos`: what may depend on what** (from its CMake link graph; top may use lower, never the reverse):

```
application → services/* → kernel, drivers, net, power → hal → platform backend
```

`kernel`, `drivers`, `net` and `power` do not include each other. Shared types go in `include/eos/`. Runtime layers L1-L10 (silicon to applications) are the org-wide view: `.github` `docs/ecosystem/architecture.md` section 1.2.

## Before the PR

```bash
node $NEXUS_HOME/skills/eos-architecture/archcheck.mjs -C <repo>           # compares with the remote default branch
```

`WARN` = the ADR is Proposed; `FAIL` = it is Accepted, or `--strict` was passed. Fix each finding, or list it in the PR under "Risk and rollout" with the reason. Never silence a rule. Repo guards also apply: eos `scripts/check_third_party.py`, ebuild `scripts/check_vendor_drift.py`.

To run it in a product repo's `ci.yml` (maintainer's decision; needs `fetch-depth: 0` on the repo checkout):

```yaml
- uses: actions/checkout@<sha>
  with: { repository: embeddedos-org/eSkill-Pilot, ref: <full sha>, path: .nexus }
- run: node .nexus/skills/eos-architecture/archcheck.mjs --base "origin/${{ github.base_ref }}"
```

The script sees file paths and added lines only. Check these yourself:

- **Control path:** sensor → controller → limits → actuator. No LLM, MCP tool, workflow, MQTT message or cloud call reaches an actuator without the controller's own check (ADR-207).
- **No stub success:** an unbuilt backend returns an error (ADR-207).
- **One authority per fact:** no second pin, schema, board fact or identity store (ADR-203, 206, 207).
- **Host tools stay on the host:** nothing on a device needs ebuild, EoStudio or EoSim (ADR-201).
- **Evidence:** a simulator pass is not a hardware pass (ADR-208).

## Recording a decision

Take the number from the register in `.github` `decisions/README.md`, not from the highest number in the local folder. Draft it as Proposed; the maintainers accept it.
