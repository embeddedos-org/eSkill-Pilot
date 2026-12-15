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
    --only) ONLY="$2"; shift 2 ;;
    --skills-dir) SKILLS_DIR="$2"; shift 2 ;;
    --no-router) ROUTER=0; shift ;;
    --dry-run) DRY=1; shift ;;
    -h|--help) sed -n '2,7p' "$0"; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

command -v git >/dev/null || { echo "git is required" >&2; exit 1; }
command -v node >/dev/null || { echo "node is required" >&2; exit 1; }

run() { if [ "$DRY" = 1 ]; then echo "+ $*"; else "$@"; fi; }

# name<TAB>repo<TAB>commit<TAB>sparse-paths<TAB>provided-names (space separated, may be empty)
node -e '
  const s = require(process.argv[1]);
  for (const k of s.skills) console.log([k.name, k.repo, k.commit, (k.sparse || []).join(" "), (k.provides || []).map((p) => p.name || p).join(" ")].join("\t"));
' "$NEXUS_HOME/sources.json" | while IFS=$'\t' read -r name repo commit sparse provides; do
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
    # '|' delimiter: NEXUS_HOME is an absolute path and contains '/'
    sed "s|@NEXUS_HOME@|$NEXUS_HOME|g" "$NEXUS_HOME/skill/SKILL.md" > "$target/SKILL.md"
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
