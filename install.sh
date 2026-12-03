#!/usr/bin/env bash
# Pasang semua skill ke berbagai AI agent (Claude Code, Codex, Hermes,
# Gemini CLI, opencode, Cursor, Windsurf, Cline).
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SK="$ROOT/skills"
[ -d "$SK" ] || { echo "folder skills tidak ada"; exit 1; }

targets=(
  "${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
  "$HOME/.codex/skills"
  "$HOME/.agents/skills"
  "$HOME/.gemini/skills"
  "$HOME/.config/opencode/skills"
  "$HOME/.cursor/skills"
  "$HOME/.windsurf/skills"
  "$HOME/.cline/skills"
)

for dest in "${targets[@]}"; do
  parent="$(dirname "$dest")"
  [ -d "$parent" ] || continue
  mkdir -p "$dest"
  for d in "$SK"/*/; do
    name="$(basename "$d")"
    ln -sfn "${d%/}" "$dest/$name"
  done
  echo "linked $(ls "$SK" | wc -l) skills -> $dest"
done
echo "selesai. contoh: bash skills/stick-figure-id/engine/make-id.sh <reel>"
