#!/usr/bin/env bash
# Install SkillPilot Nexus:
#   1. clone each upstream skill at its pinned commit into vendor/<name>
#   2. install ONE router skill into the agent's skills dir
#
# Usage: scripts/install.sh [--only a,b] [--skills-dir DIR] [--no-router] [--dry-run]
set -euo pipefail

NEXUS_HOME="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
SKILLS_DIR="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
ONLY=""
ROUTER=1
DRY=0

while [ $# -gt 0 ]; do
  case "$1" in
    --only|--skills-dir) [ $# -ge 2 ] || { echo "$1 needs a value" >&2; exit 2; }
      if [ "$1" = --only ]; then ONLY="$2"; else SKILLS_DIR="$2"; fi; shift 2 ;;
    --no-router) ROUTER=0; shift ;;
    --dry-run) DRY=1; shift ;;
    -h|--help) sed -n '2,7p' "$0"; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

command -v git >/dev/null || { echo "git is required" >&2; exit 1; }
command -v node >/dev/null || { echo "node is required" >&2; exit 1; }

run() { if [ "$DRY" = 1 ]; then echo "+ $*"; else "$@"; fi; }

# --only: every name must be a source or a skill it provides (a typo must not silently install nothing)
if [ -n "$ONLY" ]; then
  node -e '
    const s = require(process.argv[1]);
    const known = new Set(s.skills.flatMap((k) => [k.name, ...(k.provides || []).map((p) => p.name || p)]));
    const bad = process.argv[2].split(",").filter((n) => n && !known.has(n));
    if (bad.length) { console.error("unknown --only name(s): " + bad.join(", ") + " (see sources.json)"); process.exit(2); }
  ' "$NEXUS_HOME/sources.json" "$ONLY" || exit 2
fi

# name, repo, commit, sparse-paths, provided-names separated by \x1f (unit separator): unlike a tab it is
# not IFS whitespace, so an empty field (no sparse paths) does not shift the fields after it
node -e '
  const s = require(process.argv[1]);
  for (const k of s.skills) console.log([k.name, k.repo, k.commit, (k.sparse || []).join(" "), (k.provides || []).map((p) => p.name || p).join(" ")].join("\x1f"));
' "$NEXUS_HOME/sources.json" | while IFS=$'\x1f' read -r name repo commit sparse provides; do
  if [ -n "$ONLY" ]; then
    want=0
    # a suite is selected by its own name or by any skill it provides
    for n in $name $provides; do [[ ",$ONLY," == *",$n,"* ]] && want=1; done
    [ "$want" = 1 ] || continue
  fi
  dest="$NEXUS_HOME/vendor/$name"
  # anchor sparse patterns at the repo root: in --no-cone mode a bare "skills" matches every
  # folder named skills at any depth (e.g. docs/*/skills translations)
  anchored=""
  for p in $sparse; do anchored="$anchored /${p#/}/"; done
  if [ -d "$dest/.git" ] && [ "$(git -C "$dest" rev-parse HEAD 2>/dev/null)" = "$commit" ]; then
    # shellcheck disable=SC2086
    [ -n "$sparse" ] && run git -C "$dest" sparse-checkout set --no-cone $anchored
    echo "ok      $name @ ${commit:0:7} (already installed)"
    continue
  fi
  echo "fetch   $name @ ${commit:0:7} <- $repo"
  run rm -rf "$dest"
  run mkdir -p "$dest"
  run git -C "$dest" init -q
  run git -C "$dest" remote add origin "$repo"
  if [ -n "$sparse" ]; then
    # only check out the listed paths (e.g. sellbird: skills/ only)
    # shellcheck disable=SC2086
    run git -C "$dest" sparse-checkout set --no-cone $anchored
  fi
  filter=""; [ -n "$sparse" ] && filter="--filter=blob:none"  # download only checked-out files
  # shellcheck disable=SC2086
  run git -C "$dest" fetch -q --depth 1 $filter origin "$commit"
  run git -C "$dest" -c advice.detachedHead=false checkout -q FETCH_HEAD
done

if [ "$ROUTER" = 1 ]; then
  target="$SKILLS_DIR/skillpilot-nexus"
  echo "router  -> $target/SKILL.md"
  run mkdir -p "$target"
  if [ "$DRY" = 1 ]; then
    echo "+ render skill/SKILL.md with NEXUS_HOME=$NEXUS_HOME"
  else
    # plain string replace (sed would treat & or | in the path as special)
    node -e 'const fs = require("fs"); const [src, out, home] = process.argv.slice(1);
      fs.writeFileSync(out, fs.readFileSync(src, "utf8").split("@NEXUS_HOME@").join(home));' \
      "$NEXUS_HOME/skill/SKILL.md" "$target/SKILL.md" "$NEXUS_HOME"
  fi
  direct=$(node -e '
    const s = require(process.argv[1]);
    console.log(s.skills.flatMap((k) => (k.provides || [k.name]).map((p) => p.name || p)).concat("sellbird", "everything-claude-code", "taste-skill").join(" "));
  ' "$NEXUS_HOME/sources.json")
  for n in $direct; do
    if [ -e "$SKILLS_DIR/$n/SKILL.md" ]; then
      echo "warn    $SKILLS_DIR/$n is also installed directly; its description costs tokens every turn. Remove it to get the saving." >&2
    fi
  done
fi

echo "done. Measure: node $NEXUS_HOME/scripts/measure.mjs"
