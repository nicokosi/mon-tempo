// Run with: node timing.test.mjs
import assert from 'node:assert/strict';
import { beatGroups, stepBpm, clampBpm, clampBeats, clampSound, parseParams, scannerPosition, tapTempo } from './timing.js';

assert.equal(clampBpm(10), 30);
assert.equal(clampBpm(999), 250);
assert.equal(clampBpm('abc'), 120);
assert.equal(clampBeats(0), 4);
assert.equal(clampBeats(13), 12);

assert.equal(clampSound('cloche'), 'cloche');
assert.equal(clampSound('nope'), 'bip');
assert.equal(clampSound(null), 'bip');

assert.deepEqual(parseParams(''), { bpm: 120, beats: 4, sound: 'bip' });
assert.deepEqual(parseParams('?bpm=96&beats=3&sound=bois'), { bpm: 96, beats: 3, sound: 'bois' });

assert.equal(scannerPosition(0, 0), 0);
assert.equal(scannerPosition(0, 1), 1);
assert.equal(scannerPosition(1, 0), 1);
assert.equal(scannerPosition(1, 0.25), 0.75);

assert.deepEqual(beatGroups(4), [4]);
assert.deepEqual(beatGroups(6), [6]);
assert.deepEqual(beatGroups(7), [4, 3]);
assert.deepEqual(beatGroups(9), [3, 3, 3]);
assert.deepEqual(beatGroups(12), [3, 3, 3, 3]);
assert.deepEqual(beatGroups(11), [6, 5]);

assert.equal(stepBpm(100, 1, false), 101);
assert.equal(stepBpm(121, 1, true), 125);
assert.equal(stepBpm(125, 1, true), 130);
assert.equal(stepBpm(121, -1, true), 120);
assert.equal(stepBpm(120, -1, true), 115);
assert.equal(stepBpm(250, 1, true), 250);
assert.equal(stepBpm(30, -1, true), 30);

assert.equal(tapTempo([1000]), null);
assert.equal(tapTempo([0, 500, 1000, 1500]), 120);
assert.equal(tapTempo([0, 1000]), 60);

console.log('timing: ok');
