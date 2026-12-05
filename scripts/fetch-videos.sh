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

extra="https://raw.githubusercontent.com/namnq/workout-free-videos/0e1efb1e514794582ff3d55122826f0aacc2c1d7/media/video"
while read -r hash file; do
  curl --fail --location --retry 3 --connect-timeout 20 "$extra/$file" -o "$out/$file.tmp"
  [[ "$(git hash-object "$out/$file.tmp")" == "$hash" ]]
  mv "$out/$file.tmp" "$out/$file"
done <<'EXTRA'
c52d335127f583d4d66e8813b207f9b83f8d2ab8 deep-squat-prying.mp4
a37a58377eb440a96e6a1cd7cfaa7d14f4b97bb1 dumbbell-shrug.mp4
c4f8ccf6c6bafe86f2640a15d053d03ef82ddeeb lying-floor-leg-raise.mp4
EXTRA
while read -r hash file url; do
  curl --fail --location --retry 3 --connect-timeout 20 --user-agent 'DumbbellOS/1.2 (exercise app build; github.com/bytesimplified/dumbbell-os)' "$url" -o "$out/$file.webm"
  echo "$hash  $out/$file.webm" | sha1sum -c -
  ffmpeg -nostdin -hide_banner -loglevel error -y -i "$out/$file.webm" -an -c:v libx264 -pix_fmt yuv420p -movflags +faststart "$out/$file"
  rm "$out/$file.webm"
done <<'COMMONS'
7e7f3eac0881bcef8214236a7f0301570b3b668a cdc-bicep-curl.mp4 https://upload.wikimedia.org/wikipedia/commons/4/44/Muscle_Strengthening_at_Home_-_Bicep_Curls.webm
1cc266f8937536c5c7c54530248ef12334baa9dd cdc-push-up.mp4 https://upload.wikimedia.org/wikipedia/commons/1/18/Muscle_Strengthening_at_Home_-_Push-ups.webm
de0408ee2f90afba376f23d86f48d6c98d4eb42b jumping-jacks-burpees.mp4 https://upload.wikimedia.org/wikipedia/commons/5/57/Jumping_jacks_and_burpees.webm
COMMONS
