import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GAME_CONFIG,
  clampPlayerPosition,
  computeMovementVector,
  computeCatchOutcome,
  computeWaveDifficulty,
  resolveCatchCollision,
  createCustomerOrder,
  doesStackFulfillOrder,
  computeServeOrderPoints,
  computeMagnetPull,
  formatGameTimer,
} from './gelatoGameLogic';

test('clampPlayerPosition keeps chef within courtyard bounds', () => {
  const inside = clampPlayerPosition(1.5, -1.0);
  assert.deepEqual(inside, { x: 1.5, z: -1.0 });

  const clamped = clampPlayerPosition(99, -99);
  assert.equal(clamped.x, GAME_CONFIG.arenaBounds.halfWidth);
  assert.equal(clamped.z, -GAME_CONFIG.arenaBounds.halfDepth);
});

test('computeMovementVector normalizes diagonal input accurately', () => {
  const diag = computeMovementVector(1, 1, 10);
  assert.ok(Math.abs(Math.hypot(diag.vx, diag.vz) - 10) < 0.001);

  const idle = computeMovementVector(0, 0, 10);
  assert.deepEqual(idle, { vx: 0, vz: 0 });
});

test('computeCatchOutcome scales combo multiplier and supports 2x fever boost', () => {
  const first = computeCatchOutcome('scoop', 0, false);
  assert.equal(first.points, 100);
  assert.equal(first.nextCombo, 1);

  const bonusFever = computeCatchOutcome('bonus', 5, true);
  assert.equal(bonusFever.multiplier, 3);
  assert.equal(bonusFever.points, 220 * 3 * 2);

  const hazard = computeCatchOutcome('hazard', 8, true);
  assert.equal(hazard.points, 0);
  assert.equal(hazard.nextCombo, 0);
});

test('computeWaveDifficulty ramps spawn rate, fall speed, and hazard rate across waves', () => {
  const wave1 = computeWaveDifficulty(0);
  const wave4 = computeWaveDifficulty(60);
  assert.equal(wave1.wave, 1);
  assert.ok(wave4.wave > wave1.wave);
  assert.ok(wave4.spawnInterval < wave1.spawnInterval);
  assert.ok(wave4.fallSpeedMultiplier > wave1.fallSpeedMultiplier);
  assert.ok(wave4.hazardChance > wave1.hazardChance);
});

test('resolveCatchCollision checks height band and XZ radius', () => {
  assert.equal(resolveCatchCollision(0, 0, 0.9, 0.4, 0.8, 0.2, 0.35), true);
  assert.equal(resolveCatchCollision(0, 0, 0.9, 0.4, 4.0, 0.2, 0.35), false);
  assert.equal(resolveCatchCollision(0, 0, 0.9, 3.0, 0.8, 0.2, 0.35), false);
});

test('createCustomerOrder & doesStackFulfillOrder verify multiset scoop matching', () => {
  const order = createCustomerOrder(1, 0, 1, () => 0.1);
  assert.equal(order.flavors.length, 2);
  assert.equal(doesStackFulfillOrder(['pistachio'], ['pistachio', 'pink_berry']), false);
  assert.equal(doesStackFulfillOrder(['pink_berry', 'caramel', 'pistachio'], ['pistachio', 'pink_berry']), true);
  assert.equal(doesStackFulfillOrder(['pistachio', 'caramel'], ['pistachio', 'pistachio']), false);
});

test('computeServeOrderPoints awards base + patience tip + multiplier', () => {
  const order = {
    id: 1,
    stationIndex: 1,
    flavors: ['pistachio', 'caramel'] as const,
    patience: 30,
    maxPatience: 30,
  };
  const result = computeServeOrderPoints({ ...order, flavors: [...order.flavors] }, 2, false);
  assert.equal(result.nextCombo, 4);
  assert.ok(result.totalPoints >= 460 * 2);
});

test('computeMagnetPull draws nearby scoops toward player cleanly', () => {
  const pull = computeMagnetPull(0, 0, 2, 0, 5, 0.1);
  assert.ok(pull.dx < 0);
  assert.equal(pull.dz, 0);

  const outOfRange = computeMagnetPull(0, 0, 10, 10, 5, 0.1);
  assert.deepEqual(outOfRange, { dx: 0, dz: 0 });
});

test('formatGameTimer renders clean MM:SS clock string', () => {
  assert.equal(formatGameTimer(0), '0:00');
  assert.equal(formatGameTimer(65), '1:05');
});
