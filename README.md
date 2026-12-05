# Dumbbell OS

A lightweight, mobile-friendly home workout app built with vanilla HTML, CSS, JavaScript and SVG. No JavaScript framework, accounts, or external assets. Android uses AndroidX WebKit for local asset loading.

## Features

- 15-minute beginner sessions, with three full-body strength days per week and active recovery.
- Animated exercise guides, muscle highlights and form cues.
- Support for two 5 kg and two 7.5 kg dumbbells, with bodyweight alternatives.
- Guided intervals, rest timers, pause and skip controls.
- Browser-local workout history.

## Run locally

Open `index.html` in a modern browser. Keep styles/ and src/ alongside index.html; the complete repository works offline. For reliable browser storage use a local HTTP server (e.g. python3 -m http.server 8000). Browser-local storage availability depends on browser settings.

## Host with GitHub Pages

In repository Settings → Pages, choose Deploy from a branch, then `main` and `/ (root)`, and save. When deployment succeeds, the expected URL is https://bytesimplified.github.io/dumbbell-os/.

## Training note

Start with a manageable load and good form. The 7.5 kg pair is a 50% increase over 5 kg; use it only when ready and choose fewer reps at first. The animations are schematic cues, not professional form assessments.

## Android app

The native Java Android shell bundles the same offline workout content, using a local WebView and app-local history. Android 7.0 (API 24) or newer; no internet permission. Package: `com.bytesimplified.dumbbellos`.

### Install a test APK

Open [Android APK builds](https://github.com/bytesimplified/dumbbell-os/actions/workflows/android.yml), select a successful run, and download the **Dumbbell-OS-Android** artifact. Extract the ZIP and open the APK on your Android device. Android may ask you to allow installation from that source. This is a debug-signed development build, not a Play Store release; debug signing keys can differ between CI builds, so updates may require reinstalling (which clears app-local history).

### Build locally

Install JDK 17, Gradle 8.9 and Android SDK platform 35/build-tools 35.0.0. Set ANDROID_HOME or local.properties, then run `gradle :app:assembleDebug` from the repository root. Output: `app/build/outputs/apk/debug/app-debug.apk`. Android Studio can also import the project with a local Gradle 8.9 distribution. The CI workflow uses a pinned Gradle version; a Gradle wrapper is not included.

## Source layout

- `index.html`: markup and ordered deferred script references.
- `styles/app.css`: responsive styling.
- `src/state.js`: shared state and DOM helpers.
- `src/exercises.js`: pose data and exercise catalogue.
- `src/weekly-plan.js`: weekly schedules and interval generation.
- `src/storage.js`: dates and workout history.
- `src/screens.js`: rendering and navigation.
- `src/workout-engine.js`: session, timer and pause/resume.
- `src/animations.js`: SVG renderer and animation loop.
- `src/main.js`: event bindings and initialization.
- `tests/workout.test.cjs`: Node smoke tests (`node --test tests/workout.test.cjs`).

Ordered classic deferred scripts share state; no bundler required. Android packages all web assets and serves them via WebViewAssetLoader without internet permission. CI checks each asset against its source.
