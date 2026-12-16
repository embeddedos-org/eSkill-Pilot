# license-compliance (built in)

- **What:** Inventory the licenses of a repo's dependencies and files, flag combinations that conflict with the repo's own license, and gate them in CI.
- **Use for:** Before a release, adding a dependency, vendoring code, or publishing an SBOM (org: `reusable-sbom.yml`, see `org-ci`).
- **Not for:** Legal advice. The output is a list of findings for a maintainer or lawyer to decide.
- **Needs:** the ecosystem tool below (ask before installing).

## Inventory (one per ecosystem)

| Ecosystem | Command |
|---|---|
| npm | `npx license-checker --summary` · gate: `--onlyAllow "MIT;Apache-2.0;BSD-3-Clause;ISC"` or `--failOn "GPL-3.0;AGPL-3.0"` |
| Python | `pip-licenses --format=markdown` · gate: `--allow-only="MIT License;BSD License"` or `--fail-on="..."` |
| Go | `go-licenses report ./...` · gate: `go-licenses check ./... --disallowed_types=forbidden,restricted` |
| Files in the repo | `reuse lint` (REUSE/SPDX headers and `LICENSES/`) |
| Any (from a build) | the org's CycloneDX/SPDX SBOM (`reusable-sbom.yml`) lists components and licenses |

C/C++ vendored code: read each `LICENSE`/`COPYING` and file headers under `third_party/`, `vendor/`, `lib/`.

## Flag

1. **Copyleft into a permissive repo:** GPL/LGPL/AGPL code linked or copied into an MIT project (org default MIT); AGPL also triggers on network use.
2. **Non-commercial or source-available** licenses (e.g. PolyForm Noncommercial, BSL, SSPL) in something that may be sold or offered as a service.
3. **No license:** all rights reserved; do not redistribute (this repo treats `vercel-labs/agent-skills` this way).
4. **Missing notices:** Apache-2.0 NOTICE files, attribution requirements, model licenses for weights.
5. **Unknown / NOASSERTION:** read the actual license file before deciding.

## Report

Table: component · version · license (SPDX) · how used (linked, copied, tool only) · finding · suggested action. Record decisions in the repo (e.g. `THIRD_PARTY.md`).
