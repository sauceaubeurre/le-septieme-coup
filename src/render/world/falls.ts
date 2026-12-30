// La chute des encensoirs : une part de 0 à 1, qui rejoint 1 à l'impact réel même si le coup attend en route.
import type { Zone } from '../../core/index.ts';
import type { Frame } from '../contracts.ts';
import type { World } from './world.ts';

export interface Fall { shown: number; at: number }

export const fallKey = (z: Zone): string => `${z.x.toFixed(2)} ${z.y.toFixed(2)}`;

/** Avance la part restante au rythme de ce qu'il reste avant l'impact : plus lente si l'attente s'ajoute. */
export const fallStep = (shown: number, elapsed: number, remaining: number): number =>
  shown + (1 - shown) * Math.min(1, elapsed / Math.max(1, remaining + elapsed));

export const trackFalls = (world: World, f: Frame): void => {
  const seen = new Set<string>();
  const now = f.state.clock + f.alpha;
  for (const z of f.state.zones) {
    const key = fallKey(z);
    seen.add(key);
    const remaining = z.delay - z.time + z.hold - f.alpha;
    const before = world.falls.get(key) ?? { shown: Math.min(1, z.time / z.delay), at: now };
    world.falls.set(key, { shown: fallStep(before.shown, Math.max(0, now - before.at), remaining), at: now });
  }
  for (const key of world.falls.keys()) if (!seen.has(key)) world.falls.delete(key);
};
