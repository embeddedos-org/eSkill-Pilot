# honest-status (built in)

- **What:** Keep every claim in READMEs, docs, release notes, repo descriptions, PR bodies and the portal aligned with evidence. The org already writes this way (Status tables, "Experimental", "not a medical device", "a port in the tree is not a supported board"); this card keeps new text consistent.
- **Use for:** Writing or reviewing a README Status section, a changelog or release note, a repo description, a PR summary, a book chapter or portal page.
- **Not for:** Marketing copy that has no technical claims.

## Rules

1. **Every capability claim has a source:** a test, a command a reader can run, or a file path. No source → say "planned" or "not verified".
2. **One maturity word per part, in a table:** the org's READMEs already use Working (EoSim), Implemented (ebuild), Experimental (eos, eBoot), Planned (eSec) and Design record (eNet). Define the word by its evidence (CI test, unit test only, limited cases, no code, docs only) rather than by intent.
3. **Separate simulation from hardware:** "passes in EoSim/QEMU" is not "works on the board"; "has a board port" is not "supported board".
4. **Numbers are measured or labelled:** counts (platforms, tests, ports) come from a command or a file listing, with the date; estimates say "estimate".
5. **Safety and regulation:** health, BCI, aerospace and security work is research unless certified; keep "not a medical device", "not certified", "not production-ready" wording, and never imply compliance (MISRA, IEC 62304, DO-178C, CRA) that was not assessed.
6. **Versions agree:** README, `pyproject.toml`/`CMakeLists.txt`, CHANGELOG and tags name the same version, or the text says which is which ("package 3.1.0; latest tag v3.0.2").
7. **Remove stale claims** when a feature regresses or a test is skipped; say what is skipped and why.

## Review output

Per claim: quote → evidence found (path/command) or "none" → keep / reword (give the wording) / remove.
