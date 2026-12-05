# Dumbbell OS v1.2

Exercise video guide for two 7.5 kg dumbbells, with bodyweight options. 13 movements, 10 distinct video assets, Today and muscle-group filters, autoplay, slow motion, adjustable work/rest/set timers. Holds and variations using related clips are labeled as references. 7.5 kg may be too heavy for shoulder isolation; skip or practice unloaded.

## Build
Browser: open index.html with internet for streaming. Android: JDK 17, Gradle 8.9, Android SDK 35, bash, curl, git, sha1sum and ffmpeg. Run gradle :app:assembleDebug. APK bundles clips for offline use. [CI builds](https://github.com/bytesimplified/dumbbell-os/actions/workflows/android.yml).

## Video credits
- [Your Move free exercise videos](https://github.com/ymove-app/exercise-api/blob/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/README.md): 4 videos, permitted for app use, not standalone resale or redistribution.
- [Workout Free Videos](https://github.com/namnq/workout-free-videos/tree/0e1efb1e514794582ff3d55122826f0aacc2c1d7): deep squat prying, dumbbell shrug, lying leg raise; CC0.
- CDC, public domain: [bicep curls](https://commons.wikimedia.org/wiki/File:Muscle_Strengthening_at_Home_-_Bicep_Curls.webm), [push-ups](https://commons.wikimedia.org/wiki/File:Muscle_Strengthening_at_Home_-_Push-ups.webm). Android copies transcoded to silent MP4.
- Taco Fleur / Cavemantraining, [Jumping jacks and burpees](https://commons.wikimedia.org/wiki/File:Jumping_jacks_and_burpees.webm), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Android copy transcoded to silent MP4 and remains CC BY-SA 4.0. No endorsement implied.
