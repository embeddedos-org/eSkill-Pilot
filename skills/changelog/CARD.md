# changelog (built in)

- **What:** Write a changelog entry or release notes from Conventional Commits (the org's commit rule), with [git-cliff](https://github.com/orhun/git-cliff) or plain `git log`.
- **Use for:** CHANGELOG.md updates, GitHub release notes, a "what changed since vX" summary for any org repo.
- **Not for:** Publishing the release or pushing tags (outward: ask first).
- **Needs:** git; optionally `git-cliff` (ask before installing).

## With git-cliff

```bash
git cliff --init                         # writes cliff.toml (once, if the repo has none)
git cliff --unreleased --tag 1.2.0       # preview the next section
git cliff --unreleased --tag 1.2.0 --prepend CHANGELOG.md   # add it to the top of the file
git cliff --latest                       # notes for the latest tag only
git cliff -o CHANGELOG.md                # regenerate the whole file (only if the repo does that)
```

## Without a tool

```bash
prev=$(git describe --tags --abbrev=0)
git log --no-merges --pretty=format:'%h %s' "$prev"..HEAD
```

Group by type: `feat` → Added, `fix` → Fixed, `perf`/`refactor` with user impact → Changed, `!`/`BREAKING CHANGE` → a **Breaking** subsection first, security fixes → Security. Drop `chore`/`ci`/`test`/`docs` unless users notice them.

## Rules

1. Match the file's existing format (Keep a Changelog sections, dates, link style); never rewrite past entries.
2. Write for users: what changed for them, not the commit text; link issues/PRs (`#123`).
3. Version numbers agree with tags, `pyproject.toml`/`CMakeLists.txt` and README (`honest-status`); unreleased work stays under "Unreleased".
4. Do not describe a feature as available if it is behind a flag, simulated only, or partial: say so.
