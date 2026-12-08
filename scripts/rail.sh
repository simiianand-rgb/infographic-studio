#!/bin/bash
# rail.sh — the whole Dossier Rail pipeline in one command.
#
#   ./scripts/rail.sh configs/speak.json
#
# Renders the frames, writes the editor-agnostic timing files, encodes the
# single drop-in .mp4, and copies that .mp4 to ~/Movies so the Edits sandbox
# can reach it. Nothing here is editor-specific; ~/Movies is just the one
# folder Edits is allowed to read, and CapCut does not care where the file is.
set -euo pipefail
cfg="${1:?usage: ./scripts/rail.sh <config.json>}"
studio="$(cd "$(dirname "$0")/.." && pwd)"
cd "$studio"

# The renderer prints its own output path on an OUTDIR line. Do not re-derive
# it here: when the aspect tag entered the folder name this wrapper kept
# pointing at the previous render and encoded a stale video without failing.
log="$(mktemp)"
node scripts/dossier_rail.mjs "$cfg" | tee "$log"
dir="$(grep -m1 '^OUTDIR	' "$log" | cut -f2-)"
rm -f "$log"
[ -n "$dir" ] && [ -d "$dir" ] || { echo "rail.sh: renderer printed no OUTDIR" >&2; exit 1; }

swift scripts/seq2mp4.swift "$dir"

mp4="$dir/$(basename "$dir").mp4"
mkdir -p "$HOME/Movies/DossierRail"
cp "$mp4" "$HOME/Movies/DossierRail/"

echo
echo "DROP-IN   $HOME/Movies/DossierRail/$(basename "$mp4")"
echo "FRAMES    $dir"
echo "TIMING    $dir/cuts.csv  ·  $dir/edl.json"
