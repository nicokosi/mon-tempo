import { MAX_BEATS, SOUNDS, beatGroups, stepBpm, clampBpm, clampBeats, clampSound, parseParams, scannerPosition, tapTempo } from './timing.js';

const $ = (id) => document.getElementById(id);
const SEGMENTS = 9;
const LOOKAHEAD_S = 0.1;
const TICK_MS = 25;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const SAVED = 'mon-tempo';
// A home screen app may relaunch without the query string: fall back to the last settings used.
function savedQuery() {
  try { return localStorage.getItem(SAVED) || ''; } catch { return ''; }
}
let { bpm, beats, sound } = parseParams(location.search || savedQuery());
let saveTimer;
let ctx, noiseBuffer, timer, wakeLock;
let running = false;
let nextTime = 0, count = 0, bar = 0;
let queue = [];
let taps = [];
let dots = [];
const levels = new Array(SEGMENTS).fill(0);

const cells = Array.from({ length: SEGMENTS }, () => document.createElement('span'));
$('scanner').append(...cells);
for (let i = 1; i <= MAX_BEATS; i++) $('beats').add(new Option(`${i} temps`, i));
for (const name of SOUNDS) $('sound').add(new Option(`Son : ${name}`, name));

function render() {
  $('bpm').textContent = bpm;
  $('bpm-range').value = bpm;
  $('beats').value = beats;
  $('sound').value = sound;
  if (dots.length !== beats) {
    $('dots').replaceChildren(...beatGroups(beats).map((size) => {
      const group = document.createElement('span');
      group.className = 'group-of-beats';
      group.append(...Array.from({ length: size }, () => document.createElement('i')));
      return group;
    }));
    dots = [...$('dots').querySelectorAll('i')];
  }
  // Written once the value settles: Safari throttles replaceState called on every hold step.
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 300);
}

function save() {
  const query = `?bpm=${bpm}&beats=${beats}&sound=${sound}`;
  history.replaceState(null, '', query);
  try { localStorage.setItem(SAVED, query); } catch {} // storage may be refused (private browsing): the URL still holds it
}

function paint(lit, beatInBar) {
  levels.forEach((level, i) => (levels[i] = i === lit ? 1 : level * 0.8));
  cells.forEach((cell, i) => (cell.style.opacity = 0.1 + 0.9 * levels[i]));
  dots.forEach((dot, i) => dot.classList.toggle('on', i === beatInBar));
  // Amber is the beat-one colour: the scanner, read from the corner of the eye, shows the downbeat too.
  $('scanner').classList.toggle('downbeat', beatInBar === 0);
}

function envelope(time, peak, decay) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peak, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + decay);
  gain.connect(ctx.destination);
  return gain;
}

function tone(type, frequency, time, out, decay) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.value = frequency;
  osc.connect(out);
  osc.start(time);
  osc.stop(time + decay + 0.01);
}

function noise() {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
  buffer.getChannelData(0).forEach((_, i, data) => (data[i] = Math.random() * 2 - 1));
  return buffer;
}

// Synthesised on the fly: no file to download, so every sound works offline.
const VOICES = {
  bip: (time, accent) => tone('sine', accent ? 1760 : 880, time, envelope(time, accent ? 1 : 0.6, 0.04), 0.04),
  bois: (time, accent) => tone('triangle', accent ? 1250 : 900, time, envelope(time, accent ? 1 : 0.7, 0.03), 0.03),
  cloche(time, accent) {
    const decay = 0.15;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = accent ? 1000 : 800;
    filter.connect(envelope(time, accent ? 0.9 : 0.5, decay));
    // Two detuned square waves give the metallic, inharmonic ring of a cowbell.
    for (const f of [540, 800]) tone('square', f * (accent ? 1.25 : 1), time, filter, decay);
  },
  charleston(time, accent) {
    const decay = accent ? 0.12 : 0.04;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;
    filter.connect(envelope(time, accent ? 1 : 0.6, decay));
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer ??= noise();
    source.connect(filter);
    source.start(time);
    source.stop(time + decay + 0.01);
  },
};

const click = (time, accent) => VOICES[sound](time, accent);

// Clicks are scheduled ahead on the audio clock: JS timers alone drift and get throttled.
function schedule() {
  while (nextTime < ctx.currentTime + LOOKAHEAD_S) {
    click(nextTime, bar === 0);
    queue.push({ time: nextTime, count, bar });
    nextTime += 60 / bpm;
    count++;
    bar = (bar + 1) % beats;
  }
}

function draw() {
  if (!running) return;
  const now = ctx.currentTime - (ctx.outputLatency || 0);
  while (queue.length > 1 && queue[1].time <= now) queue.shift();
  const cur = queue[0];
  if (cur && cur.time <= now) {
    const duration = queue[1] ? queue[1].time - cur.time : 60 / bpm;
    const phase = reducedMotion.matches ? 0 : Math.min(1, (now - cur.time) / duration);
    paint(Math.round(scannerPosition(cur.count, phase) * (SEGMENTS - 1)), cur.bar);
  }
  requestAnimationFrame(draw);
}

function wakeAudio() {
  // 'playback' keeps the clicks audible when the iPhone is in silent mode.
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  ctx ??= new AudioContext();
  ctx.resume(); // must happen inside the tap, iOS blocks audio otherwise
}

function start() {
  wakeAudio();
  navigator.wakeLock?.request('screen').then((lock) => (wakeLock = lock), () => {});
  nextTime = ctx.currentTime + 0.05;
  count = 0;
  bar = 0;
  queue = [];
  running = true;
  schedule();
  timer = setInterval(schedule, TICK_MS);
  requestAnimationFrame(draw);
  $('toggle').textContent = 'Arrêter';
  $('status').textContent = '';
  document.body.classList.add('running');
  $('bpm-range').disabled = true; // a stray thumb on the slider must not change the tempo mid-practice
}

function stop() {
  running = false;
  clearInterval(timer);
  ctx.suspend();
  wakeLock?.release();
  wakeLock = null;
  levels.fill(0);
  paint(-1, -1);
  $('toggle').textContent = 'Démarrer';
  document.body.classList.remove('running');
  $('bpm-range').disabled = false;
}

const toggle = () => (running ? stop() : start());
const setBpm = (value) => {
  bpm = clampBpm(value);
  render();
};

$('toggle').addEventListener('click', toggle);
// Hold − or + to keep stepping: by 1, then by 5 on multiples of 5, slow enough to release on target.
function holdToStep(button, direction) {
  let timer;
  const release = () => clearTimeout(timer);
  button.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    let steps = 0;
    const step = () => {
      const coarse = steps++ >= 10;
      setBpm(stepBpm(bpm, direction, coarse));
      timer = setTimeout(step, steps === 1 ? 400 : coarse ? 250 : 80);
    };
    step();
  });
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) button.addEventListener(type, release);
  button.addEventListener('contextmenu', (e) => e.preventDefault());
  // A keyboard activation (Enter) has no pointerdown: detail is 0 only then.
  button.addEventListener('click', (e) => e.detail === 0 && setBpm(bpm + direction));
}
holdToStep($('minus'), -1);
holdToStep($('plus'), 1);
$('bpm-range').addEventListener('input', (e) => setBpm(e.target.value));
$('beats').addEventListener('change', (e) => {
  beats = clampBeats(e.target.value);
  bar = 0;
  render();
});
$('sound').addEventListener('change', (e) => {
  sound = clampSound(e.target.value);
  render();
  if (!running) {
    wakeAudio();
    click(ctx.currentTime + 0.02, true); // preview the new sound
  }
});
$('tap').addEventListener('click', () => {
  const now = performance.now();
  if (now - taps.at(-1) > 2000) taps = [];
  taps = [...taps, now].slice(-5);
  // While playing, two stray brushes must not replace the tempo: ask for 4 taps.
  const tapped = taps.length >= (running ? 4 : 2) && tapTempo(taps);
  if (tapped) {
    setBpm(tapped);
    $('announce').textContent = `${bpm} pulsations par minute`;
  }
});
// Space starts and stops wherever focus is, except in a select, where it opens the list.
// Without this, Space after clicking + or "Taper le tempo" pressed that button again instead.
// Bluetooth page-turner pedals send PageUp / PageDown (or arrows): hands stay on the instrument.
const isToggleKey = (e) => ['Space', 'PageUp', 'PageDown'].includes(e.code) && e.target.tagName !== 'SELECT';
const TEMPO_KEYS = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 };
document.addEventListener('keydown', (e) => {
  if (isToggleKey(e)) {
    e.preventDefault();
    if (!e.repeat) toggle();
  } else if (e.code in TEMPO_KEYS && !['INPUT', 'SELECT'].includes(e.target.tagName)) {
    e.preventDefault();
    setBpm(bpm + TEMPO_KEYS[e.code] * (e.shiftKey ? 5 : 1));
  }
});
// Some browsers activate a focused button on keyup.
document.addEventListener('keyup', (e) => isToggleKey(e) && e.preventDefault());
// iOS suspends hidden pages: stop cleanly rather than resume out of sync.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && running) {
    stop();
    $('status').textContent = 'Arrêté (app en arrière-plan)';
  }
});

render();
paint(-1, -1);
