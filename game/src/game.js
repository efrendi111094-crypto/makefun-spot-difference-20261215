// game.js — the hunt itself: scene loading, click judging, streaks,
// hints, three modes (Cozy / Timed / Expert), stars, the scene map,
// keyboard reticle, and the win / time-up overlays.

import { W, H, paintScene } from './paint.js';
import { SCENES, TOTAL_DIFFS, buildTwin } from './scenes.js';
import {
  soundFound, soundWrong, soundHint, soundWin, soundLose, soundClick,
  setSoundEnabled, isSoundEnabled,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  left: $('canvasLeft'), right: $('canvasRight'),
  marksLeft: $('marksLeft'), marksRight: $('marksRight'),
  score: $('score'), streak: $('streak'), stars: $('stars'),
  kicker: $('levelKicker'), name: $('levelName'), sub: $('levelSub'),
  foundBig: $('foundBig'), foundDots: $('foundDots'), remain: $('remainText'),
  timerText: $('timerText'), timerFill: $('timerFill'), timerLabel: $('timerLabel'),
  message: $('message'), toast: $('toast'), overlay: $('overlay'),
  overlayKicker: $('overlayKicker'), overlayTitle: $('overlayTitle'),
  overlayStars: $('overlayStars'), overlayText: $('overlayText'),
  overlayStats: $('overlayStats'), hintBtn: $('hintBtn'), hintCount: $('hintCount'),
  mapPanel: $('mapPanel'), mapGrid: $('mapGrid'), mapProgress: $('mapProgress'),
  reticle: $('reticle'), stage: $('stage'),
};

const MODES = {
  cozy: { label: 'Cozy', hints: 5, wrongSeconds: 0, clock: false },
  timed: { label: 'Timed', hints: 3, wrongSeconds: 5, clock: true },
  expert: { label: 'Expert', hints: 0, wrongSeconds: 10, clock: true },
};

const state = {
  sceneIndex: 0,
  mode: 'timed',
  spots: [],
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  wrong: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  timeTotal: 0,
  elapsed: 0,
  playing: false,
  timerId: null,
  reticle: { x: W / 2, y: H / 2, on: false },
  stars: loadStars(),
};

function loadStars() {
  try {
    const raw = localStorage.getItem('twinlight-stars');
    const arr = raw ? JSON.parse(raw) : [];
    return SCENES.map((_, i) => Math.max(0, Math.min(3, arr[i] || 0)));
  } catch {
    return SCENES.map(() => 0);
  }
}

function saveStars() {
  try {
    localStorage.setItem('twinlight-stars', JSON.stringify(state.stars));
  } catch { /* private mode: progress simply does not persist */ }
}

function sceneTimeLimit(scene) {
  const base = 75 + scene.diffs.length * 18;
  return state.mode === 'expert' ? Math.round(base * 0.78) : base;
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let toastTimer = null;
function toast(text, ms = 1900) {
  els.toast.textContent = text;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.hidden = true; }, ms);
}

function say(text) {
  els.message.textContent = text;
}

// ------------------------------------------------------------ scene setup
function loadScene(index, keepScore = true) {
  state.sceneIndex = (index + SCENES.length) % SCENES.length;
  const scene = SCENES[state.sceneIndex];
  const twin = buildTwin(scene);
  state.spots = twin.spots;
  state.found = new Set();
  state.streak = 0;
  state.wrong = 0;
  state.hintsUsed = 0;
  state.hintsLeft = MODES[state.mode].hints;
  state.elapsed = 0;
  state.timeTotal = sceneTimeLimit(scene);
  state.timeLeft = state.timeTotal;
  state.playing = true;
  if (!keepScore) state.score = 0;
  els.overlay.hidden = true;
  els.marksLeft.innerHTML = '';
  els.marksRight.innerHTML = '';

  paintScene(els.left.getContext('2d'), scene, scene.sprites);
  paintScene(els.right.getContext('2d'), scene, twin.sprites);

  els.kicker.textContent = `SCENE ${state.sceneIndex + 1} OF ${SCENES.length} · ${scene.tier.toUpperCase()} · ${MODES[state.mode].label.toUpperCase()}`;
  els.name.textContent = scene.name;
  els.sub.textContent = scene.sub;
  say(state.mode === 'cozy'
    ? 'Cozy mode: no clock, five hints. Click either picture where they disagree.'
    : `Find all ${scene.diffs.length} differences before the bar empties. Wrong clicks cost 50 points${MODES[state.mode].wrongSeconds ? ` and ${MODES[state.mode].wrongSeconds} seconds` : ''}.`);
  updateHud();
  startClock();
  renderMap();
}

function startClock() {
  clearInterval(state.timerId);
  let last = performance.now();
  state.timerId = setInterval(() => {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;
    if (!state.playing) return;
    state.elapsed += dt;
    if (MODES[state.mode].clock) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        updateHud();
        timeUp();
        return;
      }
    }
    updateTimer();
  }, 200);
}

function updateTimer() {
  if (MODES[state.mode].clock) {
    els.timerText.textContent = formatTime(state.timeLeft);
    els.timerLabel.textContent = 'TIME LEFT';
    const frac = Math.max(0, state.timeLeft / state.timeTotal);
    els.timerFill.style.width = `${frac * 100}%`;
    const low = state.timeLeft <= 20;
    els.timerText.classList.toggle('low', low);
    els.timerFill.classList.toggle('low', low);
  } else {
    els.timerText.textContent = formatTime(state.elapsed);
    els.timerLabel.textContent = 'ELAPSED · COZY';
    els.timerFill.style.width = '100%';
    els.timerText.classList.remove('low');
    els.timerFill.classList.remove('low');
  }
}

function updateHud() {
  const total = state.spots.length;
  const found = state.found.size;
  els.score.textContent = state.score.toLocaleString('en-US');
  els.streak.textContent = `×${1 + Math.min(state.streak, 8)}`;
  const starTotal = state.stars.reduce((a, b) => a + b, 0);
  els.stars.textContent = `★ ${starTotal}/${SCENES.length * 3}`;
  els.foundBig.innerHTML = `<b>${found}</b> of ${total} found`;
  els.remain.textContent = total - found === 1
    ? '1 difference remains'
    : `${total - found} differences remain`;
  els.foundDots.innerHTML = state.spots
    .map((_, i) => `<i class="${state.found.has(i) ? 'on' : ''}">✓</i>`)
    .join('');
  els.hintCount.textContent = state.hintsLeft;
  els.hintBtn.disabled = state.hintsLeft <= 0 || !state.playing;
  updateTimer();
}

// ------------------------------------------------------------- the judging
function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function addMark(container, spot) {
  const mark = document.createElement('div');
  mark.className = 'mark';
  const size = Math.max(44, spot.r * 1.55);
  mark.style.left = `${(spot.x / W) * 100}%`;
  mark.style.top = `${(spot.y / H) * 100}%`;
  mark.style.width = `${(size / W) * 100}%`;
  mark.style.aspectRatio = '1';
  container.appendChild(mark);
  return mark;
}

function burst(container, x, y) {
  const colours = ['#22e6c8', '#ffd166', '#ff8fab', '#7fe07a', '#fff6e8'];
  for (let i = 0; i < 14; i++) {
    const spark = document.createElement('div');
    spark.className = 'spark';
    const angle = (i / 14) * Math.PI * 2;
    const dist = 34 + (i % 4) * 13;
    spark.style.left = `${(x / W) * 100}%`;
    spark.style.top = `${(y / H) * 100}%`;
    spark.style.background = colours[i % colours.length];
    spark.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    container.appendChild(spark);
    setTimeout(() => spark.remove(), 800);
  }
}

function judgeClick(point, container) {
  if (!state.playing) return;
  let best = -1;
  let bestDist = Infinity;
  state.spots.forEach((spot, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(point.x - spot.x, point.y - spot.y);
    if (dist < spot.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0) {
    state.found.add(best);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 * (1 + Math.min(state.streak - 1, 8));
    state.score += gained;
    const spot = state.spots[best];
    addMark(els.marksLeft, spot);
    addMark(els.marksRight, spot);
    burst(container, spot.x, spot.y);
    soundFound(state.streak);
    const left = state.spots.length - state.found.size;
    toast(`✓ ${capitalize(spot.label)}  +${gained}`);
    say(left === 0 ? 'That was the last one!' : `${left} to go. ${streakLine()}`);
    updateHud();
    if (left === 0) sceneComplete();
  } else {
    state.wrong += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 50);
    const penalty = MODES[state.mode].wrongSeconds;
    if (penalty && MODES[state.mode].clock) state.timeLeft = Math.max(0, state.timeLeft - penalty);
    const cross = document.createElement('div');
    cross.className = 'wrong';
    cross.textContent = '✕';
    cross.style.left = `${(point.x / W) * 100}%`;
    cross.style.top = `${(point.y / H) * 100}%`;
    container.appendChild(cross);
    setTimeout(() => cross.remove(), 850);
    els.stage.classList.remove('shake');
    void els.stage.offsetWidth;
    els.stage.classList.add('shake');
    soundWrong();
    say(penalty
      ? `Not there — −50 points and −${penalty} seconds. Compare edge by edge.`
      : 'Not there — −50 points. Compare edge by edge.');
    updateHud();
    if (MODES[state.mode].clock && state.timeLeft <= 0) timeUp();
  }
}

function streakLine() {
  if (state.streak >= 5) return 'On fire — keep the streak alive!';
  if (state.streak >= 3) return 'Lovely streak building.';
  if (state.streak === 2) return 'Two in a row.';
  return 'Trust your eyes.';
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function useHint() {
  if (!state.playing || state.hintsLeft <= 0) return;
  const remaining = state.spots
    .map((spot, i) => ({ spot, i }))
    .filter(({ i }) => !state.found.has(i));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)].spot;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 75);
  for (const container of [els.marksLeft, els.marksRight]) {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    const size = Math.max(74, pick.r * 2.05);
    ring.style.left = `${(pick.x / W) * 100}%`;
    ring.style.top = `${(pick.y / H) * 100}%`;
    ring.style.width = `${(size / W) * 100}%`;
    ring.style.aspectRatio = '1';
    container.appendChild(ring);
    setTimeout(() => ring.remove(), 2600);
  }
  soundHint();
  say('The gold rings circle one difference — look inside them. (−75 points)');
  updateHud();
}

// ------------------------------------------------------------ end of scene
function starsEarned() {
  let stars = 1;
  if (state.wrong <= 2 && state.hintsUsed <= 1) stars = 2;
  const timeFrac = MODES[state.mode].clock ? state.timeLeft / state.timeTotal : 0.5;
  if (state.wrong === 0 && state.hintsUsed === 0 && timeFrac > 0.28) stars = 3;
  if (state.mode === 'expert' && state.wrong <= 1) stars = 3;
  return stars;
}

function showOverlay({ kicker, title, stars, text, stats, nextLabel }) {
  els.overlayKicker.textContent = kicker;
  els.overlayTitle.textContent = title;
  els.overlayStars.innerHTML = [1, 2, 3]
    .map((i) => (i <= stars ? '★' : '<span class="dim">★</span>'))
    .join('');
  els.overlayText.textContent = text;
  els.overlayStats.innerHTML = stats
    .map(([label, value]) => `<div><label>${label}</label><strong>${value}</strong></div>`)
    .join('');
  $('overlayNext').textContent = nextLabel;
  els.overlay.hidden = false;
}

function sceneComplete() {
  state.playing = false;
  const scene = SCENES[state.sceneIndex];
  const timeBonus = MODES[state.mode].clock ? Math.round(state.timeLeft) * 10 : 0;
  const expertBonus = state.mode === 'expert' ? 500 : 0;
  state.score += timeBonus + expertBonus;
  const stars = starsEarned();
  if (stars > state.stars[state.sceneIndex]) {
    state.stars[state.sceneIndex] = stars;
    saveStars();
  }
  soundWin();
  updateHud();
  renderMap();
  const isLast = state.sceneIndex === SCENES.length - 1;
  showOverlay({
    kicker: isLast ? 'FINAL SCENE COMPLETE' : 'SCENE COMPLETE',
    title: isLast ? 'The whole atelier, solved!' : 'Every difference found!',
    stars,
    text: `${scene.name} gave up all ${scene.diffs.length} secrets in ${formatTime(state.elapsed)}` +
      (timeBonus ? `, with ${formatTime(state.timeLeft)} to spare.` : '.') +
      (expertBonus ? ' Expert bonus +500.' : ''),
    stats: [
      ['SCORE', state.score.toLocaleString('en-US')],
      ['TIME BONUS', `+${timeBonus}`],
      ['WRONG CLICKS', String(state.wrong)],
      ['BEST STREAK', `×${1 + Math.min(state.bestStreak, 8)}`],
    ],
    nextLabel: isLast ? 'Back to scene 1 →' : 'Next scene →',
  });
}

function timeUp() {
  if (!state.playing) return;
  state.playing = false;
  soundLose();
  const scene = SCENES[state.sceneIndex];
  const left = state.spots.length - state.found.size;
  // Reveal what was missed so the player learns the painting.
  state.spots.forEach((spot, i) => {
    if (!state.found.has(i)) {
      addMark(els.marksLeft, spot).style.borderColor = '#ffb340';
      addMark(els.marksRight, spot).style.borderColor = '#ffb340';
    }
  });
  showOverlay({
    kicker: 'TIME UP',
    title: `${left} difference${left === 1 ? '' : 's'} slipped away`,
    stars: 0,
    text: `The gold rings show what hid in ${scene.name}. Study them, then hunt again — the painting rewards a second look.`,
    stats: [
      ['FOUND', `${state.found.size}/${state.spots.length}`],
      ['SCORE', state.score.toLocaleString('en-US')],
      ['WRONG CLICKS', String(state.wrong)],
      ['HINTS USED', String(state.hintsUsed)],
    ],
    nextLabel: 'Try the next scene →',
  });
  updateHud();
}

// ---------------------------------------------------------------- scene map
function renderMap() {
  const starTotal = state.stars.reduce((a, b) => a + b, 0);
  els.mapProgress.textContent = `★ ${starTotal} of ${SCENES.length * 3} · ${TOTAL_DIFFS} differences in all`;
  els.mapGrid.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const card = document.createElement('button');
    card.className = `map-card${i === state.sceneIndex ? ' current' : ''}`;
    card.style.setProperty('--c1', scene.sky[0]);
    card.style.setProperty('--c2', scene.sky[1]);
    const stars = '★★★'.slice(0, state.stars[i]) + '☆☆☆'.slice(0, 3 - state.stars[i]);
    card.innerHTML =
      `<div class="no">SCENE ${i + 1} · ${scene.tier.toUpperCase()}</div>` +
      `<div class="nm">${scene.name}</div>` +
      `<div class="meta"><span>${scene.diffs.length} differences</span><span class="st">${stars}</span></div>`;
    card.addEventListener('click', () => {
      soundClick();
      loadScene(i);
      els.mapPanel.hidden = true;
    });
    els.mapGrid.appendChild(card);
  });
}

// ------------------------------------------------------------------- input
els.left.addEventListener('click', (e) => judgeClick(panelPoint(els.left, e), els.marksLeft));
els.right.addEventListener('click', (e) => judgeClick(panelPoint(els.right, e), els.marksRight));
els.hintBtn.addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { soundClick(); loadScene(state.sceneIndex); });
$('prevBtn').addEventListener('click', () => { soundClick(); loadScene(state.sceneIndex - 1); });
$('nextBtn').addEventListener('click', () => { soundClick(); loadScene(state.sceneIndex + 1); });
$('mapBtn').addEventListener('click', () => {
  soundClick();
  els.mapPanel.hidden = !els.mapPanel.hidden;
  renderMap();
});
$('soundBtn').addEventListener('click', (e) => {
  const on = setSoundEnabled(!isSoundEnabled());
  e.currentTarget.textContent = on ? '♪ Sound on' : '♪ Sound off';
  if (on) soundClick();
});
$('overlayReplay').addEventListener('click', () => { soundClick(); loadScene(state.sceneIndex); });
$('overlayNext').addEventListener('click', () => { soundClick(); loadScene(state.sceneIndex + 1); });
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.mode = btn.dataset.mode;
    soundClick();
    loadScene(state.sceneIndex);
  });
});

function drawReticle() {
  els.reticle.hidden = !state.reticle.on;
  els.reticle.style.left = `${(state.reticle.x / W) * 100}%`;
  els.reticle.style.top = `${(state.reticle.y / H) * 100}%`;
}

document.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 6 : 18;
  if (e.key.startsWith('Arrow')) {
    e.preventDefault();
    state.reticle.on = true;
    if (e.key === 'ArrowLeft') state.reticle.x = Math.max(8, state.reticle.x - step);
    if (e.key === 'ArrowRight') state.reticle.x = Math.min(W - 8, state.reticle.x + step);
    if (e.key === 'ArrowUp') state.reticle.y = Math.max(8, state.reticle.y - step);
    if (e.key === 'ArrowDown') state.reticle.y = Math.min(H - 8, state.reticle.y + step);
    drawReticle();
  } else if ((e.key === 'Enter' || e.key === ' ') && state.reticle.on) {
    e.preventDefault();
    judgeClick({ x: state.reticle.x, y: state.reticle.y }, els.marksRight);
  } else if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'r' || e.key === 'R') loadScene(state.sceneIndex);
  else if (e.key === 'm' || e.key === 'M') { els.mapPanel.hidden = !els.mapPanel.hidden; renderMap(); }
});

// ---------------------------------------------- screenshot staging (?shot=)
// The same states a player reaches, posed for the maker's screenshots:
// found markers on both panels, several differences still hiding, the
// counter and timer mid-hunt.
function stageShot(kind) {
  const poses = {
    cover: { scene: 2, found: [1, 4, 5, 0], score: 1450, streak: 4, timeFrac: 0.62, hint: true },
    play: { scene: 6, found: [0, 2, 4, 6, 7], score: 3260, streak: 5, timeFrac: 0.44, hint: false },
    finale: { scene: 11, found: [0, 1, 3, 5, 7, 9], score: 5840, streak: 6, timeFrac: 0.31, hint: true },
    map: { scene: 4, found: [0, 2, 4], score: 2190, streak: 3, timeFrac: 0.71, hint: false, map: true },
  };
  const pose = poses[kind];
  if (!pose) return;
  state.stars = [3, 3, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0];
  loadScene(pose.scene);
  state.playing = false; // freeze the clock for a clean render
  state.score = pose.score;
  state.streak = pose.streak;
  state.bestStreak = pose.streak;
  state.timeLeft = state.timeTotal * pose.timeFrac;
  state.elapsed = state.timeTotal * (1 - pose.timeFrac);
  for (const i of pose.found) {
    state.found.add(i);
    addMark(els.marksLeft, state.spots[i]);
    addMark(els.marksRight, state.spots[i]);
  }
  if (pose.hint) {
    const remaining = state.spots.find((_, i) => !state.found.has(i));
    state.hintsLeft -= 1;
    for (const container of [els.marksLeft, els.marksRight]) {
      const ring = document.createElement('div');
      ring.className = 'hintring';
      const size = Math.max(74, remaining.r * 2.05);
      ring.style.left = `${(remaining.x / W) * 100}%`;
      ring.style.top = `${(remaining.y / H) * 100}%`;
      ring.style.width = `${(size / W) * 100}%`;
      ring.style.aspectRatio = '1';
      container.appendChild(ring);
    }
  }
  if (pose.map) {
    els.mapPanel.hidden = false;
    renderMap();
  }
  say(`${state.spots.length - state.found.size} to go. ${streakLine()} Click either picture where they disagree.`);
  updateHud();
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
else loadScene(0);
