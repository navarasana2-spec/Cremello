/**
 * Pure decoupled game rules, scoring, physics math, customer order matching,
 * and difficulty curves for Cremello 3D: Pixar Gelato Chef. Tested directly via node:test.
 */

export type GamePhase = 'title' | 'playing' | 'paused' | 'victory' | 'gameover';

export type GameMode = 'order_rush' | 'coppa_fiesta';

export type ChefVariant = 'pistachio' | 'berry' | 'caramel';

export type GelatoFlavor = 'pistachio' | 'pink_berry' | 'caramel' | 'cacao_croissant';

export type ItemKind = 'scoop' | 'bonus' | 'espresso' | 'hazard';

export interface ArenaBounds {
  halfWidth: number;
  halfDepth: number;
}

export interface WaveDifficulty {
  wave: number;
  spawnInterval: number;
  fallSpeedMultiplier: number;
  hazardChance: number;
  bonusChance: number;
  espressoChance: number;
}

export interface CustomerOrder {
  id: number;
  stationIndex: number;
  flavors: GelatoFlavor[];
  patience: number;
  maxPatience: number;
}

export const GAME_CONFIG = {
  maxLives: 3,
  victoryScoreOrderRush: 3000,
  victoryScoreFiesta: 2500,
  arenaBounds: { halfWidth: 4.8, halfDepth: 2.35 } as ArenaBounds,
  playerMoveSpeed: 7.8,
  playerCatchRadius: 0.96,
  serveZoneZ: -1.65,
  dashSpeed: 17.5,
  dashDuration: 0.18,
  dashCooldown: 1.35,
  feverDuration: 6.0,
  maxVisibleStackScoops: 5,
};

export const ORDERABLE_FLAVORS: GelatoFlavor[] = ['pistachio', 'pink_berry', 'caramel'];

/**
 * Clamp the player character smoothly within the courtyard marble floor bounds.
 */
export function clampPlayerPosition(
  x: number,
  z: number,
  bounds: ArenaBounds = GAME_CONFIG.arenaBounds
): { x: number; z: number } {
  return {
    x: Math.max(-bounds.halfWidth, Math.min(bounds.halfWidth, x)),
    z: Math.max(-bounds.halfDepth, Math.min(bounds.halfDepth, z)),
  };
}

/**
 * Normalize directional input for steady speed in diagonal movement and dash bursts.
 */
export function computeMovementVector(
  inputX: number,
  inputZ: number,
  speed: number
): { vx: number; vz: number } {
  const len = Math.hypot(inputX, inputZ);
  if (len <= 0.0001) {
    return { vx: 0, vz: 0 };
  }
  return {
    vx: (inputX / len) * speed,
    vz: (inputZ / len) * speed,
  };
}

/**
 * Compute score award and updated combo multiplier when catching a scoop or power-up.
 */
export function computeCatchOutcome(
  kind: ItemKind,
  currentCombo: number,
  feverActive = false
): { points: number; nextCombo: number; multiplier: number } {
  if (kind === 'hazard') {
    return { points: 0, nextCombo: 0, multiplier: 1 };
  }
  const nextCombo = currentCombo + 1;
  const multiplier = Math.min(5, 1 + Math.floor(nextCombo / 3));
  const basePoints = kind === 'bonus' ? 220 : kind === 'espresso' ? 150 : 100;
  const feverBoost = feverActive ? 2 : 1;
  return {
    points: basePoints * multiplier * feverBoost,
    nextCombo,
    multiplier,
  };
}

/**
 * Smooth escalating difficulty wave based on elapsed game seconds.
 */
export function computeWaveDifficulty(elapsedSeconds: number): WaveDifficulty {
  const safeTime = Math.max(0, elapsedSeconds);
  const wave = Math.min(6, 1 + Math.floor(safeTime / 18));
  const spawnInterval = Math.max(0.42, 1.05 - (wave - 1) * 0.12);
  const fallSpeedMultiplier = 1 + (wave - 1) * 0.16;
  const hazardChance = Math.min(0.32, 0.13 + (wave - 1) * 0.035);
  const bonusChance = 0.11;
  const espressoChance = 0.08;
  return {
    wave,
    spawnInterval,
    fallSpeedMultiplier,
    hazardChance,
    bonusChance,
    espressoChance,
  };
}

/**
 * 2D horizontal disc distance collision check (XZ plane) with height window.
 */
export function resolveCatchCollision(
  playerX: number,
  playerZ: number,
  catchRadius: number,
  itemX: number,
  itemY: number,
  itemZ: number,
  itemRadius: number
): boolean {
  if (itemY > 1.45 || itemY < 0.05) {
    return false;
  }
  const dx = playerX - itemX;
  const dz = playerZ - itemZ;
  const threshold = catchRadius + itemRadius;
  return dx * dx + dz * dz <= threshold * threshold;
}

/**
 * Generate a 2- or 3-scoop customer order deterministically from seed & wave.
 */
export function createCustomerOrder(
  id: number,
  stationIndex: number,
  wave: number,
  rng: () => number = Math.random
): CustomerOrder {
  const count = wave >= 3 && rng() > 0.45 ? 3 : 2;
  const flavors: GelatoFlavor[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(rng() * ORDERABLE_FLAVORS.length) % ORDERABLE_FLAVORS.length;
    flavors.push(ORDERABLE_FLAVORS[idx]);
  }
  const maxPatience = Math.max(20, 34 - (wave - 1) * 2.2);
  return {
    id,
    stationIndex,
    flavors,
    patience: maxPatience,
    maxPatience,
  };
}

/**
 * Check if the player's currently stacked scoops contain all required flavors for an order
 * (order-independent multiset check so catching is fun and never overly punishing).
 */
export function doesStackFulfillOrder(
  stackedFlavors: GelatoFlavor[],
  requiredFlavors: GelatoFlavor[]
): boolean {
  if (requiredFlavors.length === 0 || stackedFlavors.length < requiredFlavors.length) {
    return false;
  }
  const available = [...stackedFlavors];
  for (const req of requiredFlavors) {
    const foundIdx = available.indexOf(req);
    if (foundIdx === -1) return false;
    available.splice(foundIdx, 1);
  }
  return true;
}

/**
 * Calculate points & tip bonus for serving a customer order at the counter.
 */
export function computeServeOrderPoints(
  order: CustomerOrder,
  currentCombo: number,
  feverActive = false
): { totalPoints: number; nextCombo: number } {
  const nextCombo = currentCombo + 2;
  const baseOrderValue = order.flavors.length * 160;
  const patienceRatio = Math.max(0, Math.min(1, order.patience / Math.max(1, order.maxPatience)));
  const speedTip = Math.round(patienceRatio * 140);
  const multiplier = Math.min(4, 1 + Math.floor(nextCombo / 4));
  const feverBoost = feverActive ? 2 : 1;
  return {
    totalPoints: (baseOrderValue + speedTip) * multiplier * feverBoost,
    nextCombo,
  };
}

/**
 * Compute gentle horizontal magnet pull toward the player during Golden Croissant Sugar Rush.
 */
export function computeMagnetPull(
  playerX: number,
  playerZ: number,
  itemX: number,
  itemZ: number,
  strength: number,
  dt: number
): { dx: number; dz: number } {
  const diffX = playerX - itemX;
  const diffZ = playerZ - itemZ;
  const dist = Math.hypot(diffX, diffZ);
  if (dist < 0.05 || dist > 4.2) {
    return { dx: 0, dz: 0 };
  }
  const pull = Math.min(dist, strength * dt);
  return {
    dx: (diffX / dist) * pull,
    dz: (diffZ / dist) * pull,
  };
}

/**
 * Format elapsed gameplay seconds cleanly as MM:SS.
 */
export function formatGameTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
