const STORAGE_KEY = "pf-workout-v1";
const PHONE_URL = "http://192.168.1.195:8765/";
const GYM_URL = "https://abartee14.github.io/pf-workout/";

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
        id: "lateral-raise",
        name: "Lateral Raise",
        machine: "Lateral Raise",
        photo: "machines/lateral-raise.jpg",
        video: VIDEOS.chest,
        target: "3 sets of 12–15",
        rest: 45,
        sets: 3,
        how: "Sit with the pads against your arms. Raise out to the sides to about shoulder height, then lower slow.",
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
    ],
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
];

const app = document.getElementById("app");
const historyBtn = document.getElementById("historyBtn");
const timerBar = document.getElementById("timerBar");
const timerText = document.getElementById("timerText");
const timerSkip = document.getElementById("timerSkip");
const timerPlus = document.getElementById("timerPlus");
const timerLabel = document.getElementById("timerLabel");

let state = loadState();
state.current = syncCurrentPlan(state.current);
let view = { name: "home" };
let timerId = null;
let restLeft = 0;
let swipeStartX = 0;
let swipeStartY = 0;
let swipeActive = false;
let swipeHandled = false;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.history)) {
      saved.current = normalizeSession(saved.current);
      return saved;
    }
  } catch (err) {}
  return { history: SEED_HISTORY.slice(), current: null };
}

function normalizeSession(session) {
  if (!session) return session;
  if (session.setIndex == null) session.setIndex = 0;
  session.exercises.forEach((ex) => {
    ex.sets = ex.sets.map((set) => ({
      weight: Number(set.weight) || 0,
      reps: Number(set.reps) || 0,
      done: Boolean(set.done),
    }));
  });
  return session;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
  if (!prev) {
    return exercise.bodyweight
      ? "First time on this machine. Use your body weight and find reps you can control."
      : "First time on this machine. Start light and find a weight you can control.";
  }
  const { max } = repRange(exercise.target);
  const weight = Number(prev[0]?.weight) || 0;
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
    if (sets && sets.some((s) => s.weight || s.reps)) return sets;
  }
  return null;
}

function formatSets(sets) {
  return sets
    .filter((s) => s.weight || s.reps)
    .map((s) => `${s.weight || 0} × ${s.reps || 0}`)
    .join("   ");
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

function startWorkout(dayId, withAbs) {
  const day = DAYS[dayId];
  const exercises = day.exercises.map((ex) => {
    const prev = lastSets(ex.id) || [];
    return {
      id: ex.id,
      sets: Array.from({ length: ex.sets }, (_, i) => {
        const lastWeight = Number(prev[i]?.weight) || 0;
        const bump = readyToIncrease(ex, prev) ? 5 : 0;
        return {
          weight: lastWeight ? lastWeight + bump : 0,
          reps: Number(prev[i]?.reps) || 0,
          done: false,
        };
      }),
    };
  });
  if (withAbs && dayId !== "abs") {
    DAYS.abs.exercises.forEach((ex) => {
      const prev = lastSets(ex.id) || [];
      exercises.push({
        id: ex.id,
        sets: Array.from({ length: ex.sets }, (_, i) => {
          const lastWeight = Number(prev[i]?.weight) || 0;
          const bump = readyToIncrease(ex, prev) ? 5 : 0;
          return {
            weight: lastWeight ? lastWeight + bump : 0,
            reps: Number(prev[i]?.reps) || 0,
            done: false,
          };
        }),
      });
    });
  }
  state.current = {
    dayId,
    withAbs: Boolean(withAbs),
    startedAt: new Date().toISOString(),
    index: 0,
    setIndex: 0,
    exercises,
  };
  saveState();
  view = { name: "workout" };
  render();
}

function dayPlan(session) {
  const day = DAYS[session.dayId];
  if (!day) return [];
  const list = day.exercises.slice();
  if (session.withAbs && session.dayId !== "abs") list.push(...DAYS.abs.exercises);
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
      sets: Array.from({ length: ex.sets }, (_, i) => ({
        weight: Number(prev[i]?.weight) || 0,
        reps: Number(prev[i]?.reps) || 0,
        done: false,
      })),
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
    if (machineDone(log)) finishWorkout();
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

function finishWorkout() {
  const session = state.current;
  const exercises = {};
  session.exercises.forEach((ex) => {
    exercises[ex.id] = ex.sets.map((s) => ({
      weight: Number(s.weight) || 0,
      reps: Number(s.reps) || 0,
    }));
  });
  state.history.push({
    date: new Date().toISOString().slice(0, 10),
    dayId: session.dayId,
    withAbs: session.withAbs,
    exercises,
  });
  const dayId = session.dayId;
  state.current = null;
  saveState();
  stopTimer();
  view = { name: "done", dayId };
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

function startTimer(seconds, label) {
  stopTimer();
  restLeft = seconds;
  timerBar.classList.remove("hidden");
  timerLabel.textContent = label ? `Rest · ${label}` : "Rest";
  showRestTime();
  timerId = setInterval(() => {
    restLeft -= 1;
    if (restLeft <= 0) {
      stopTimer();
      return;
    }
    showRestTime();
  }, 1000);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
  timerBar.classList.add("hidden");
}

function isPhone() {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

function phoneCard() {
  const url = GYM_URL || PHONE_URL;
  if (isPhone()) {
    return `
      <div class="card">
        <strong>Keep this on your phone</strong>
        <p class="small">Tap Share, then Add to Home Screen. After that, you can open it at the gym. Your workouts and history save on this phone.</p>
      </div>
    `;
  }
  return `
    <div class="card phone-card">
      <strong>Open this on your phone</strong>
      <p class="small">${GYM_URL ? "Scan the code, or type the link in Safari. This link works at the gym." : "Use the same Wi-Fi as this Mac. Scan the code, or type the link in Safari."}</p>
      <img class="phone-qr" src="phone-qr.png" alt="QR code to open this workout app on your phone" />
      <p class="phone-url">${url}</p>
    </div>
  `;
}

function progressHtml() {
  const exercises = Object.values(DAYS).flatMap((day) => day.exercises);
  const rows = exercises.map((exercise) => {
    const sessions = state.history
      .map((item) => ({ date: item.date, sets: item.exercises?.[exercise.id] }))
      .filter((item) => item.sets && item.sets.some((set) => set.weight || set.reps));
    if (!sessions.length) return "";
    const last = sessions[sessions.length - 1];
    const best = Math.max(...sessions.flatMap((item) => item.sets.map((set) => Number(set.weight) || 0)));
    const lastBest = Math.max(...last.sets.map((set) => Number(set.weight) || 0));
    return `
      <div class="history-item">
        <strong>${exercise.name}</strong>
        <p class="small">Last: ${formatSets(last.sets)} on ${last.date}</p>
        <p class="small">${exercise.bodyweight ? `Best set: ${Math.max(...last.sets.map((set) => Number(set.reps) || 0))} reps` : `Best weight: ${best} lb · Last top set: ${lastBest} lb`}</p>
      </div>
    `;
  }).filter(Boolean);
  if (!rows.length) return `<p class="small">Finish a workout to start your progress list.</p>`;
  return rows.join("");
}

function renderHome() {
  const next = DAYS[nextDayId()];
  const last = state.history[state.history.length - 1];
  app.innerHTML = `
    ${state.current ? `<button class="primary" id="resumeBtn" type="button">Continue today’s workout</button>` : ""}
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
    ${Object.values(DAYS).filter((day) => day.id !== "abs").map((day) => `
      <button class="day" data-start="${day.id}" type="button">
        <strong>${day.name}</strong>
        <span>${day.blurb}</span>
      </button>
    `).join("")}
    <button class="day" data-start="abs" type="button">
      <strong>Abs Finisher</strong>
      <span>${DAYS.abs.blurb}</span>
    </button>
    <button class="secondary" id="chestAbsBtn" type="button">Chest + Biceps, then Abs</button>
    <button class="secondary" id="backAbsBtn" type="button">Back + Triceps, then Abs</button>
    ${phoneCard()}
    <div class="card">
      <p class="small">${last ? `Last saved: ${DAYS[last.dayId]?.name || last.dayId} on ${last.date}` : "No workouts saved yet."}</p>
      <p class="small">The app will tell you when it is time to add weight.</p>
      <p class="small">Tap History to see your progress.</p>
    </div>
  `;
  const resume = document.getElementById("resumeBtn");
  if (resume) resume.onclick = () => { view = { name: "workout" }; render(); };
  app.querySelectorAll("[data-start]").forEach((btn) => {
    btn.onclick = () => {
      const dayId = btn.getAttribute("data-start");
      startWorkout(dayId, false);
    };
  });
  document.getElementById("chestAbsBtn").onclick = () => startWorkout("chest", true);
  document.getElementById("backAbsBtn").onclick = () => startWorkout("back", true);
}

function renderWorkout() {
  const session = syncCurrentPlan(state.current);
  if (!session) {
    view = { name: "home" };
    renderHome();
    return;
  }
  const plan = currentPlan();
  const exercise = plan[session.index];
  const log = session.exercises[session.index];
  const prev = lastSets(exercise.id);
  if (session.setIndex == null) session.setIndex = 0;
  const set = log.sets[session.setIndex];
  const lastSet = session.setIndex === log.sets.length - 1;
  app.innerHTML = `
    <p class="small">${DAYS[session.dayId].name} · Machine ${session.index + 1} of ${plan.length}</p>
    <div class="progress"><div style="width:${((session.index + 1) / plan.length) * 100}%"></div></div>
    <div class="exercise">
      ${log.later ? `<p class="later-note">You skipped this earlier. Do it now.</p>` : ""}
      <h2>${exercise.name}</h2>
      <p class="meta">${exercise.machine} · ${exercise.target}</p>
      <p class="rest-hint">Rest ${exercise.rest} seconds after each set.</p>
      <img class="machine-photo" src="${exercise.photo}" alt="${exercise.machine} machine" />
      <p class="hint">${exercise.how}</p>
      <a class="video-link" href="${exercise.video}" target="_blank" rel="noopener">Watch this machine in the Planet Fitness video</a>
      <div class="last ${readyToIncrease(exercise, prev) ? "up" : ""}">${coachMessage(exercise, prev)}</div>
      ${prev ? `<p class="small">Last time: ${formatSets(prev)}</p>` : ""}
      <div class="set-pills">
        ${log.sets.map((item, i) => `
          <button class="pill ${i === session.setIndex ? "active" : ""} ${item.done ? "done" : ""}" data-set="${i}" type="button">Set ${i + 1}</button>
        `).join("")}
      </div>
      <div class="stepper">
        <button type="button" id="weightDown">−</button>
        <div class="value"><strong>${set.weight || 0}</strong><span>pounds</span></div>
        <button type="button" id="weightUp">+</button>
      </div>
      <div class="stepper">
        <button type="button" id="repsDown">−</button>
        <div class="value"><strong>${set.reps || 0}</strong><span>reps</span></div>
        <button type="button" id="repsUp">+</button>
      </div>
      <div class="quick-row">
        <button class="secondary" id="sameLastBtn" type="button">Same as last time</button>
        <button class="secondary" id="copyPrevBtn" type="button">Copy previous set</button>
      </div>
      <button class="primary" id="doneSetBtn" type="button" style="margin-top:12px;">${lastSet ? (session.index === plan.length - 1 ? "Finish workout" : "Done, next machine") : "Set done"}</button>
      <p class="swipe-hint">${session.index < plan.length - 1 ? "Swipe left if this machine is busy. It comes back at the end." : "This is the last machine."}</p>
      <button class="secondary" id="prevBtn" type="button">Back</button>
    </div>
  `;
  const bump = (field, amount, min) => {
    set[field] = Math.max(min, (Number(set[field]) || 0) + amount);
    saveState();
    render();
  };
  document.getElementById("weightDown").onclick = () => bump("weight", -5, 0);
  document.getElementById("weightUp").onclick = () => bump("weight", 5, 0);
  document.getElementById("repsDown").onclick = () => bump("reps", -1, 0);
  document.getElementById("repsUp").onclick = () => bump("reps", 1, 0);
  document.getElementById("sameLastBtn").onclick = () => {
    if (!prev) return;
    log.sets.forEach((item, i) => {
      item.weight = Number(prev[i]?.weight) || item.weight;
      item.reps = Number(prev[i]?.reps) || item.reps;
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
  app.querySelectorAll("[data-set]").forEach((btn) => {
    btn.onclick = () => {
      session.setIndex = Number(btn.getAttribute("data-set"));
      saveState();
      render();
    };
  });
  document.getElementById("prevBtn").onclick = () => {
    if (session.setIndex > 0) {
      session.setIndex -= 1;
    } else if (session.index === 0) {
      view = { name: "home" };
    } else {
      session.index -= 1;
      session.setIndex = session.exercises[session.index].sets.length - 1;
    }
    saveState();
    render();
  };
  document.getElementById("doneSetBtn").onclick = () => {
    set.done = true;
    startTimer(exercise.rest, exercise.name);
    if (!lastSet) {
      session.setIndex += 1;
      saveState();
      render();
      return;
    }
    if (session.index === plan.length - 1) finishWorkout();
    else {
      session.index += 1;
      session.setIndex = 0;
      saveState();
      render();
    }
  };
}

function renderHistory() {
  const items = [...state.history].reverse();
  app.innerHTML = `
    <button class="secondary" id="backHome" type="button">Back to workouts</button>
    <h2 style="margin:16px 0 12px;">Progress</h2>
    ${progressHtml()}
    <h2 style="margin:20px 0 12px;">Past workouts</h2>
    ${items.map((item) => `
      <div class="history-item">
        <strong>${DAYS[item.dayId]?.name || item.dayId}</strong>
        <p class="small">${item.date}${item.note ? " · " + item.note : ""}</p>
        ${Object.entries(item.exercises || {}).map(([id, sets]) => {
          const name = Object.values(DAYS).flatMap((d) => d.exercises).find((ex) => ex.id === id)?.name || id;
          return `<p class="small">${name}: ${formatSets(sets)}</p>`;
        }).join("")}
      </div>
    `).join("")}
  `;
  document.getElementById("backHome").onclick = () => { view = { name: "home" }; render(); };
}

function renderDone() {
  const day = DAYS[view.dayId];
  const next = DAYS[nextDayId()];
  app.innerHTML = `
    <div class="done-card">
      <p class="done-kicker">Workout done</p>
      <h2>${day ? day.name : "Workout"}</h2>
      <p>Nice work. The screen is green so you know it is finished.</p>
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
  document.body.classList.toggle("workout-done", view.name === "done");
  historyBtn.textContent = view.name === "history" ? "Home" : "History";
  if (view.name === "history") renderHistory();
  else if (view.name === "workout") renderWorkout();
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
    view = { name: view.name === "history" ? "home" : "history" };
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
  if (!timerId) return;
  restLeft += 15;
  showRestTime();
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
    .then((reg) => reg.update())
    .catch(() => {});
}

render();
