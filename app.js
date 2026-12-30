const STORAGE_KEY = "pf-workout-v1";
const PROFILE_KEY = "pf-workout-profile";
const HISTORY_KEY = "pf-workout-history";
const HEIGHT_SET_KEY = "pf-workout-height-6ft";
const DEFAULT_HEIGHT_IN = 72;
const DEFAULT_WEIGHT_LB = 200;
const CALORIE_FORMULA = 3;

const VIDEOS = {
  chest: "https://www.youtube.com/watch?v=BHv2avx2yOw",
  arms: "https://www.youtube.com/watch?v=plMBttZ7vdg",
  legs: "https://www.youtube.com/watch?v=M6IpcErovXU",
  legs2: "https://www.youtube.com/watch?v=2BMvHPqICQE",
  abs: "https://www.youtube.com/watch?v=riSzFN11tgQ",
  circuit: "https://www.youtube.com/watch?v=S1aOZuVxAms",
  back: "https://www.youtube.com/watch?v=-hqzFByZJOw",
};

const DAYS = {
  chest: {
    id: "chest",
    name: "Chest + Biceps",
    blurb: "Chest and biceps, one machine after the other.",
    exercises: [
      {
        id: "chest-press",
        name: "Chest Press",
        machine: "Chest Press",
        photo: "machines/chest-press.jpg",
        video: VIDEOS.chest,
        target: "3 sets of 6–10",
        rest: 90,
        sets: 3,
        how: "Sit with the handles at mid-chest. Press forward, then come back slow. This replaces bench press.",
      },
      {
        id: "bicep-curl",
        name: "Bicep Curl",
        machine: "Bicep Curl",
        photo: "machines/bicep-curl.jpg",
        video: VIDEOS.arms,
        target: "3 sets of 8–12",
        rest: 60,
        sets: 3,
        how: "Rest your arms on the pad. Curl the handles up, then lower slowly. This replaces the EZ-bar.",
      },
      {
        id: "incline-press",
        name: "Incline Press",
        machine: "Incline Press",
        photo: "machines/incline-press.jpg",
        video: VIDEOS.chest,
        target: "3 sets of 8–12",
        rest: 90,
        sets: 3,
        how: "If your club has this machine, sit with the handles a little higher than a regular chest press. Press up and forward. If it is missing, do Chest Press again.",
      },
      {
        id: "cable-curl",
        name: "Cable Curl",
        machine: "Cable Tower",
        photo: "machines/cable-tower.jpg",
        video: VIDEOS.arms,
        target: "3 sets of 10–12",
        rest: 60,
        sets: 3,
        how: "Use the low pulley and a straight bar or rope. Keep elbows still and curl up.",
      },
      {
        id: "pec-deck",
        name: "Pec Deck",
        machine: "Pectoral Fly / Pec Deck",
        photo: "machines/pec-deck.jpg",
        video: VIDEOS.chest,
        target: "3 sets of 10–15",
        rest: 60,
        sets: 3,
        how: "Set the arms so you feel a stretch. Bring the pads together in front of your chest.",
      },
    ],
  },
  back: {
    id: "back",
    name: "Back + Triceps",
    blurb: "Back and triceps, one machine after the other.",
    exercises: [
      {
        id: "lat-pulldown",
        name: "Lat Pulldown",
        machine: "Lat Pulldown",
        photo: "machines/lat-pulldown.jpg",
        video: VIDEOS.back,
        target: "3 sets of 8–12",
        rest: 90,
        sets: 3,
        how: "Hold the bar a little wider than your shoulders. Pull it to your upper chest.",
      },
      {
        id: "tricep-press",
        name: "Tricep Press",
        machine: "Tricep Press / Tricep Extension",
        photo: "machines/tricep-press.jpg",
        video: VIDEOS.arms,
        target: "3 sets of 10–15",
        rest: 60,
        sets: 3,
        how: "Keep your elbows in. Push the handles down or forward until your arms are straight.",
      },
      {
        id: "seated-row",
        name: "Seated Row",
        machine: "Seated Row / Low Row",
        photo: "machines/seated-row.jpg",
        video: VIDEOS.back,
        target: "3 sets of 8–12",
        rest: 90,
        sets: 3,
        how: "Sit tall and pull the handles to your stomach. Squeeze your shoulder blades.",
      },
      {
        id: "rope-pushdown",
        name: "Rope Pushdown",
        machine: "Cable Tower",
        photo: "machines/cable-tower.jpg",
        video: VIDEOS.arms,
        target: "3 sets of 10–15",
        rest: 60,
        sets: 3,
        how: "Clip a rope to the high pulley. Keep elbows at your sides and push down.",
      },
      {
        id: "back-extension",
        name: "Back Extension",
        machine: "Back Extension",
        photo: "machines/back-extension.jpg",
        video: VIDEOS.back,
        target: "3 sets of 10–12",
        rest: 60,
        sets: 3,
        how: "Pad against your upper back. Lean back in a smooth line, then return forward.",
      },
    ],
  },
  legs: {
    id: "legs",
    name: "Legs + Shoulders",
    blurb: "Legs and shoulders, one machine after the other.",
    exercises: [
      {
        id: "leg-press",
        name: "Seated Leg Press",
        machine: "Seated Leg Press",
        photo: "machines/leg-press.jpg",
        video: VIDEOS.legs,
        target: "3 sets of 8–12",
        rest: 90,
        sets: 3,
        how: "Feet about shoulder width on the platform. Lower with control, then press away.",
      },
      {
        id: "shoulder-press",
        name: "Shoulder Press",
        machine: "Shoulder Press",
        photo: "machines/shoulder-press.jpg",
        video: VIDEOS.chest,
        target: "3 sets of 8–12",
        rest: 75,
        sets: 3,
        how: "Handles start near shoulder height. Press up, then lower with control.",
      },
      {
        id: "leg-extension",
        name: "Leg Extension",
        machine: "Leg Extension",
        photo: "machines/leg-extension.jpg",
        video: VIDEOS.legs2,
        target: "3 sets of 10–15",
        rest: 60,
        sets: 3,
        how: "Pad sits just above your ankles. Straighten your legs, then lower slowly.",
      },
      {
        id: "leg-curl",
        name: "Seated Leg Curl",
        machine: "Seated Leg Curl",
        photo: "machines/leg-curl.jpg",
        video: VIDEOS.legs,
        target: "3 sets of 10–15",
        rest: 60,
        sets: 3,
        how: "Pad behind your ankles. Curl your heels down and back, then return slow.",
      },
      {
        id: "rear-delt",
        name: "Rear Delt Fly",
        machine: "Pec Deck, facing the pad",
        photo: "machines/rear-delt.jpg",
        video: VIDEOS.chest,
        target: "2 sets of 12–15",
        rest: 45,
        sets: 2,
        how: "Sit facing the pad. Open your arms out to the sides and squeeze the back of your shoulders.",
      },
      {
        id: "calf-raise",
        name: "Calf Raise",
        machine: "Calf Machine",
        photo: "machines/calf-raise.jpg",
        video: VIDEOS.legs,
        target: "3 sets of 10–15",
        rest: 45,
        sets: 3,
        how: "Set the pads on your thighs or knees. Put the balls of your feet on the platform and raise your heels.",
      },
    ],
  },
  abs: {
    id: "abs",
    name: "Abs Finisher",
    blurb: "Use this after Chest + Biceps or Back + Triceps.",
    exercises: [
      {
        id: "ab-crunch",
        name: "Ab Crunch",
        machine: "Abdominal Crunch",
        photo: "machines/ab-crunch.jpg",
        video: VIDEOS.abs,
        target: "3 sets of 12–15",
        rest: 40,
        sets: 3,
        how: "Hold the handles and crunch your ribs toward your hips. Go slow on the way back.",
      },
      {
        id: "knee-raise",
        name: "Knee Raise",
        machine: "Captain's Chair",
        photo: "machines/captains-chair.jpg",
        video: VIDEOS.abs,
        target: "3 sets of 8–12",
        rest: 40,
        sets: 3,
        how: "Rest your forearms on the pads. Lift your knees toward your chest, then lower with control. No weight needed.",
        bodyweight: true,
      },
      {
        id: "plank",
        name: "Plank",
        machine: "Floor",
        target: "3 holds of 30 seconds",
        rest: 40,
        sets: 3,
        hold: 30,
        timed: true,
        how: "Forearms on the floor, body in a straight line. Keep your hips level and breathe. Stop if your lower back starts to sag.",
      },
    ],
  },
  treadmill: {
    id: "treadmill",
    name: "Treadmill",
    blurb: "Log a walk, run, or mix.",
    exercises: [],
  },
  stretch: {
    id: "stretch",
    name: "Stretch",
    blurb: "A short cooldown. Hold each stretch and breathe.",
    exercises: [
      {
        id: "chest-stretch",
        name: "Chest Stretch",
        machine: "Doorway or wall",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Put your forearm on a wall or doorway. Turn your body away until you feel a gentle stretch across your chest. Switch sides.",
      },
      {
        id: "shoulder-stretch",
        name: "Shoulder Stretch",
        machine: "Standing",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Pull one arm across your chest. Keep the shoulder down. Switch sides.",
      },
      {
        id: "tricep-stretch",
        name: "Triceps Stretch",
        machine: "Standing",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Reach one hand down your back. Gently press the elbow with the other hand. Switch sides.",
      },
      {
        id: "hip-stretch",
        name: "Hip Flexor Stretch",
        machine: "Half kneel",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Kneel on one knee. Tuck your hips under and lean forward a little. Switch sides.",
      },
      {
        id: "hamstring-stretch",
        name: "Hamstring Stretch",
        machine: "Standing or seated",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Put one heel forward with the toes up. Hinge at the hips until you feel the back of the leg. Switch sides.",
      },
      {
        id: "quad-stretch",
        name: "Quad Stretch",
        machine: "Standing",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Hold a wall for balance. Pull one heel toward your seat. Keep knees close. Switch sides.",
      },
      {
        id: "glute-stretch",
        name: "Glute Stretch",
        machine: "Seated figure-4",
        target: "Hold 30 seconds each side",
        rest: 15,
        sets: 2,
        hold: 30,
        stretch: true,
        how: "Sit and cross one ankle over the other knee. Lean forward until you feel the hip. Switch sides.",
      },
      {
        id: "child-pose",
        name: "Child's Pose",
        machine: "Floor",
        target: "Hold 45 seconds",
        rest: 15,
        sets: 1,
        hold: 45,
        stretch: true,
        how: "Sit your hips back toward your heels and reach your arms forward. Breathe slow.",
      },
    ],
  },
};

const BENCHMARKS = {
  "chest-press": [50, 75, 100, 125],
  "incline-press": [40, 60, 80, 100],
  "pec-deck": [120, 150, 180],
  "bicep-curl": [60, 80, 100],
  "lat-pulldown": [100, 120, 140, 160],
  "seated-row": [125, 150, 175, 200],
  "leg-press": [150, 200, 250, 300],
  "shoulder-press": [40, 60, 80, 100],
  "leg-extension": [80, 110, 140],
  "leg-curl": [70, 100, 130],
};

const WORKOUT_MARKS = [1, 5, 10, 25, 50];

const BACK_DAY_WORKOUT = {
  date: "2026-12-29",
  dayId: "back",
  withAbs: false,
  withStretch: false,
  cardio: {
    type: "mix",
    minutes: 53,
    miles: 4,
  },
  benchmarks: ["5 strength workouts finished"],
  exercises: {
    "lat-pulldown": [{ weight: 100, reps: 12, hold: 0 }, { weight: 100, reps: 12, hold: 0 }, { weight: 100, reps: 12, hold: 0 }],
    "rope-pushdown": [{ weight: 40, reps: 15, hold: 0 }, { weight: 40, reps: 15, hold: 0 }, { weight: 40, reps: 13, hold: 0 }],
    "back-extension": [{ weight: 110, reps: 12, hold: 0 }, { weight: 110, reps: 12, hold: 0 }, { weight: 110, reps: 12, hold: 0 }],
    "tricep-press": [{ weight: 70, reps: 15, hold: 0 }, { weight: 70, reps: 15, hold: 0 }, { weight: 70, reps: 15, hold: 0 }],
    "seated-row": [{ weight: 130, reps: 10, hold: 0 }, { weight: 130, reps: 10, hold: 0 }, { weight: 130, reps: 6, hold: 0 }],
  },
};

const LEGS_DAY_WORKOUT = {
  date: "2026-12-30",
  dayId: "legs",
  withAbs: false,
  withStretch: false,
  cardio: {
    type: "mix",
    minutes: 37,
    miles: 3,
    walkMinutes: 14,
    walkMiles: 1,
    runMinutes: 23,
    runMiles: 2,
  },
  exercises: {
    "leg-press": [{ weight: 200, reps: 15, hold: 0 }, { weight: 200, reps: 15, hold: 0 }, { weight: 200, reps: 15, hold: 0 }],
    "shoulder-press": [{ weight: 60, reps: 12, hold: 0 }, { weight: 60, reps: 12, hold: 0 }, { weight: 60, reps: 12, hold: 0 }],
    "leg-extension": [{ weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }],
    "leg-curl": [{ weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }],
    "rear-delt": [{ weight: 70, reps: 15, hold: 0 }, { weight: 70, reps: 15, hold: 0 }],
    "calf-raise": [{ weight: 220, reps: 15, hold: 0 }, { weight: 220, reps: 15, hold: 0 }, { weight: 220, reps: 15, hold: 0 }],
  },
};

const TODAYS_WORKOUT = {
  date: "2026-12-28",
  dayId: "chest",
  withAbs: true,
  withStretch: false,
  cardio: {
    type: "mix",
    minutes: 40,
    miles: 3,
    walkMinutes: 20,
    walkMiles: 1.305084745762712,
    runMinutes: 20,
    runMiles: 1.694915254237288,
  },
  benchmarks: [
    "Chest Press: 50 lb",
    "Chest Press: 75 lb",
    "Incline Press: 40 lb",
    "Incline Press: 60 lb",
  ],
  exercises: {
    "chest-press": [{ weight: 60, reps: 13, hold: 0 }, { weight: 80, reps: 10, hold: 0 }, { weight: 90, reps: 9, hold: 0 }],
    "bicep-curl": [{ weight: 60, reps: 10, hold: 0 }, { weight: 60, reps: 9, hold: 0 }, { weight: 60, reps: 8, hold: 0 }],
    "incline-press": [{ weight: 60, reps: 10, hold: 0 }, { weight: 60, reps: 9, hold: 0 }, { weight: 60, reps: 6, hold: 0 }],
    "cable-curl": [{ weight: 60, reps: 10, hold: 0 }, { weight: 60, reps: 10, hold: 0 }, { weight: 60, reps: 10, hold: 0 }],
    "pec-deck": [{ weight: 120, reps: 10, hold: 0 }, { weight: 120, reps: 10, hold: 0 }, { weight: 120, reps: 9, hold: 0 }],
    "ab-crunch": [{ weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }, { weight: 60, reps: 15, hold: 0 }],
    "knee-raise": [{ weight: 0, reps: 15, hold: 0 }, { weight: 0, reps: 15, hold: 0 }, { weight: 0, reps: 15, hold: 0 }],
    plank: [{ weight: 0, reps: 0, hold: 30 }, { weight: 0, reps: 0, hold: 30 }, { weight: 0, reps: 0, hold: 30 }],
  },
};

const SEED_HISTORY = [
  {
    date: "2026-09-10",
    dayId: "abs",
    note: "From your old spreadsheet.",
    exercises: {
      "ab-crunch": [{ weight: 60, reps: 15 }, { weight: 60, reps: 14 }, { weight: 60, reps: 10 }],
    },
  },
  {
    date: "2026-09-25",
    dayId: "back",
    note: "From your old spreadsheet.",
    exercises: {
      "lat-pulldown": [{ weight: 100, reps: 12 }, { weight: 100, reps: 10 }, { weight: 100, reps: 10 }],
      "seated-row": [{ weight: 125, reps: 14 }, { weight: 125, reps: 16 }, { weight: 125, reps: 15 }],
      "rope-pushdown": [{ weight: 40, reps: 15 }, { weight: 40, reps: 10 }, { weight: 40, reps: 9 }],
    },
  },
  {
    date: "2026-12-20",
    dayId: "chest",
    note: "From your old spreadsheet. Bench numbers are kept as a starting point only.",
    exercises: {
      "chest-press": [{ weight: 45, reps: 10 }, { weight: 45, reps: 10 }, { weight: 45, reps: 10 }],
      "pec-deck": [{ weight: 120, reps: 10 }, { weight: 120, reps: 10 }, { weight: 120, reps: 9 }],
      "bicep-curl": [{ weight: 60, reps: 10 }, { weight: 60, reps: 8 }, { weight: 60, reps: 8 }],
    },
  },
  {
    date: "2026-12-26",
    dayId: "legs",
    note: "You did legs. Next workout is Chest + Biceps.",
    exercises: {},
  },
];

const app = document.getElementById("app");
const historyBtn = document.getElementById("historyBtn");
const timerBar = document.getElementById("timerBar");
const timerText = document.getElementById("timerText");
const timerSkip = document.getElementById("timerSkip");
const timerPlus = document.getElementById("timerPlus");
const timerLabel = document.getElementById("timerLabel");

let saveFailed = false;
let durableReady = false;
const IDB_NAME = "alex-workouts";
const IDB_STORE = "backup";
let state = rememberTodaysWorkout(loadState());
state.current = syncCurrentPlan(state.current);
applyDefaultHeight();
saveState();
let view = { name: "home" };
let graphRange = "1Y";
const hiddenGraphLines = new Set();
let graphTip = "";
let graphTipDay = "";
let timerId = null;
let restLeft = 0;
let restEndsAt = 0;
let restName = "";
let timerKind = "rest";
const REST_KEY = "pf-workout-rest";
let swipeStartX = 0;
let swipeStartY = 0;
let swipeActive = false;
let swipeHandled = false;

function workoutAlreadySaved(history, workout) {
  const marker = Object.keys(workout.exercises || {})[0];
  return (history || []).some((item) => (
    item.date === workout.date
    && item.dayId === workout.dayId
    && item.exercises
    && item.exercises[marker]
  ));
}

function rememberTodaysWorkout(saved) {
  [TODAYS_WORKOUT, BACK_DAY_WORKOUT, LEGS_DAY_WORKOUT].forEach((workout) => {
    if (workoutAlreadySaved(saved.history, workout)) return;
    saved.history = [...(saved.history || []), JSON.parse(JSON.stringify(workout))];
  });
  return saved;
}

function rememberLegsYesterday(saved) {
  const order = ["chest", "back", "legs"];
  const lastMain = [...saved.history].reverse().find((item) => order.includes(item.dayId));
  const hasRecentLegs = saved.history.some((item) => item.dayId === "legs" && item.date >= "2026-12-26");
  if (hasRecentLegs || (lastMain && lastMain.dayId === "legs")) return saved;
  saved.history.push({
    date: "2026-12-26",
    dayId: "legs",
    note: "You did legs. Next workout is Chest + Biceps.",
    exercises: {},
  });
  return saved;
}

function readSavedProfile() {
  try {
    return normalizeProfile(JSON.parse(localStorage.getItem(PROFILE_KEY) || "null"));
  } catch (err) {
    return normalizeProfile();
  }
}

function chooseProfile(primary, backup) {
  const first = normalizeProfile(primary);
  const second = normalizeProfile(backup);
  return {
    weightLb: first.weightLb || second.weightLb || 0,
    heightIn: first.heightIn || second.heightIn || 0,
  };
}

function readHistoryBackup() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "null");
    return Array.isArray(saved) ? saved : [];
  } catch (err) {
    return [];
  }
}

function normalizeSetsForKey(sets) {
  return (sets || []).map((set) => ({
    weight: Number(set.weight) || 0,
    reps: Number(set.reps) || 0,
    hold: Number(set.hold) || 0,
  }));
}

function historyItemKey(item) {
  const exercises = {};
  Object.keys(item?.exercises || {}).sort().forEach((id) => {
    exercises[id] = normalizeSetsForKey(item.exercises[id]);
  });
  const cardio = item?.cardio || {};
  return [
    item?.date || "",
    item?.dayId || "",
    JSON.stringify(exercises),
    JSON.stringify({
      type: cardio.type || "",
      minutes: Number(cardio.minutes) || 0,
      miles: Number(cardio.miles) || 0,
    }),
  ].join("|");
}

function mergeHistory(primary, backup) {
  const first = Array.isArray(primary) ? primary.filter((item) => item && item.date) : [];
  const second = Array.isArray(backup) ? backup.filter((item) => item && item.date) : [];
  if (!first.length) return second.slice();
  if (!second.length) return first.slice();
  const base = first.length >= second.length ? first.slice() : second.slice();
  const extra = first.length >= second.length ? second : first;
  const counts = {};
  base.forEach((item) => {
    const key = historyItemKey(item);
    counts[key] = (counts[key] || 0) + 1;
  });
  extra.forEach((item) => {
    const key = historyItemKey(item);
    if (counts[key]) {
      counts[key] -= 1;
      return;
    }
    base.push(item);
  });
  return base;
}

function loadState() {
  const profileBackup = readSavedProfile();
  const historyBackup = readHistoryBackup();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      saved.history = mergeHistory(saved.history, historyBackup);
      if (!saved.history.length) saved.history = SEED_HISTORY.slice();
      saved.current = normalizeSession(saved.current);
      saved.profile = chooseProfile(saved.profile, profileBackup);
      return rememberLegsYesterday(saved);
    }
  } catch (err) {}
  if (historyBackup.length) {
    return rememberLegsYesterday({ history: historyBackup, current: null, profile: profileBackup });
  }
  return rememberLegsYesterday({ history: SEED_HISTORY.slice(), current: null, profile: profileBackup });
}

function normalizeProfile(profile) {
  return {
    weightLb: Number(profile?.weightLb) || 0,
    heightIn: Number(profile?.heightIn) || 0,
  };
}

function saveProfile() {
  const profile = normalizeProfile(state.profile);
  state.profile = profile;
  if (profile.weightLb || profile.heightIn) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }
}

function applyDefaultHeight() {
  if (!state.profile) state.profile = normalizeProfile();
  let changed = false;
  if (localStorage.getItem(HEIGHT_SET_KEY) !== "1") {
    state.profile.heightIn = DEFAULT_HEIGHT_IN;
    localStorage.setItem(HEIGHT_SET_KEY, "1");
    changed = true;
  } else if (!state.profile.heightIn) {
    state.profile.heightIn = DEFAULT_HEIGHT_IN;
    changed = true;
  }
  if (!state.profile.weightLb) {
    state.profile.weightLb = DEFAULT_WEIGHT_LB;
    changed = true;
  }
  if (changed) saveProfile();
}

function normalizeSession(session) {
  if (!session) return session;
  if (session.setIndex == null) session.setIndex = 0;
  if (!Array.isArray(session.exercises)) session.exercises = [];
  session.exercises.forEach((ex) => {
    if (!Array.isArray(ex.sets)) ex.sets = [];
    ex.sets = ex.sets.map((set) => ({
      weight: Number(set.weight) || 0,
      reps: Number(set.reps) || 0,
      hold: Number(set.hold) || 0,
      done: Boolean(set.done),
    }));
  });
  return session;
}

function saveHistoryBackup() {
  if (!Array.isArray(state.history) || !state.history.length) return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history));
}

function backupPayload() {
  return {
    app: "Alex's Workouts",
    savedAt: new Date().toISOString(),
    profile: normalizeProfile(state.profile),
    history: Array.isArray(state.history) ? state.history : [],
  };
}

function openWorkoutDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("no idb"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) {
        req.result.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbGet(key) {
  return openWorkoutDb().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readonly");
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  }));
}

function idbSet(key, value) {
  return openWorkoutDb().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  }));
}

function saveDurableBackup() {
  if (!durableReady) return;
  idbSet("history", backupPayload()).catch(() => {});
}

async function restoreDurableBackup() {
  try {
    const saved = await idbGet("history");
    durableReady = true;
    if (!saved || !Array.isArray(saved.history) || !saved.history.length) {
      saveDurableBackup();
      return;
    }
    const before = (state.history || []).length;
    state.history = mergeHistory(state.history, saved.history);
    state.profile = chooseProfile(state.profile, saved.profile);
    saveState();
    if (state.history.length !== before) render();
  } catch (err) {
    durableReady = true;
    saveDurableBackup();
  }
}

function saveState() {
  try {
    saveProfile();
    saveHistoryBackup();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    saveDurableBackup();
    saveFailed = false;
  } catch (err) {
    saveFailed = true;
  }
}

function repRange(target) {
  const match = String(target).match(/(\d+)\s*[–-]\s*(\d+)/);
  if (!match) return { min: 8, max: 12 };
  return { min: Number(match[1]), max: Number(match[2]) };
}

function readyToIncrease(exercise, sets) {
  if (!sets || !sets.length) return false;
  const { max } = repRange(exercise.target);
  return sets.every((set) => Number(set.reps) >= max && Number(set.weight) > 0);
}

function coachMessage(exercise, prev) {
  if (exercise.timed) {
    const target = exercise.hold || 30;
    if (!prev) return `First time. Hold a straight line for ${target} seconds. Stop if your form breaks.`;
    const best = Math.max(...prev.map((set) => Number(set.hold) || 0));
    if (prev.every((set) => (Number(set.hold) || 0) >= target)) {
      return `Nice work. Last time you held ${best} seconds. Try ${best + 5} seconds today.`;
    }
    return `Hold ${target} seconds. Keep your hips level and breathe.`;
  }
  if (!prev) {
    return exercise.bodyweight
      ? "First time on this machine. Use your body weight and find reps you can control."
      : "First time on this machine. Start light and find a weight you can control.";
  }
  const { max } = repRange(exercise.target);
  const weight = workingWeightFrom(prev);
  if (exercise.bodyweight) {
    if (prev.every((set) => Number(set.reps) >= max)) {
      return `Nice work. Last time you hit ${max} reps on every set. Slow the lowering today, or pause at the top.`;
    }
    return `Stay with body weight. Try to add a rep. After every set reaches ${max}, slow the lowering.`;
  }
  if (readyToIncrease(exercise, prev)) {
    return `Time to go up. Last time you hit ${max} reps on every set. Try ${weight + 5} pounds today.`;
  }
  return `Stay at ${weight} pounds. Try to add a rep. Go up in weight after every set reaches ${max}.`;
}

function lastSets(exerciseId) {
  for (let i = state.history.length - 1; i >= 0; i -= 1) {
    const sets = state.history[i].exercises?.[exerciseId];
    if (sets && sets.some((s) => s.weight || s.reps || s.hold)) return sets;
  }
  return null;
}

function formatSets(sets, exercise) {
  return sets
    .filter((s) => s.weight || s.reps || s.hold)
    .map((s) => {
      if (s.hold && !s.weight && !s.reps) return `${s.hold}s hold`;
      if (exercise && exercise.bodyweight) return `${s.reps || 0} reps`;
      return `${s.weight || 0} × ${s.reps || 0}`;
    })
    .join("   ");
}

function heightLabel(inches) {
  const total = Number(inches) || 0;
  if (!total) return "not set";
  return `${Math.floor(total / 12)} ft ${total % 12} in`;
}

function localDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function historyOnDate(date) {
  return state.history.filter((item) => item.date === date);
}

function historySession(item) {
  return {
    dayId: item.dayId,
    startedAt: null,
    exercises: Object.entries(item.exercises || {}).map(([id, sets]) => ({
      id,
      sets: (sets || []).map((set) => ({
        weight: Number(set.weight) || 0,
        reps: Number(set.reps) || 0,
        hold: Number(set.hold) || 0,
        done: true,
      })),
    })),
  };
}

function caloriesForItem(item) {
  const saved = Number(item?.calories?.total) || 0;
  if (saved && item.calories?.formula === CALORIE_FORMULA) return saved;
  if (!profileReady()) return saved;
  const estimate = estimateCalories(historySession(item), item.cardio || emptyCardio());
  return estimate ? estimate.total : saved;
}

function calorieTotal(items) {
  return items.reduce((sum, item) => sum + caloriesForItem(item), 0);
}

function fillMissingCalories() {
  if (!profileReady()) return;
  let changed = false;
  state.history.forEach((item) => {
    if (Number(item.calories?.total) && item.calories?.formula === CALORIE_FORMULA) return;
    const estimate = estimateCalories(historySession(item), item.cardio || emptyCardio());
    if (!estimate) return;
    item.calories = estimate;
    changed = true;
  });
  if (changed) saveState();
}

function todayHistory() {
  return historyOnDate(localDateStamp());
}

function todayCard() {
  const items = todayHistory();
  const total = calorieTotal(items);
  const needsStats = items.length && !profileReady();
  return `
    <button class="card today-card" id="todayCardBtn" type="button">
      <p class="next-label">Today</p>
      <strong>${total} calories</strong>
      <p class="small">${needsStats ? "Workout saved. Add your weight and height below to count calories." : "Tap to see everything you did today."}</p>
    </button>
  `;
}

function historyItemHtml(item) {
  return `
    <div class="history-item">
      <strong>${DAYS[item.dayId]?.name || item.dayId}</strong>
      ${cardioSummary(item.cardio) ? `<p class="small">${cardioSummary(item.cardio)}</p>` : ""}
      ${item.calories ? `<p class="small">Estimated calories: ${item.calories.total}</p>` : ""}
      ${item.note ? `<p class="small">${item.note}</p>` : ""}
      ${item.benchmarks && item.benchmarks.length ? `<p class="small">Benchmarks: ${item.benchmarks.join(", ")}</p>` : ""}
      ${Object.entries(item.exercises || {}).map(([id, sets]) => {
        const found = exerciseDef(id);
        const name = found?.name || id;
        return `<p class="small">${name}: ${formatSets(sets, found)}</p>`;
      }).join("")}
    </div>
  `;
}

function profileReady() {
  return Boolean(state.profile?.weightLb && state.profile?.heightIn);
}

function nextDayId() {
  const order = ["chest", "back", "legs"];
  const last = [...state.history].reverse().find((h) => order.includes(h.dayId));
  if (!last) return "chest";
  return order[(order.indexOf(last.dayId) + 1) % order.length];
}

function followingDayName(dayId) {
  const order = ["chest", "back", "legs"];
  const nextId = order[(order.indexOf(dayId) + 1) % order.length];
  return DAYS[nextId].name;
}

function workingWeightFrom(prev) {
  return (prev || []).reduce((max, set) => Math.max(max, Number(set.weight) || 0), 0);
}

function startWeightFor(ex, prev) {
  const lastWeight = workingWeightFrom(prev);
  if (!lastWeight) return 0;
  return lastWeight + (readyToIncrease(ex, prev) ? 5 : 0);
}

function startRepsFor(prev, index) {
  const working = workingWeightFrom(prev);
  const sameSet = prev[index];
  if (sameSet && Number(sameSet.weight) === working) return Number(sameSet.reps) || 0;
  const workingSet = [...(prev || [])].reverse().find((set) => Number(set.weight) === working);
  return Number(workingSet?.reps) || Number(sameSet?.reps) || 0;
}

function makeSets(ex) {
  const prev = lastSets(ex.id) || [];
  const startWeight = startWeightFor(ex, prev);
  return Array.from({ length: ex.sets }, (_, i) => {
    if (ex.stretch || ex.timed) {
      const lastHold = Number(prev[i]?.hold) || ex.hold || 30;
      const bumpHold = ex.timed && prev.length && prev.every((set) => (Number(set.hold) || 0) >= (ex.hold || 30));
      return { weight: 0, reps: 0, hold: bumpHold ? lastHold + 5 : lastHold, done: false };
    }
    return {
      weight: startWeight,
      reps: startRepsFor(prev, i),
      hold: 0,
      done: false,
    };
  });
}

function isLiftDay(dayId) {
  return ["chest", "back", "legs"].includes(dayId);
}

function isAbsExercise(exercise) {
  return DAYS.abs.exercises.some((item) => item.id === exercise?.id);
}

function canOfferAbs(session) {
  return Boolean(session && ["chest", "back"].includes(session.dayId) && !session.withAbs);
}

function canOfferStretch(session) {
  return Boolean(session && isLiftDay(session.dayId) && !session.withStretch);
}

function startWorkout(dayId, withAbs, withStretch) {
  const day = DAYS[dayId];
  const exercises = day.exercises.map((ex) => ({ id: ex.id, sets: makeSets(ex) }));
  if (withAbs && dayId !== "abs" && dayId !== "stretch") {
    DAYS.abs.exercises.forEach((ex) => {
      exercises.push({ id: ex.id, sets: makeSets(ex) });
    });
  }
  if (withStretch && dayId !== "stretch") {
    DAYS.stretch.exercises.forEach((ex) => {
      exercises.push({ id: ex.id, sets: makeSets(ex) });
    });
  }
  const liftDay = isLiftDay(dayId);
  state.current = {
    dayId,
    withAbs: Boolean(withAbs),
    withStretch: Boolean(withStretch),
    startedAt: new Date().toISOString(),
    index: 0,
    setIndex: 0,
    cardio: { ...emptyCardio(), type: "mix" },
    cardioLogged: !liftDay,
    exercises,
  };
  saveState();
  view = { name: liftDay ? "cardio" : "workout" };
  render();
}

function startTreadmill() {
  state.current = {
    dayId: "treadmill",
    withAbs: false,
    withStretch: false,
    startedAt: new Date().toISOString(),
    index: 0,
    setIndex: 0,
    cardio: { ...emptyCardio(), type: "mix" },
    cardioLogged: false,
    exercises: [],
  };
  saveState();
  view = { name: "cardio" };
  render();
}

function dayPlan(session) {
  const day = DAYS[session.dayId];
  if (!day) return [];
  const list = day.exercises.slice();
  if (session.withAbs && session.dayId !== "abs") list.push(...DAYS.abs.exercises);
  if (session.withStretch && session.dayId !== "stretch") list.push(...DAYS.stretch.exercises);
  return list;
}

function currentPlan() {
  const session = state.current;
  const defs = Object.fromEntries(dayPlan(session).map((ex) => [ex.id, ex]));
  return (session.exercises || []).map((item) => defs[item.id]).filter(Boolean);
}

function firstOpenSet(log) {
  const index = (log.sets || []).findIndex((set) => !set.done);
  return index === -1 ? Math.max(0, (log.sets || []).length - 1) : index;
}

function syncCurrentPlan(session) {
  if (!session) return session;
  const plan = dayPlan(session);
  const planIds = new Set(plan.map((ex) => ex.id));
  const kept = (session.exercises || []).filter((ex) => planIds.has(ex.id));
  const keptIds = new Set(kept.map((ex) => ex.id));
  plan.forEach((ex) => {
    if (keptIds.has(ex.id)) return;
    const prev = lastSets(ex.id) || [];
    kept.push({
      id: ex.id,
      sets: makeSets(ex),
    });
  });
  session.exercises = kept;
  if (session.index >= session.exercises.length) session.index = Math.max(0, session.exercises.length - 1);
  return session;
}

function machineDone(log) {
  return Boolean(log && log.sets && log.sets.length && log.sets.every((set) => set.done));
}

function skipMachineForLater() {
  const session = state.current;
  if (!session || session.index >= session.exercises.length - 1) return;
  const [moved] = session.exercises.splice(session.index, 1);
  moved.later = true;
  session.exercises.push(moved);
  session.setIndex = firstOpenSet(session.exercises[session.index]);
  saveState();
  render();
}

function goNextBySwipe() {
  const session = state.current;
  if (!session) return;
  const log = session.exercises[session.index];
  if (session.index >= session.exercises.length - 1) {
    if (machineDone(log)) finishOrAskAddons();
    return;
  }
  if (!machineDone(log)) {
    skipMachineForLater();
    return;
  }
  session.index += 1;
  session.setIndex = firstOpenSet(session.exercises[session.index]);
  saveState();
  render();
}

function goPrevBySwipe() {
  const session = state.current;
  if (!session || session.index === 0) return;
  session.index -= 1;
  session.setIndex = firstOpenSet(session.exercises[session.index]);
  saveState();
  render();
}

function openWrapUp() {
  if (!state.current) return;
  stopTimer();
  finishWorkout();
}

function copySetForward(log, fromIndex) {
  const from = log.sets[fromIndex];
  if (!from) return;
  const weight = Number(from.weight) || 0;
  const reps = Number(from.reps) || 0;
  for (let i = fromIndex + 1; i < log.sets.length; i += 1) {
    if (log.sets[i].done) continue;
    log.sets[i].weight = weight;
    if (reps) log.sets[i].reps = reps;
  }
}

function addAddonToSession(kind) {
  const session = state.current;
  if (!session) return;
  if (kind === "abs") session.withAbs = true;
  if (kind === "stretch") session.withStretch = true;
  syncCurrentPlan(session);
  const plan = currentPlan();
  const nextIndex = plan.findIndex((exercise, i) => {
    if (machineDone(session.exercises[i])) return false;
    return kind === "abs" ? isAbsExercise(exercise) : Boolean(exercise.stretch);
  });
  session.index = nextIndex === -1 ? Math.max(0, plan.length - 1) : nextIndex;
  session.setIndex = firstOpenSet(session.exercises[session.index]);
  saveState();
  view = { name: "workout" };
  render();
}

function finishOrAskAddons() {
  const session = state.current;
  if (!session) return;
  const plan = currentPlan();
  if (session.index < plan.length - 1) {
    session.index += 1;
    session.setIndex = firstOpenSet(session.exercises[session.index]);
    saveState();
    view = { name: "workout" };
    render();
    return;
  }
  if (canOfferAbs(session) || canOfferStretch(session)) {
    saveState();
    view = { name: "afterLift" };
    render();
    return;
  }
  openWrapUp();
}

function readTypedCardio() {
  const session = state.current;
  if (!session) return;
  if (!session.cardio) session.cardio = emptyCardio();
  const minInput = document.getElementById("cardioMinutesInput");
  const mileInput = document.getElementById("cardioMilesInput");
  if (!minInput || !mileInput) return;
  const minutes = Number(minInput.value);
  const miles = Number(mileInput.value);
  session.cardio.minutes = Number.isFinite(minutes) ? Math.max(0, Math.round(minutes)) : 0;
  session.cardio.miles = Number.isFinite(miles) ? Math.max(0, Number(miles.toFixed(2))) : 0;
}

function saveCardioAndContinue() {
  const session = state.current;
  if (!session) return;
  readTypedCardio();
  if (!session.cardio) session.cardio = emptyCardio();
  const cardio = session.cardio;
  const totals = cardioTotals(cardio);
  cardio.minutes = totals.minutes;
  cardio.miles = totals.miles;
  if (cardio.type === "mix") {
    const parts = mixParts(cardio);
    cardio.walkMinutes = parts.walkMinutes;
    cardio.walkMiles = parts.walkMiles;
    cardio.runMinutes = parts.runMinutes;
    cardio.runMiles = parts.runMiles;
  }
  session.cardioLogged = true;
  saveState();
  if (session.dayId === "treadmill") {
    finishWorkout();
    return;
  }
  view = { name: "workout" };
  render();
}

function weightKg() {
  return (Number(state.profile?.weightLb) || 0) / 2.20462;
}

const RETIRED_EXERCISES = {
  "lateral-raise": { id: "lateral-raise", name: "Lateral Raise" },
};

function exerciseDef(id) {
  return Object.values(DAYS).flatMap((day) => day.exercises).find((exercise) => exercise.id === id)
    || RETIRED_EXERCISES[id];
}

function romScale() {
  const height = Number(state.profile?.heightIn) || DEFAULT_HEIGHT_IN;
  return Math.min(1.08, Math.max(0.92, height / 69));
}

const MOVE = {
  "chest-press": { rom: 0.45, body: 0.12 },
  "incline-press": { rom: 0.42, body: 0.12 },
  "pec-deck": { rom: 0.5, body: 0.1 },
  "bicep-curl": { rom: 0.35, body: 0.08 },
  "cable-curl": { rom: 0.35, body: 0.08 },
  "lat-pulldown": { rom: 0.55, body: 0.12 },
  "tricep-press": { rom: 0.4, body: 0.08 },
  "seated-row": { rom: 0.45, body: 0.12 },
  "rope-pushdown": { rom: 0.4, body: 0.08 },
  "back-extension": { rom: 0.3, body: 0.45 },
  "leg-press": { rom: 0.4, body: 0.35 },
  "shoulder-press": { rom: 0.45, body: 0.12 },
  "leg-extension": { rom: 0.4, body: 0.12 },
  "lateral-raise": { rom: 0.4, body: 0.08 },
  "leg-curl": { rom: 0.35, body: 0.12 },
  "rear-delt": { rom: 0.45, body: 0.1 },
  "calf-raise": { rom: 0.12, body: 0.7 },
  "ab-crunch": { rom: 0.25, body: 0.25 },
  "knee-raise": { rom: 0.4, body: 0.35 },
  plank: { rom: 0.05, body: 0.45 },
};

function emptyCardio() {
  return {
    type: "walk",
    minutes: 0,
    miles: 0,
    walkMinutes: 0,
    walkMiles: 0,
    runMinutes: 0,
    runMiles: 0,
  };
}

const MIX_WALK_MPH = 4.2;
const MIX_RUN_MPH = 60 / 11;

function mixParts(cardio) {
  const savedWalk = Number(cardio?.walkMinutes) || 0;
  const savedRun = Number(cardio?.runMinutes) || 0;
  if (savedWalk || savedRun) {
    return {
      walkMinutes: savedWalk,
      walkMiles: Number(cardio.walkMiles) || 0,
      runMinutes: savedRun,
      runMiles: Number(cardio.runMiles) || 0,
    };
  }
  const minutes = Number(cardio?.minutes) || 0;
  const miles = Number(cardio?.miles) || 0;
  const walkMinutes = minutes / 2;
  const runMinutes = minutes / 2;
  if (miles > 0) {
    const walkShare = MIX_WALK_MPH / (MIX_WALK_MPH + MIX_RUN_MPH);
    const walkMiles = miles * walkShare;
    return { walkMinutes, walkMiles, runMinutes, runMiles: miles - walkMiles };
  }
  return {
    walkMinutes,
    walkMiles: MIX_WALK_MPH * walkMinutes / 60,
    runMinutes,
    runMiles: MIX_RUN_MPH * runMinutes / 60,
  };
}

function cardioTotals(cardio) {
  if (!cardio) return { minutes: 0, miles: 0 };
  if (cardio.type === "mix") {
    const parts = mixParts(cardio);
    const minutes = Number(cardio.minutes) || (parts.walkMinutes + parts.runMinutes);
    const miles = Number(cardio.miles) || (parts.walkMiles + parts.runMiles);
    return {
      minutes,
      miles: Number(miles.toFixed(2)),
    };
  }
  return {
    minutes: Number(cardio.minutes) || 0,
    miles: Number(cardio.miles) || 0,
  };
}

function cardioSummary(cardio) {
  const totals = cardioTotals(cardio);
  if (!totals.minutes) return "";
  if (cardio.type === "mix") return `Mix: ${totals.minutes} min · ${totals.miles || 0} miles`;
  return `${cardio.type === "run" ? "Run" : "Walk"}: ${totals.minutes} min · ${totals.miles || 0} miles`;
}

function cardioKcal(type, minutes, miles, kg) {
  if (!minutes || !kg) return 0;
  const hours = minutes / 60;
  const mph = miles > 0 ? miles / hours : (type === "run" ? 6 : 3);
  const metersPerMin = mph * 26.8224;
  const vo2 = type === "run"
    ? (0.2 * metersPerMin + 3.5)
    : (0.1 * metersPerMin + 3.5);
  const netVo2 = Math.max(0, vo2 - 3.5);
  return Math.round((netVo2 * kg / 1000) * 5 * minutes);
}

function metKcal(met, kg, minutes) {
  if (!minutes || !kg) return 0;
  return Math.max(0, met - 1) * 3.5 * kg / 200 * minutes;
}

function setWorkMet(machineLb, bodyLb, bodyweight) {
  if (bodyweight) return 4.0;
  const relative = bodyLb ? machineLb / bodyLb : 0;
  return Math.min(6.0, 3.5 + relative * 3);
}

function mechanicalKcal(machineLb, bodyLb, bodyFrac, rom, scale, reps) {
  const massKg = (machineLb + bodyLb * bodyFrac) / 2.20462;
  const meters = rom * scale;
  const joules = massKg * 9.8 * meters * reps;
  return joules / 4184 / 0.22;
}

function cardioCalories(cardio, kg) {
  if (!cardio || !kg) return 0;
  if (cardio.type === "mix") {
    const parts = mixParts(cardio);
    return cardioKcal("walk", parts.walkMinutes, parts.walkMiles, kg)
      + cardioKcal("run", parts.runMinutes, parts.runMiles, kg);
  }
  return cardioKcal(cardio.type, Number(cardio.minutes) || 0, Number(cardio.miles) || 0, kg);
}

function estimateCalories(session, cardio) {
  const kg = weightKg();
  const bodyLb = Number(state.profile?.weightLb) || 0;
  if (!kg || !bodyLb) return null;
  const scale = romScale();
  let workKcal = 0;
  let restKcal = 0;
  let stretchKcal = 0;
  let loadKcal = 0;
  let workSeconds = 0;
  let restSeconds = 0;
  let stretchSeconds = 0;
  let machinesWorked = 0;
  (session.exercises || []).forEach((log) => {
    const def = exerciseDef(log.id) || {};
    const doneSets = (log.sets || []).filter((set) => set.done);
    if (!doneSets.length) return;
    if (def.stretch || def.timed) {
      machinesWorked += 1;
      doneSets.forEach((set) => {
        const hold = Number(set.hold) || def.hold || 30;
        stretchSeconds += hold;
        stretchKcal += metKcal(def.timed ? 3.0 : 2.3, kg, hold / 60);
      });
      return;
    }
    const move = MOVE[log.id] || { rom: 0.4, body: 0.12 };
    let usedMachine = false;
    doneSets.forEach((set, index) => {
      const reps = Number(set.reps) || 0;
      if (!reps) return;
      usedMachine = true;
      const machineLb = def.bodyweight ? 0 : (Number(set.weight) || 0);
      const setSeconds = reps * 4;
      workSeconds += setSeconds;
      workKcal += metKcal(setWorkMet(machineLb, bodyLb, Boolean(def.bodyweight)), kg, setSeconds / 60);
      loadKcal += mechanicalKcal(machineLb, bodyLb, move.body, move.rom, scale, reps);
      if (index < doneSets.length - 1) {
        const rest = Number(def.rest) || 60;
        restSeconds += rest;
        restKcal += metKcal(1.8, kg, rest / 60);
      }
    });
    if (usedMachine) machinesWorked += 1;
  });
  const transitionSeconds = Math.max(0, machinesWorked - 1) * 75;
  const transitionKcal = metKcal(2.5, kg, transitionSeconds / 60);
  const hasLiftWork = workSeconds + restSeconds + stretchSeconds > 0;
  const liftMinutes = hasLiftWork ? (workSeconds + restSeconds + stretchSeconds + transitionSeconds) / 60 : 0;
  const liftCals = hasLiftWork ? Math.round(workKcal + restKcal + stretchKcal + transitionKcal + loadKcal) : 0;
  const cardioCals = cardioCalories(cardio, kg);
  return {
    liftMinutes: Math.round(liftMinutes),
    liftCals,
    cardioCals,
    total: liftCals + cardioCals,
    formula: CALORIE_FORMULA,
  };
}

function bestWeight(sets) {
  if (!sets || !sets.length) return 0;
  return Math.max(...sets.map((set) => Number(set.weight) || 0));
}

function previousBest(exerciseId) {
  let best = 0;
  state.history.forEach((item) => {
    best = Math.max(best, bestWeight(item.exercises?.[exerciseId]));
  });
  return best;
}

function newBenchmarks(exercises, dayId) {
  const hits = [];
  Object.entries(BENCHMARKS).forEach(([id, marks]) => {
    const now = bestWeight(exercises[id]);
    const before = previousBest(id);
    const name = Object.values(DAYS).flatMap((day) => day.exercises).find((ex) => ex.id === id)?.name || id;
    marks.forEach((mark) => {
      if (now >= mark && before < mark) hits.push(`${name}: ${mark} lb`);
    });
  });
  if (["chest", "back", "legs"].includes(dayId)) {
    const count = state.history.filter((item) => ["chest", "back", "legs"].includes(item.dayId)).length + 1;
    if (WORKOUT_MARKS.includes(count)) hits.push(`${count} strength workout${count === 1 ? "" : "s"} finished`);
  }
  return hits;
}

function finishWorkout() {
  const session = state.current;
  if (!session) return;
  if (!Array.isArray(session.exercises)) session.exercises = [];
  const exercises = {};
  session.exercises.forEach((ex) => {
    exercises[ex.id] = ex.sets.map((s) => ({
      weight: Number(s.weight) || 0,
      reps: Number(s.reps) || 0,
      hold: Number(s.hold) || 0,
    }));
  });
  const cardio = session.cardio || emptyCardio();
  const calories = estimateCalories(session, cardio);
  const benchmarks = newBenchmarks(exercises, session.dayId);
  state.history.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date: localDateStamp(),
    dayId: session.dayId,
    withAbs: session.withAbs,
    withStretch: session.withStretch,
    cardio,
    calories,
    benchmarks,
    exercises,
  });
  const dayId = session.dayId;
  state.current = null;
  saveState();
  stopTimer();
  view = { name: "done", dayId, calories, benchmarks, cardio, todayCalories: calorieTotal(todayHistory()) };
  render();
}

function formatRest(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function showRestTime() {
  timerText.textContent = formatRest(Math.max(0, restLeft));
}

function saveRest() {
  if (!restEndsAt) {
    localStorage.removeItem(REST_KEY);
    return;
  }
  localStorage.setItem(REST_KEY, JSON.stringify({ endsAt: restEndsAt, label: restName, kind: timerKind }));
}

function showTimerChrome() {
  timerLabel.textContent = timerKind === "hold"
    ? (restName ? `Hold · ${restName}` : "Hold")
    : (restName ? `Rest · ${restName}` : "Rest");
  timerSkip.textContent = timerKind === "hold" ? "Stop" : "Skip rest";
  timerPlus.textContent = timerKind === "hold" ? "+5 sec" : "+15 sec";
}

function tickRest() {
  if (!restEndsAt) return;
  restLeft = Math.ceil((restEndsAt - Date.now()) / 1000);
  if (restLeft <= 0) {
    if (timerKind === "hold") completeHoldTimer();
    else stopTimer();
    return;
  }
  timerBar.classList.remove("hidden");
  showTimerChrome();
  showRestTime();
}

function startTimer(seconds, label, kind = "rest") {
  if (timerId) clearInterval(timerId);
  restEndsAt = Date.now() + Math.max(0, seconds) * 1000;
  restName = label || "";
  timerKind = kind;
  restLeft = seconds;
  timerBar.classList.remove("hidden");
  showTimerChrome();
  showRestTime();
  saveRest();
  timerId = setInterval(tickRest, 250);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
  restEndsAt = 0;
  restLeft = 0;
  restName = "";
  timerKind = "rest";
  saveRest();
  timerBar.classList.add("hidden");
  timerSkip.textContent = "Skip rest";
  timerPlus.textContent = "+15 sec";
}

function restoreRest() {
  try {
    const saved = JSON.parse(localStorage.getItem(REST_KEY) || "null");
    if (!saved || !saved.endsAt) return;
    restEndsAt = Number(saved.endsAt) || 0;
    restName = saved.label || "";
    timerKind = saved.kind === "hold" ? "hold" : "rest";
    if (restEndsAt <= Date.now()) {
      if (timerKind === "hold") completeHoldTimer();
      else stopTimer();
      return;
    }
    tickRest();
    timerId = setInterval(tickRest, 250);
  } catch (err) {}
}

function completeCurrentSet() {
  const session = state.current;
  if (!session) return;
  const plan = currentPlan();
  const exercise = plan[session.index];
  const log = session.exercises[session.index];
  const set = log?.sets?.[session.setIndex];
  if (!exercise || !log || !set || set.done) return;
  const lastSet = session.setIndex === log.sets.length - 1;
  set.done = true;
  startTimer(exercise.rest, exercise.name);
  if (!lastSet) {
    copySetForward(log, session.setIndex);
    session.setIndex += 1;
    saveState();
    render();
    return;
  }
  finishOrAskAddons();
}

function completeHoldTimer() {
  stopTimer();
  completeCurrentSet();
}

function sessionTop(exercise, sets) {
  if (exercise.timed || exercise.stretch) {
    return Math.max(...sets.map((set) => Number(set.hold) || 0));
  }
  if (exercise.bodyweight) {
    return Math.max(...sets.map((set) => Number(set.reps) || 0));
  }
  return Math.max(...sets.map((set) => Number(set.weight) || 0));
}

function progressUnit(exercise) {
  if (exercise.timed || exercise.stretch) return "seconds";
  if (exercise.bodyweight) return "reps";
  return "lb";
}

const GRAPH_COLORS = ["#2f9e44", "#2f6fed", "#e0a100", "#8b5cf6", "#e03131", "#0c8599"];

function rangeStartDate(range) {
  const start = new Date();
  const days = range === "1M" ? 31 : range === "3M" ? 92 : range === "6M" ? 183 : 366;
  start.setDate(start.getDate() - days);
  return localDateStamp(start);
}

function sessionsForDay(dayId) {
  const day = DAYS[dayId];
  const exerciseIds = (day?.exercises || []).map((exercise) => exercise.id);
  const start = rangeStartDate(graphRange);
  return state.history
    .filter((item) => {
      if (String(item.date) < start) return false;
      if (item.dayId === dayId) return true;
      if (dayId === "treadmill") return Number(item.cardio?.miles) > 0;
      if (dayId === "abs") {
        return exerciseIds.some((id) => item.exercises?.[id]?.some((set) => set.weight || set.reps || set.hold));
      }
      return false;
    })
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

function shortDate(date) {
  const parts = String(date || "").split("-");
  if (parts.length < 3) return String(date || "");
  return `${Number(parts[1])}/${Number(parts[2])}`;
}

function graphNumber(value) {
  const number = Number(value) || 0;
  return Number.isInteger(number) ? String(number) : String(Math.round(number * 10) / 10);
}

function niceGraphMax(max) {
  const value = Math.max(1, Number(max) || 0);
  if (value <= 8) return 8;
  if (value <= 20) return 20;
  const step = value <= 80 ? 20 : 40;
  return Math.ceil(value / step) * step;
}

function percentLabel(first, last) {
  if (!first) return "";
  const pct = Math.round(((last - first) / first) * 100);
  if (pct > 0) return `+${pct}%`;
  return `${pct}%`;
}

function dayChartHtml(dayId, title, unit, sessions, series) {
  const visible = series.filter((item) => item.points.some(Boolean));
  if (!visible.length) return "";
  const width = 320;
  const height = 220;
  const padL = 36;
  const padR = 14;
  const padT = 18;
  const padB = 32;
  const values = visible.flatMap((item) => item.points.filter(Boolean).map((point) => point.value));
  const max = niceGraphMax(Math.max(...values));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((part) => Math.round(max * part));
  const xFor = (index) => padL + (sessions.length === 1 ? (width - padL - padR) / 2 : (index * (width - padL - padR)) / (sessions.length - 1));
  const yFor = (value) => padT + (1 - value / max) * (height - padT - padB);
  const grid = ticks.map((tick) => {
    const y = yFor(tick);
    return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e3ddd0" stroke-width="1"></line><text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7066">${graphNumber(tick)}</text>`;
  }).join("");
  const labelIndexes = sessions.length <= 4
    ? sessions.map((_, index) => index)
    : [0, Math.round((sessions.length - 1) / 2), sessions.length - 1];
  const dateLabels = [...new Set(labelIndexes)].map((index) => {
    const anchor = index === 0 ? "start" : index === sessions.length - 1 ? "end" : "middle";
    return `<text x="${xFor(index)}" y="${height - 8}" text-anchor="${anchor}" font-size="11" fill="#6b7066">${shortDate(sessions[index].date)}</text>`;
  }).join("");
  const lines = visible.map((item) => {
    if (hiddenGraphLines.has(item.id)) return "";
    const coords = item.points
      .map((point, index) => (point ? `${xFor(index)},${yFor(point.value)}` : null))
      .filter(Boolean);
    const dots = item.points.map((point, index) => {
      if (!point) return "";
      return `<circle class="graph-dot" data-day="${dayId}" data-tip="${point.tip}" cx="${xFor(index)}" cy="${yFor(point.value)}" r="6" fill="${item.color}"></circle>`;
    }).join("");
    const line = coords.length > 1
      ? `<polyline fill="none" stroke="${item.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(" ")}"></polyline>`
      : "";
    return `${line}${dots}`;
  }).join("");
  const legend = visible.map((item) => {
    const points = item.points.filter(Boolean);
    const first = points[0];
    const last = points[points.length - 1];
    const hidden = hiddenGraphLines.has(item.id) ? " off" : "";
    return `
      <button type="button" class="graph-legend-btn${hidden}" data-line="${item.id}">
        <span style="background:${item.color}"></span>
        <strong>${item.name}</strong>
        <em>${graphNumber(first.value)} → ${graphNumber(last.value)} ${item.unit} ${percentLabel(first.value, last.value)}</em>
      </button>
    `;
  }).join("");
  return `
    <div class="history-item">
      <strong>${title}</strong>
      <p class="small">${unit}</p>
      <svg class="progress-graph day-graph" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} progress">
        ${grid}
        ${dateLabels}
        ${lines}
      </svg>
      ${graphTip && graphTipDay === dayId ? `<p class="graph-tip">${graphTip}</p>` : ""}
      <div class="graph-legend-list">${legend}</div>
    </div>
  `;
}

function dayGraphHtml(dayId) {
  const day = DAYS[dayId];
  if (!day) return "";
  const sessions = sessionsForDay(dayId);
  if (!sessions.length) return "";
  if (dayId === "treadmill") {
    return dayChartHtml(dayId, "Treadmill", "miles", sessions, [{
      id: "treadmill:miles",
      name: "Distance",
      unit: "miles",
      color: GRAPH_COLORS[0],
      points: sessions.map((item) => {
        const miles = Number(item.cardio?.miles) || 0;
        return {
          date: item.date,
          value: miles,
          tip: `${item.date} · ${graphNumber(miles)} miles`,
        };
      }),
    }]);
  }
  const series = (day.exercises || [])
    .filter((exercise) => !exercise.stretch)
    .map((exercise, index) => ({
      id: `${dayId}:${exercise.id}`,
      name: exercise.name,
      unit: progressUnit(exercise),
      color: GRAPH_COLORS[index % GRAPH_COLORS.length],
      points: sessions.map((item) => {
        const sets = item.exercises?.[exercise.id];
        if (!sets || !sets.some((set) => set.weight || set.reps || set.hold)) return null;
        const value = sessionTop(exercise, sets);
        return {
          date: item.date,
          value,
          tip: `${item.date} · ${exercise.name} · ${graphNumber(value)} ${progressUnit(exercise)} · ${formatSets(sets, exercise)}`,
        };
      }),
    }))
    .filter((item) => item.points.some(Boolean));
  if (!series.length) return "";
  const units = [...new Set(series.map((item) => item.unit))];
  return units.map((unit) => {
    const group = series.filter((item) => item.unit === unit);
    const title = units.length > 1 ? `${day.name}` : day.name;
    const unitLabel = unit === "lb" ? "lbs" : unit;
    return dayChartHtml(dayId, title, unitLabel, sessions, group);
  }).join("");
}

function dayGraphsHtml() {
  const ranges = ["1M", "3M", "6M", "1Y"].map((range) => `
    <button type="button" class="graph-range${graphRange === range ? " active" : ""}" data-range="${range}">${range}</button>
  `).join("");
  const graphs = ["chest", "back", "legs"].map((dayId) => dayGraphHtml(dayId)).filter(Boolean);
  return `
    <div class="graph-ranges">${ranges}</div>
    <p class="small">Tap a machine to hide its line. Tap a dot to see the sets.</p>
    ${graphs.length ? graphs.join("") : `<p class="small">No workouts in this time range yet.</p>`}
  `;
}

function bindGraphControls() {
  const rerender = () => {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  };
  document.querySelectorAll(".graph-range").forEach((button) => {
    button.onclick = () => {
      graphRange = button.dataset.range;
      graphTip = "";
      graphTipDay = "";
      rerender();
    };
  });
  document.querySelectorAll(".graph-legend-btn").forEach((button) => {
    button.onclick = () => {
      const id = button.dataset.line;
      if (hiddenGraphLines.has(id)) hiddenGraphLines.delete(id);
      else hiddenGraphLines.add(id);
      rerender();
    };
  });
  document.querySelectorAll(".graph-dot").forEach((dot) => {
    dot.onclick = () => {
      graphTip = dot.dataset.tip || "";
      graphTipDay = dot.dataset.day || "";
      rerender();
      document.querySelector(".graph-tip")?.scrollIntoView({ block: "center" });
    };
  });
}

function progressHtml() {
  const exercises = Object.values(DAYS).flatMap((day) => day.exercises);
  const rows = exercises.map((exercise) => {
    const sessions = state.history
      .map((item) => ({ date: item.date, sets: item.exercises?.[exercise.id] }))
      .filter((item) => item.sets && item.sets.some((set) => set.weight || set.reps || set.hold));
    if (!sessions.length) return "";
    const first = sessions[0];
    const last = sessions[sessions.length - 1];
    const unit = progressUnit(exercise);
    const firstTop = sessionTop(exercise, first.sets);
    const lastTop = sessionTop(exercise, last.sets);
    const best = Math.max(...sessions.map((item) => sessionTop(exercise, item.sets)));
    const started = sessions.length > 1
      ? `<p class="small">Started: ${firstTop} ${unit} on ${first.date}</p>`
      : "";
    return `
      <div class="history-item">
        <strong>${exercise.name}</strong>
        ${started}
        <p class="small">Now: ${lastTop} ${unit} on ${last.date}</p>
        <p class="small">Best: ${best} ${unit}</p>
        <p class="small">Last: ${formatSets(last.sets, exercise)}</p>
      </div>
    `;
  }).filter(Boolean);
  if (!rows.length) return `<p class="small">Finish a workout to start your progress list.</p>`;
  return rows.join("");
}

function profileCard() {
  const weight = Number(state.profile.weightLb) || 0;
  const height = Number(state.profile.heightIn) || 0;
  const feet = height ? Math.floor(height / 12) : "";
  const inches = height ? height % 12 : "";
  return `
    <div class="card">
      <strong>Your stats</strong>
      <p class="small">Set these once. They stay until you change them.</p>
      <div class="stepper">
        <button type="button" id="profileWeightDown">−</button>
        <div class="value">
          <input id="profileWeightInput" type="number" inputmode="numeric" min="80" max="400" value="${weight || ""}" placeholder="200" />
          <span>pounds</span>
        </div>
        <button type="button" id="profileWeightUp">+</button>
      </div>
      <div class="stepper height-stepper">
        <button type="button" id="profileHeightDown">−</button>
        <div class="value height-value">
          <input id="profileFeetInput" type="number" inputmode="numeric" min="4" max="7" value="${feet}" placeholder="6" />
          <span>ft</span>
          <input id="profileInchesInput" type="number" inputmode="numeric" min="0" max="11" value="${inches}" placeholder="0" />
          <span>in</span>
        </div>
        <button type="button" id="profileHeightUp">+</button>
      </div>
    </div>
  `;
}

function bindProfileCard() {
  const bump = (field, amount, min, max) => {
    const current = Number(state.profile[field]) || (field === "weightLb" ? DEFAULT_WEIGHT_LB : DEFAULT_HEIGHT_IN);
    state.profile[field] = Math.min(max, Math.max(min, current + amount));
    fillMissingCalories();
    saveState();
    render();
  };
  const saveTypedProfile = () => {
    const weight = Number(document.getElementById("profileWeightInput").value);
    const feet = Number(document.getElementById("profileFeetInput").value);
    const inches = Number(document.getElementById("profileInchesInput").value);
    if (weight) state.profile.weightLb = Math.min(400, Math.max(80, Math.round(weight)));
    if (feet || inches) {
      const total = (feet || 0) * 12 + (inches || 0);
      if (total) state.profile.heightIn = Math.min(84, Math.max(48, Math.round(total)));
    }
    fillMissingCalories();
    saveState();
    render();
  };
  document.getElementById("profileWeightDown").onclick = () => bump("weightLb", -5, 80, 400);
  document.getElementById("profileWeightUp").onclick = () => bump("weightLb", 5, 80, 400);
  document.getElementById("profileHeightDown").onclick = () => bump("heightIn", -1, 48, 84);
  document.getElementById("profileHeightUp").onclick = () => bump("heightIn", 1, 48, 84);
  ["profileWeightInput", "profileFeetInput", "profileInchesInput"].forEach((id) => {
    const input = document.getElementById(id);
    input.onchange = saveTypedProfile;
    input.onblur = saveTypedProfile;
  });
}

function renderHome() {
  const next = DAYS[nextDayId()];
  const last = state.history[state.history.length - 1];
  app.innerHTML = `
    ${saveFailed ? `<div class="card"><p class="small">This workout could not be saved on the phone. Close the app and open it again.</p></div>` : ""}
    ${state.current ? `<button class="primary" id="resumeBtn" type="button">Continue today’s workout</button>` : ""}
    ${todayCard()}
    <div class="next-block">
      <p class="next-label">Next workout</p>
      <button class="day next-day" data-start="${next.id}" type="button">
        <strong>${next.name}</strong>
        <span>${next.blurb}</span>
        <span class="small">After this, next time is ${followingDayName(next.id)}. This keeps rotating even if you skip a week.</span>
      </button>
    </div>
    <div class="split" role="separator"></div>
    <p class="lead">Or pick a different day</p>
    ${Object.values(DAYS).filter((day) => day.id !== "abs" && day.id !== "stretch" && day.id !== "treadmill" && day.id !== next.id).map((day) => `
      <button class="day" data-start="${day.id}" type="button">
        <strong>${day.name}</strong>
        <span>${day.blurb}</span>
      </button>
    `).join("")}
    <button class="day" data-start="abs" type="button">
      <strong>Abs Finisher</strong>
      <span>${DAYS.abs.blurb}</span>
    </button>
    <button class="day" data-start="stretch" type="button">
      <strong>Stretch</strong>
      <span>${DAYS.stretch.blurb}</span>
    </button>
    <button class="day" id="treadmillBtn" type="button">
      <strong>Treadmill</strong>
      <span>Log a walk, run, or mix. Use this if you only did cardio.</span>
    </button>
    <button class="secondary" id="nextStretchBtn" type="button">${next.name}, then Stretch</button>
    ${next.id !== "chest" ? `<button class="secondary" id="chestAbsBtn" type="button">Chest + Biceps, then Abs</button>` : ""}
    ${next.id !== "back" ? `<button class="secondary" id="backAbsBtn" type="button">Back + Triceps, then Abs</button>` : ""}
    ${profileCard()}
    <div class="card">
      <p class="small">${last ? `Last saved: ${DAYS[last.dayId]?.name || last.dayId} on ${last.date}` : "No workouts saved yet."}</p>
      <p class="small">The app will tell you when it is time to add weight.</p>
      <p class="small">Tap History to see your progress and benchmarks.</p>
    </div>
  `;
  const resume = document.getElementById("resumeBtn");
  if (resume) resume.onclick = () => {
    const session = state.current;
    const startedLifts = (session?.exercises || []).some((ex) => (ex.sets || []).some((set) => set.done));
    const stillOnTreadmill = session && (session.dayId === "treadmill" || (isLiftDay(session.dayId) && !session.cardioLogged && !startedLifts));
    view = { name: stillOnTreadmill ? "cardio" : "workout" };
    render();
  };
  app.querySelectorAll("[data-start]").forEach((btn) => {
    btn.onclick = () => {
      const dayId = btn.getAttribute("data-start");
      startWorkout(dayId, false, false);
    };
  });
  document.getElementById("treadmillBtn").onclick = () => startTreadmill();
  document.getElementById("nextStretchBtn").onclick = () => startWorkout(next.id, false, true);
  const chestAbsBtn = document.getElementById("chestAbsBtn");
  const backAbsBtn = document.getElementById("backAbsBtn");
  if (chestAbsBtn) chestAbsBtn.onclick = () => startWorkout("chest", true, false);
  if (backAbsBtn) backAbsBtn.onclick = () => startWorkout("back", true, false);
  bindProfileCard();
  document.getElementById("todayCardBtn").onclick = () => {
    view = { name: "today" };
    render();
  };
}

function renderWorkout() {
  const session = syncCurrentPlan(state.current);
  if (!session) {
    view = { name: "home" };
    renderHome();
    return;
  }
  const plan = currentPlan();
  if (!plan.length) {
    if (session.dayId === "treadmill") {
      view = { name: "cardio" };
      renderWrapUp();
    } else {
      view = { name: "home" };
      renderHome();
    }
    return;
  }
  const exercise = plan[session.index];
  const log = session.exercises[session.index];
  const prev = lastSets(exercise.id);
  if (session.setIndex == null) session.setIndex = 0;
  const set = log.sets[session.setIndex];
  const lastSet = session.setIndex === log.sets.length - 1;
  const stretch = Boolean(exercise.stretch);
  const timed = Boolean(exercise.timed);
  const holdMode = stretch || timed;
  app.innerHTML = `
    <p class="small">${DAYS[session.dayId].name} · ${stretch ? "Stretch" : timed ? "Hold" : "Machine"} ${session.index + 1} of ${plan.length}</p>
    <div class="progress"><div style="width:${((session.index + 1) / plan.length) * 100}%"></div></div>
    <div class="exercise">
      ${log.later ? `<p class="later-note">You skipped this earlier. Do it now.</p>` : ""}
      <h2>${exercise.name}</h2>
      <p class="meta">${exercise.machine} · ${exercise.target}</p>
      <p class="rest-hint">${stretch ? "Move slow. Do not force the stretch." : timed ? "Start the timer, then hold until it ends." : `Rest ${exercise.rest} seconds after each set.`}</p>
      ${exercise.photo ? `<img class="machine-photo" src="${exercise.photo}" alt="${exercise.machine} machine" />` : ""}
      <p class="hint">${exercise.how}</p>
      ${exercise.video ? `<a class="video-link" href="${exercise.video}" target="_blank" rel="noopener">Watch this machine in the Planet Fitness video</a>` : ""}
      ${stretch ? `<div class="last">Hold steady and breathe. This helps you recover so you can get stronger next time.</div>` : `<div class="last ${readyToIncrease(exercise, prev) ? "up" : ""}">${coachMessage(exercise, prev)}</div>`}
      ${prev && !stretch ? `<p class="small">Last time: ${formatSets(prev, exercise)}</p>` : ""}
      <div class="set-pills">
        ${log.sets.map((item, i) => `
          <button class="pill ${i === session.setIndex ? "active" : ""} ${item.done ? "done" : ""}" data-set="${i}" type="button">${stretch ? (log.sets.length > 1 ? `Side ${i + 1}` : "Hold") : timed ? `Hold ${i + 1}` : `Set ${i + 1}`}</button>
        `).join("")}
      </div>
      ${holdMode ? `
      <div class="stepper">
        <button type="button" id="holdDown">−</button>
        <div class="value"><strong>${set.hold || exercise.hold || 30}</strong><span>seconds</span></div>
        <button type="button" id="holdUp">+</button>
      </div>
      ${timed ? `<button class="primary" id="startHoldBtn" type="button">Start timer</button>` : ""}
      ` : `
      ${exercise.bodyweight ? "" : `
      <div class="stepper">
        <button type="button" id="weightDown">−</button>
        <div class="value"><strong>${set.weight || 0}</strong><span>pounds</span></div>
        <button type="button" id="weightUp">+</button>
      </div>
      `}
      <div class="stepper">
        <button type="button" id="repsDown">−</button>
        <div class="value"><strong>${set.reps || 0}</strong><span>reps</span></div>
        <button type="button" id="repsUp">+</button>
      </div>
      <div class="quick-row">
        <button class="secondary" id="sameLastBtn" type="button">Same as last time</button>
        <button class="secondary" id="copyPrevBtn" type="button">Copy previous set</button>
      </div>
      `}
      <button class="${timed ? "secondary" : "primary"}" id="doneSetBtn" type="button" style="margin-top:12px;">${lastSet ? (session.index === plan.length - 1 ? ((canOfferAbs(session) || canOfferStretch(session)) ? (holdMode ? "Hold done" : "Set done") : "Finish workout") : stretch ? "Done, next stretch" : timed ? "Done, next" : "Done, next machine") : holdMode ? "Hold done" : "Set done"}</button>
      <p class="swipe-hint">${session.index < plan.length - 1 ? (stretch ? "Swipe left to go to the next stretch." : timed ? "Swipe left if you want to come back to this later." : "Swipe left if this machine is busy. It comes back at the end.") : ((canOfferAbs(session) || canOfferStretch(session)) ? "After this, you can add abs or a stretch." : "This is the last one.")}</p>
      <button class="secondary" id="prevBtn" type="button">Back</button>
      <button class="secondary" id="homeBtn" type="button">Back to home</button>
    </div>
  `;
  const bump = (field, amount, min) => {
    set[field] = Math.max(min, (Number(set[field]) || 0) + amount);
    if (field === "weight" || field === "reps") copySetForward(log, session.setIndex);
    if (field === "hold" && timerKind === "hold") stopTimer();
    saveState();
    render();
  };
  if (holdMode) {
    if (!set.hold) set.hold = exercise.hold || 30;
    document.getElementById("holdDown").onclick = () => bump("hold", -5, 10);
    document.getElementById("holdUp").onclick = () => bump("hold", 5, 10);
    const startHoldBtn = document.getElementById("startHoldBtn");
    if (startHoldBtn) {
      startHoldBtn.onclick = () => startTimer(set.hold || exercise.hold || 30, exercise.name, "hold");
    }
  } else {
    if (!exercise.bodyweight) {
      document.getElementById("weightDown").onclick = () => bump("weight", -5, 0);
      document.getElementById("weightUp").onclick = () => bump("weight", 5, 0);
    }
    document.getElementById("repsDown").onclick = () => bump("reps", -1, 0);
    document.getElementById("repsUp").onclick = () => bump("reps", 1, 0);
    document.getElementById("sameLastBtn").onclick = () => {
      if (!prev) return;
      log.sets.forEach((item, i) => {
        item.weight = startWeightFor(exercise, prev) || item.weight;
        item.reps = startRepsFor(prev, i) || item.reps;
      });
      saveState();
      render();
    };
    document.getElementById("copyPrevBtn").onclick = () => {
      if (session.setIndex === 0) return;
      const before = log.sets[session.setIndex - 1];
      set.weight = before.weight;
      set.reps = before.reps;
      saveState();
      render();
    };
  }
  app.querySelectorAll("[data-set]").forEach((btn) => {
    btn.onclick = () => {
      const nextIndex = Number(btn.getAttribute("data-set"));
      if (nextIndex > session.setIndex) copySetForward(log, session.setIndex);
      session.setIndex = nextIndex;
      if (timerKind === "hold") stopTimer();
      saveState();
      render();
    };
  });
  document.getElementById("prevBtn").onclick = () => {
    if (timerKind === "hold") stopTimer();
    if (session.setIndex > 0) {
      session.setIndex -= 1;
    } else if (session.index === 0) {
      view = { name: isLiftDay(session.dayId) ? "cardio" : "home" };
    } else {
      session.index -= 1;
      session.setIndex = session.exercises[session.index].sets.length - 1;
    }
    saveState();
    render();
  };
  document.getElementById("homeBtn").onclick = () => {
    if (timerKind === "hold") stopTimer();
    saveState();
    view = { name: "home" };
    render();
  };
  document.getElementById("doneSetBtn").onclick = () => {
    if (timerKind === "hold") stopTimer();
    completeCurrentSet();
  };
}

function renderHistory() {
  const dates = [...new Set(state.history.map((item) => item.date))].sort().reverse();
  app.innerHTML = `
    <button class="secondary" id="backHome" type="button">Back to workouts</button>
    <h2 style="margin:16px 0 12px;">Gains by workout day</h2>
    ${dayGraphsHtml()}
    <h2 style="margin:16px 0 12px;">History by day</h2>
    ${dates.length ? dates.map((date) => {
      const items = historyOnDate(date);
      const total = calorieTotal(items);
      return `
        <div class="history-day">
          <p class="next-label">${date}${total ? ` · ${total} calories` : ""}</p>
          ${items.map((item) => historyItemHtml(item)).join("")}
        </div>
      `;
    }).join("") : `<p class="small">No workouts saved yet.</p>`}
    <h2 style="margin:20px 0 12px;">Progress</h2>
    ${progressHtml()}
  `;
  document.getElementById("backHome").onclick = () => { view = { name: "home" }; render(); };
  bindGraphControls();
}

function renderToday() {
  const date = localDateStamp();
  const items = todayHistory();
  const total = calorieTotal(items);
  app.innerHTML = `
    <button class="secondary" id="backHome" type="button">Back to workouts</button>
    <h2 style="margin:16px 0 12px;">Today</h2>
    <div class="card today-card">
      <p class="next-label">${date}</p>
      <strong>${total} calories</strong>
      <p class="small">${items.length ? "Everything saved today, added up." : "No workout saved yet today."}</p>
    </div>
    ${items.length ? items.map((item) => historyItemHtml(item)).join("") : ""}
  `;
  document.getElementById("backHome").onclick = () => { view = { name: "home" }; render(); };
}

function renderWrapUp() {
  const session = state.current;
  if (!session) {
    view = { name: "home" };
    renderHome();
    return;
  }
  if (!session.cardio) session.cardio = { ...emptyCardio(), type: "mix" };
  const cardio = session.cardio;
  const preview = estimateCalories(session, cardio);
  const mix = cardio.type === "mix";
  const onlyCardio = session.dayId === "treadmill";
  app.innerHTML = `
    <div class="card">
      <p class="next-label">${onlyCardio ? "Cardio only" : "Before the lifts"}</p>
      <h2>Treadmill</h2>
      <p class="small">Pick Walk, Run, or Mix. Then enter time and distance. Mix uses your usual split: half walking at 4.2 mph, half running at an 11-minute mile.</p>
      <div class="cardio-types">
        <button class="pill ${cardio.type === "walk" ? "active" : ""}" id="walkBtn" type="button">Walk</button>
        <button class="pill ${cardio.type === "run" ? "active" : ""}" id="runBtn" type="button">Run</button>
        <button class="pill ${mix ? "active" : ""}" id="mixBtn" type="button">Mix</button>
      </div>
      <div class="stepper">
        <button type="button" id="minDown">−</button>
        <div class="value">
          <input id="cardioMinutesInput" type="number" inputmode="numeric" min="0" step="1" value="${cardio.minutes || 0}" />
          <span>minutes</span>
        </div>
        <button type="button" id="minUp">+</button>
      </div>
      <div class="stepper">
        <button type="button" id="mileDown">−</button>
        <div class="value">
          <input id="cardioMilesInput" type="number" inputmode="decimal" min="0" step="0.01" value="${Number(cardio.miles || 0)}" />
          <span>miles</span>
        </div>
        <button type="button" id="mileUp">+</button>
      </div>
    </div>
    ${profileReady() ? "" : profileCard()}
    <div class="card">
      <strong>Estimated treadmill calories</strong>
      <p class="small">${preview ? `${preview.cardioCals} from the treadmill` : "Add your weight and height to estimate calories."}</p>
    </div>
    <button class="primary" id="saveWorkoutBtn" type="button">${onlyCardio ? "Save treadmill" : "Start lifts"}</button>
    ${onlyCardio ? "" : `<button class="secondary" id="skipCardioBtn" type="button">No treadmill today</button>`}
    <button class="secondary" id="cardioBackBtn" type="button">Back</button>
  `;
  const saveTypedCardio = () => {
    readTypedCardio();
    saveState();
    render();
  };
  const bumpCardio = (field, amount, min) => {
    readTypedCardio();
    cardio[field] = Math.max(min, Number(((Number(cardio[field]) || 0) + amount).toFixed(2)));
    saveState();
    render();
  };
  const setCardioType = (type) => {
    readTypedCardio();
    if (cardio.type === type) return;
    if (type === "mix" || cardio.type === "mix") {
      const totals = cardioTotals(cardio);
      cardio.minutes = totals.minutes;
      cardio.miles = totals.miles;
    }
    cardio.walkMinutes = 0;
    cardio.walkMiles = 0;
    cardio.runMinutes = 0;
    cardio.runMiles = 0;
    cardio.type = type;
    saveState();
    render();
  };
  document.getElementById("walkBtn").onclick = () => setCardioType("walk");
  document.getElementById("runBtn").onclick = () => setCardioType("run");
  document.getElementById("mixBtn").onclick = () => setCardioType("mix");
  document.getElementById("minDown").onclick = () => bumpCardio("minutes", -1, 0);
  document.getElementById("minUp").onclick = () => bumpCardio("minutes", 1, 0);
  document.getElementById("mileDown").onclick = () => bumpCardio("miles", -0.1, 0);
  document.getElementById("mileUp").onclick = () => bumpCardio("miles", 0.1, 0);
  ["cardioMinutesInput", "cardioMilesInput"].forEach((id) => {
    const input = document.getElementById(id);
    input.onchange = saveTypedCardio;
    input.onblur = saveTypedCardio;
  });
  if (!profileReady()) bindProfileCard();
  document.getElementById("saveWorkoutBtn").onclick = () => saveCardioAndContinue();
  const skipBtn = document.getElementById("skipCardioBtn");
  if (skipBtn) {
    skipBtn.onclick = () => {
      session.cardio = emptyCardio();
      session.cardioLogged = true;
      saveState();
      view = { name: "workout" };
      render();
    };
  }
  document.getElementById("cardioBackBtn").onclick = () => {
    readTypedCardio();
    if (onlyCardio) state.current = null;
    saveState();
    view = { name: "home" };
    render();
  };
}

function renderAfterLift() {
  const session = state.current;
  if (!session) {
    view = { name: "home" };
    renderHome();
    return;
  }
  const offerAbs = canOfferAbs(session);
  const offerStretch = canOfferStretch(session);
  if (!offerAbs && !offerStretch) {
    openWrapUp();
    return;
  }
  app.innerHTML = `
    <div class="card">
      <p class="next-label">After the lifts</p>
      <h2>Want to add something?</h2>
      <p class="small">${offerAbs ? "You can do abs, a stretch, or finish here." : "You can stretch, or finish here."}</p>
    </div>
    ${offerAbs ? `<button class="primary" id="addAbsBtn" type="button">Do Abs Finisher</button>` : ""}
    ${offerStretch ? `<button class="${offerAbs ? "secondary" : "primary"}" id="addStretchBtn" type="button">Do Stretch</button>` : ""}
    <button class="secondary" id="finishNowBtn" type="button">Finish workout</button>
  `;
  const absBtn = document.getElementById("addAbsBtn");
  const stretchBtn = document.getElementById("addStretchBtn");
  if (absBtn) absBtn.onclick = () => addAddonToSession("abs");
  if (stretchBtn) stretchBtn.onclick = () => addAddonToSession("stretch");
  document.getElementById("finishNowBtn").onclick = () => openWrapUp();
}

function renderDone() {
  const day = DAYS[view.dayId];
  const next = DAYS[nextDayId()];
  const calories = view.calories;
  const todayCalories = Number(view.todayCalories) || 0;
  const benchmarks = view.benchmarks || [];
  const cardio = view.cardio || {};
  app.innerHTML = `
    <div class="done-card">
      <p class="done-kicker">Workout done</p>
      <h2>${day ? day.name : "Workout"}</h2>
      <p>Nice work. The screen is green so you know it is finished. This workout is saved.</p>
      ${benchmarks.length ? `
        <div class="celebrate">
          <p class="done-kicker">Benchmark hit</p>
          ${benchmarks.map((item) => `<p class="celebrate-item">${item}</p>`).join("")}
        </div>
      ` : ""}
      ${calories ? `
        <div class="calorie-box">
          <strong>${calories.total} calories this time</strong>
          ${calories.liftCals ? `<p>Workout: ${calories.liftCals}</p>` : ""}
          <p>${cardioTotals(cardio).minutes ? `${cardio.type === "mix" ? "Mix" : cardio.type === "run" ? "Run" : "Walk"}: ${calories.cardioCals}` : "Cardio: 0"}</p>
          <p>Today: ${todayCalories} calories</p>
          <p class="small">Today’s total stays until midnight. Another workout or run later will add to it.</p>
        </div>
      ` : `<p>Add your weight and height on the home screen to estimate calories next time.</p>`}
      <p>Next time: ${next.name}</p>
      <button class="primary" id="doneHomeBtn" type="button">Back to home</button>
    </div>
  `;
  document.getElementById("doneHomeBtn").onclick = () => {
    view = { name: "home" };
    render();
  };
}

function render() {
  const before = (state.history || []).length;
  state = rememberTodaysWorkout(state);
  if ((state.history || []).length !== before) saveState();
  fillMissingCalories();
  document.body.classList.toggle("workout-done", view.name === "done");
  historyBtn.textContent = view.name === "history" || view.name === "today" ? "Home" : "History";
  if (view.name === "history") renderHistory();
  else if (view.name === "today") renderToday();
  else if (view.name === "workout") renderWorkout();
  else if (view.name === "cardio" || view.name === "wrapup") renderWrapUp();
  else if (view.name === "afterLift") renderAfterLift();
  else if (view.name === "done") renderDone();
  else renderHome();
}

function swipePoint(event) {
  if (event.changedTouches && event.changedTouches[0]) return event.changedTouches[0];
  return event;
}

function onSwipeStart(event) {
  if (view.name !== "workout") return;
  const point = swipePoint(event);
  swipeStartX = point.clientX;
  swipeStartY = point.clientY;
  swipeActive = true;
  swipeHandled = false;
}

function onSwipeEnd(event) {
  if (!swipeActive || view.name !== "workout") return;
  swipeActive = false;
  const point = swipePoint(event);
  const dx = point.clientX - swipeStartX;
  const dy = point.clientY - swipeStartY;
  if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
  swipeHandled = true;
  setTimeout(() => { swipeHandled = false; }, 400);
  if (dx < 0) goNextBySwipe();
  else goPrevBySwipe();
}

historyBtn.onclick = () => {
  if (view.name === "done") {
    view = { name: "history" };
  } else {
    view = { name: view.name === "history" || view.name === "today" ? "home" : "history" };
  }
  render();
};

app.addEventListener("touchstart", onSwipeStart, { passive: true });
app.addEventListener("touchend", onSwipeEnd, { passive: true });
app.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") return;
  onSwipeStart(event);
});
app.addEventListener("pointerup", (event) => {
  if (event.pointerType === "touch") return;
  onSwipeEnd(event);
});
app.addEventListener("click", (event) => {
  if (!swipeHandled) return;
  swipeHandled = false;
  event.preventDefault();
  event.stopPropagation();
}, true);
timerSkip.onclick = stopTimer;
timerPlus.onclick = () => {
  if (!restEndsAt) return;
  restEndsAt += timerKind === "hold" ? 5000 : 15000;
  saveRest();
  tickRest();
};

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") tickRest();
});
window.addEventListener("pageshow", tickRest);
window.addEventListener("focus", tickRest);

restoreRest();

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(() => {});
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
    .then((reg) => reg.update())
    .catch(() => {});
}

fillMissingCalories();
render();
restoreDurableBackup();
