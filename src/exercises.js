'use strict';
const media={
  "squat": {
    "file": "dumbbell-goblet-squat-202e4f.mp4",
    "url": "https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/dumbbell-goblet-squat-202e4f.mp4",
    "credit": "Your Move"
  },
  "row": {
    "file": "single-arm-dumbbell-row-legs-apart.mp4",
    "url": "https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/single-arm-dumbbell-row-legs-apart.mp4",
    "credit": "Your Move"
  },
  "hammer": {
    "file": "hammer-curls.mp4",
    "url": "https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/hammer-curls.mp4",
    "credit": "Your Move"
  },
  "raise": {
    "file": "dumbbell-lateral-raise-27a4de.mp4",
    "url": "https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/dumbbell-lateral-raise-27a4de.mp4",
    "credit": "Your Move"
  },
  "deep": {
    "file": "deep-squat-prying.mp4",
    "url": "https://raw.githubusercontent.com/namnq/workout-free-videos/0e1efb1e514794582ff3d55122826f0aacc2c1d7/media/video/deep-squat-prying.mp4",
    "credit": "Workout Free Videos · CC0"
  },
  "shrug": {
    "file": "dumbbell-shrug.mp4",
    "url": "https://raw.githubusercontent.com/namnq/workout-free-videos/0e1efb1e514794582ff3d55122826f0aacc2c1d7/media/video/dumbbell-shrug.mp4",
    "credit": "Workout Free Videos · CC0"
  },
  "core": {
    "file": "lying-floor-leg-raise.mp4",
    "url": "https://raw.githubusercontent.com/namnq/workout-free-videos/0e1efb1e514794582ff3d55122826f0aacc2c1d7/media/video/lying-floor-leg-raise.mp4",
    "credit": "Workout Free Videos · CC0"
  },
  "curl": {
    "file": "cdc-bicep-curl.mp4",
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Muscle_Strengthening_at_Home_-_Bicep_Curls.webm",
    "credit": "CDC · Public domain"
  },
  "push": {
    "file": "cdc-push-up.mp4",
    "url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Muscle_Strengthening_at_Home_-_Push-ups.webm",
    "credit": "CDC · Public domain"
  },
  "cardio": {
    "file": "jumping-jacks-burpees.mp4",
    "url": "https://upload.wikimedia.org/wikipedia/commons/5/57/Jumping_jacks_and_burpees.webm",
    "credit": "Taco Fleur · CC BY-SA 4.0"
  }
};
const exercises=[
  {
    "name": "Biceps curl",
    "group": "Arms",
    "muscles": "Biceps",
    "load": "1 or 2 × 7.5 kg",
    "clip": "curl",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "6–10 reps",
    "cues": [
      "Palms up",
      "Elbows still",
      "Lower slowly"
    ],
    "today": true,
    "reference": ""
  },
  {
    "name": "Hammer curl",
    "group": "Arms",
    "muscles": "Biceps · Forearms",
    "load": "2 × 7.5 kg",
    "clip": "hammer",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "6–10 reps",
    "cues": [
      "Palms inward",
      "No swinging",
      "Lower slowly"
    ],
    "today": true,
    "reference": ""
  },
  {
    "name": "Alternating curl",
    "group": "Arms",
    "muscles": "Biceps",
    "load": "2 × 7.5 kg",
    "clip": "curl",
    "work": 40,
    "rest": 60,
    "sets": 2,
    "reps": "5–8 each side",
    "cues": [
      "Curl one arm",
      "Lower fully",
      "Switch arms"
    ],
    "today": true,
    "reference": "Reference: standard curl; alternate arms."
  },
  {
    "name": "Curl hold",
    "group": "Arms",
    "muscles": "Biceps",
    "load": "1 or 2 × 7.5 kg",
    "clip": "hammer",
    "work": 15,
    "rest": 60,
    "sets": 2,
    "reps": "10–15s hold",
    "cues": [
      "Elbows bent ~90°",
      "Breathe normally",
      "Lower under control"
    ],
    "today": false,
    "reference": "Reference: hammer curl; hold halfway instead of repeating."
  },
  {
    "name": "Farmer hold",
    "group": "Grip",
    "muscles": "Forearms · Core",
    "load": "2 × 7.5 kg",
    "clip": "shrug",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "20–30s hold",
    "cues": [
      "Stand tall",
      "Weights at sides",
      "Shoulders relaxed"
    ],
    "today": true,
    "reference": "Stance reference: dumbbell shrug. Stay still; do not shrug."
  },
  {
    "name": "Lateral raise",
    "group": "Shoulders",
    "muscles": "Side delts",
    "load": "Bodyweight or 7.5 kg if controlled",
    "clip": "raise",
    "work": 25,
    "rest": 60,
    "sets": 2,
    "reps": "5–8 reps",
    "cues": [
      "Soft elbows",
      "Shoulder height",
      "No swinging"
    ],
    "today": false,
    "reference": ""
  },
  {
    "name": "Lateral raise + hold",
    "group": "Shoulders",
    "muscles": "Side delts",
    "load": "Bodyweight first; 7.5 kg only if easy",
    "clip": "raise",
    "work": 25,
    "rest": 60,
    "sets": 2,
    "reps": "4–6 reps · 1–2s hold",
    "cues": [
      "Raise to shoulder height",
      "Pause 1–2 seconds",
      "Lower slowly"
    ],
    "today": true,
    "reference": "Reference: lateral raise; add the short pause at the top."
  },
  {
    "name": "Deep knee bend / squat",
    "group": "Legs",
    "muscles": "Quads · Glutes",
    "load": "Bodyweight first",
    "clip": "deep",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "6–10 reps",
    "cues": [
      "Heels grounded",
      "Knees follow toes",
      "Pain-free depth"
    ],
    "today": true,
    "reference": "Depth reference: deep squat mobility clip. For reps, stand between bends."
  },
  {
    "name": "Goblet squat",
    "group": "Legs",
    "muscles": "Quads · Glutes",
    "load": "1 × 7.5 kg",
    "clip": "squat",
    "work": 35,
    "rest": 60,
    "sets": 2,
    "reps": "8–10 reps",
    "cues": [
      "Weight at chest",
      "Heels down",
      "Stand tall"
    ],
    "today": false,
    "reference": ""
  },
  {
    "name": "Single-arm row",
    "group": "Back",
    "muscles": "Lats · Biceps",
    "load": "1 × 7.5 kg",
    "clip": "row",
    "work": 45,
    "rest": 60,
    "sets": 2,
    "reps": "6–8 each side",
    "cues": [
      "Hinge at hips",
      "Elbow toward hip",
      "Switch sides"
    ],
    "today": false,
    "reference": ""
  },
  {
    "name": "Push-up",
    "group": "Chest",
    "muscles": "Chest · Triceps",
    "load": "Bodyweight",
    "clip": "push",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "6–10 reps",
    "cues": [
      "Body straight",
      "Lower with control",
      "Use knees if needed"
    ],
    "today": false,
    "reference": ""
  },
  {
    "name": "Lying leg raise",
    "group": "Core",
    "muscles": "Abs · Hip flexors",
    "load": "Bodyweight",
    "clip": "core",
    "work": 30,
    "rest": 60,
    "sets": 2,
    "reps": "6–10 reps",
    "cues": [
      "Brace abdomen",
      "Slow lower",
      "Bend knees if needed"
    ],
    "today": false,
    "reference": ""
  },
  {
    "name": "Jumping jacks / burpees",
    "group": "Cardio",
    "muscles": "Heart · Whole body",
    "load": "Bodyweight",
    "clip": "cardio",
    "work": 30,
    "rest": 45,
    "sets": 2,
    "reps": "30s easy pace",
    "cues": [
      "No dumbbells",
      "Land softly",
      "Step back instead of jump if needed"
    ],
    "today": false,
    "reference": ""
  }
];
