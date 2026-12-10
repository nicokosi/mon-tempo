export const MIN_BPM = 30;
export const MAX_BPM = 250;
export const MAX_BEATS = 12;
export const SOUNDS = ['bip', 'bois', 'cloche', 'charleston'];

export const clampBpm = (n) => Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(Number(n)) || 120));
export const clampBeats = (n) => Math.min(MAX_BEATS, Math.max(1, Math.round(Number(n)) || 4));
export const clampSound = (s) => (SOUNDS.includes(s) ? s : SOUNDS[0]);

export function parseParams(search) {
  const p = new URLSearchParams(search);
  return { bpm: clampBpm(p.get('bpm')), beats: clampBeats(p.get('beats')), sound: clampSound(p.get('sound')) };
}

// The light sweeps one way per beat, so it reaches a side exactly on each click.
export const scannerPosition = (count, phase) => (count % 2 === 0 ? phase : 1 - phase);

// How the beat dots are grouped so a long bar can be counted at a glance:
// 9 and 12 as 3×3 and 4×3 (9/8, 12/8), other bars over 6 split in two halves.
export function beatGroups(beats) {
  if (beats <= 6) return [beats];
  if (beats % 3 === 0) return Array(beats / 3).fill(3);
  return [Math.ceil(beats / 2), Math.floor(beats / 2)];
}

// One step of − / + : by 1, or when held long enough by 5 landing on a multiple of 5.
export const stepBpm = (bpm, direction, coarse) =>
  clampBpm(!coarse ? bpm + direction : direction > 0 ? Math.floor(bpm / 5) * 5 + 5 : Math.ceil(bpm / 5) * 5 - 5);

// taps: timestamps in ms, oldest first.
export function tapTempo(taps) {
  if (taps.length < 2) return null;
  const average = (taps.at(-1) - taps[0]) / (taps.length - 1);
  return clampBpm(60000 / average);
}
