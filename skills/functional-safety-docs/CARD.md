# functional-safety-docs (built in)

- **What:** Structure safety-relevant engineering documentation (hazard analysis, FMEA, safety requirements, traceability, verification evidence) for research-stage work such as eos-health, eNI (BCI) and eos-aero.
- **Use for:** Drafting a hazard log or FMEA, a requirements-to-test traceability matrix, or a safety-case outline; keeping safety claims honest.
- **Not for:** Certification or compliance statements. Output is a draft for a qualified safety engineer; it never says a product meets a standard.
- **Needs:** the design facts from the user's repo; nothing installed.

## Which standard a reader will expect (name it, do not claim it)

| Domain | Standard |
|---|---|
| General E/E/programmable systems | IEC 61508 |
| Road vehicles | ISO 26262 |
| Medical device software lifecycle / risk management | IEC 62304 / ISO 14971 |
| Airborne software / hardware | DO-178C / DO-254 |

The org's repos already say "research", "concept" or "not a medical device": keep that wording (`honest-status`).

## Templates

**Hazard log:** ID · hazard · cause · effect · severity · likelihood · risk before · mitigation (a requirement ID) · risk after · verification (test ID) · status.

**FMEA (per component or function):** item · failure mode · effect · severity · cause · occurrence · current detection · detection rating · action · owner.

**Traceability matrix:** hazard → safety requirement (`SR-01`) → design element (file/module) → verification (test, analysis, review) → result with date and commit. Every SR has at least one verification; every hazard has at least one SR.

**Safety-case outline:** claim → argument → evidence (link to test runs, reviews, analyses) → assumptions and open items.

## Rules

1. Every mitigation is a requirement with an ID, and every requirement has a verification that was actually run (or is marked "not verified").
2. Simulation evidence (EoSim/QEMU) is labelled as simulation.
3. Open hazards and assumptions are listed, never dropped.
4. Use the org's issue → PR flow (`issue-to-pr`) so each SR change is traceable to a commit.
