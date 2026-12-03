#!/usr/bin/env bash
# Build an Indonesian stick-figure reel: voice -> captions -> frames -> mp4.
#   make-id.sh <reel-folder> [id-ID-GadisNeural|id-ID-ArdiNeural] [rate]
set -euo pipefail
ENGINE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIR="$(cd "${1:?usage: make-id.sh <reel-folder> [voice] [rate]}" && pwd)"
VOICE="${2:-id-ID-GadisNeural}"
RATE="${3:-+4%}"
NAME="$(basename "$DIR")"

export PATH="/data/home/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin:$PATH"

echo "== voice ($VOICE $RATE)"
python3 "$ENGINE/tools/tts_edge_id.py" "$DIR" "$VOICE" "$RATE"

echo "== frames"
node "$ENGINE/render.mjs" "$DIR" "$DIR/silent.mp4"

echo "== mux"
ffmpeg -v error -y -i "$DIR/silent.mp4" -i "$DIR/audio/vo.wav" \
  -map 0:v -map 1:a -c:v copy \
  -af "highpass=f=90,acompressor=threshold=-18dB:ratio=3:attack=8:release=180,alimiter=limit=0.9,loudnorm=I=-15:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$DIR/$NAME.mp4"
echo "done: $DIR/$NAME.mp4"
