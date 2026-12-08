#!/usr/bin/env bash
# Copies the series parts into <target root>/partN/. The target root is
# content/series (Series 1) unless you name another one, such as
# content/series2 for Series 2.
#
# Run from the repo root, as a normal user (no admin rights needed).
#
#   All parts at once, from a folder that holds part1/, part2/, ...
#   (a name after the number is fine, such as part1-identity/):
#     bash scripts/sync-series.sh /path/to/work
#     bash scripts/sync-series.sh /path/to/series2-work content/series2
#   One part:
#     bash scripts/sync-series.sh /path/to/work/part2 2
#     bash scripts/sync-series.sh /path/to/series2-work/part1-identity 1 content/series2
#
# Without a target root the script behaves exactly as before and writes to
# content/series/. Never point a Series 2 folder at content/series: that is
# Series 1 and its files would be overwritten.
#
# A part is copied only when its research is complete: brief.md,
# explainer.md, sources.md, method.md and gaps.md must all exist. Parts that
# are not complete are skipped and stay "In progress" on the site.
#
# Copied: brief.md, explainer.md, sources.md, method.md and every .json data
# file. gaps.md stays with the research. Files already in the target
# folder are overwritten; nothing else is deleted. Commit the result with git
# so earlier versions stay in history. Rerunning is safe: it gives the same
# result for the same input.
set -euo pipefail

sync_part() {
  local src="$1" num="$2" dest="$3/part$2"
  for f in brief.md explainer.md sources.md method.md gaps.md; do
    if [ ! -f "$src/$f" ]; then
      echo "Part $num skipped: $src/$f is missing, so it stays In progress." >&2
      return 0
    fi
  done
  mkdir -p "$dest"
  cp "$src/brief.md" "$src/explainer.md" "$src/sources.md" "$src/method.md" "$dest/"
  shopt -s nullglob
  for j in "$src"/*.json; do cp "$j" "$dest/"; done
  shopt -u nullglob
  echo "Part $num copied: $(ls "$dest" | tr '\n' ' ')"
}

is_number() { [[ "$1" =~ ^[0-9]+$ ]]; }

if [ $# -ge 2 ] && [ $# -le 3 ] && is_number "$2"; then
  # One part: <part folder> <number> [target root]
  sync_part "$1" "$2" "${3:-content/series}"
elif [ $# -ge 1 ] && [ $# -le 2 ]; then
  # All parts: <work folder> [target root]
  target="${2:-content/series}"
  for dir in "$1"/part[0-9]*; do
    [ -d "$dir" ] || continue
    num="${dir##*part}"
    num="${num%%[!0-9]*}" # part1-identity gives 1
    sync_part "$dir" "$num" "$target"
  done
else
  echo "Usage: bash scripts/sync-series.sh <work folder> [target root]" >&2
  echo "   or: bash scripts/sync-series.sh <part folder> <number> [target root]" >&2
  exit 1
fi
echo "Done. Run npm run build to check the pages."
