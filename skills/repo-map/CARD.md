# repo-map (built in)

Covers: repo-indexer, code-search, code-analyzer, dependency-analyzer, diff-analyzer, firmware-code-analyzer.

- **Use for:** orienting in a repo or a change before reading files. Read the map, then open only the files it points to.
- **Repo:** `node "$SKILL_DIR/repomap.mjs" [DIR]` → directories by code size with languages.
  `--symbols [--path SUB]` → top-level functions/types per file (C/C++, Python, JS/TS, Go, Rust; regex, no index server).
  `--deps` → most-included local headers / imported local modules (what the core API is).
  `--budget N` caps output (default 6000 chars). Respects `.gitignore`.
- **Diff:** `node "$SKILL_DIR/diffmap.mjs" [RANGE] [--staged] [--lines N] [--path SUB] [-C DIR]` → +/- per file and the functions each hunk touches; `--lines N` adds up to N changed lines per file.
- **Then:** `rg -n 'symbol' path` for exact sites; `ast-grep` for syntax-aware matches. Read a file only after the map says it matters.
- **Measured:** embeddedos-org/eos (813 files) overview ~1.5k chars; this repo's working diff 28.5k chars → diffmap 1.6k.
- **Needs:** node, git, ripgrep.
