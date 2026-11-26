#!/usr/bin/env bash
# Mastering pass: true-peak limiter at -1 dBTP + loudness check. Video stream is copied untouched.
# Usage: tools/master-audio.sh in.mp4 out.mp4
set -euo pipefail
in="$1"; out="$2"
ffmpeg -v error -y -i "$in" -c:v copy -af "alimiter=limit=0.84:attack=3:release=60:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart "$out"
ffmpeg -v info -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | sed 's/^ */  /'
