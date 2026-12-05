#!/usr/bin/env bash
set -euo pipefail
out="${1:-app/build/downloadedVideos/videos}"
mkdir -p "$out"
base="https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos"
while read -r hash file; do
  if [[ ! -f "$out/$file" ]] || [[ "$(git hash-object "$out/$file")" != "$hash" ]]; then
    curl --fail --location --retry 3 --connect-timeout 20 "$base/$file" -o "$out/$file.tmp"
    [[ "$(git hash-object "$out/$file.tmp")" == "$hash" ]]
    mv "$out/$file.tmp" "$out/$file"
  fi
  echo "Verified $file"
done <<'CLIPS'
376b0b15e995921d2bb0866ee6a16faf0cfa5860 dumbbell-goblet-squat-202e4f.mp4
e4fe70e3e1b281a8407996ccdbc06fbb94ff583b single-arm-dumbbell-row-legs-apart.mp4
a39369dc83d6cbc3317d7b0687b4188d3716d040 hammer-curls.mp4
5ee776839af5dd68b8acb41a0a9cb2764787c6f9 dumbbell-lateral-raise-27a4de.mp4
CLIPS
