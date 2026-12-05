# Dumbbell OS

Exercise-only video guide for two 7.5 kg dumbbells. Four studio-recorded demonstrations, autoplay, loop, half-speed and fullscreen. Minimal cues.

## Run

Open index.html in a browser with internet for streaming. Android bundles the four videos at build time for offline playback; no internet permission is needed.

## Android

[APK builds](https://github.com/bytesimplified/dumbbell-os/actions/workflows/android.yml): download the successful run's Dumbbell-OS-Android artifact and extract the APK. Requires Android 7.0+. Debug signing keys can vary between builds.

Local build: JDK 17, Gradle 8.9, Android SDK 35/build-tools 35.0.0, Bash, curl and Git. Run `gradle :app:assembleDebug`. The first build needs network to download dependencies and videos. The APK itself works offline.

## Source

- index.html — markup
- styles/app.css — layout
- src/exercises.js — catalogue
- src/player.js — playback and fallback
- src/main.js — list and controls
- scripts/fetch-videos.sh — pinned, Git-blob-verified video downloads
- app/ — Android shell with local MP4 range support
- tests/player.test.cjs — frontend smoke tests

## Video credits

[Your Move (YMove)](https://ymove.app/free-exercise-videos), [free video license and catalogue](https://github.com/ymove-app/exercise-api/blob/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/README.md). Permitted for app use; do not redistribute the clips as a standalone product/library. The clips show exercise technique, not necessarily the same dumbbell mass. Skip movements too heavy to control.
