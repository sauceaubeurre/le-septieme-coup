// Les touches au retour, les crans, le Septième Coup et la fin de salve.
import { damageEnemy } from './damage.ts';
import type { GameEvent } from './events.ts';
import { testReturn } from './hit.ts';
import type { HitInfo } from './hit.ts';
import { dist } from './math.ts';
import type { Flight } from './recall.ts';
import type { Tuning } from './tuning.ts';
import type { Enemy, GameState } from './types.ts';

const light = (s: GameState, e: Enemy, hit: HitInfo, t: Tuning, ev: GameEvent[]): void => {
  if (e.sevenIn === 0 && !e.sevenDone) e.notchDamage += hit.damage;
  const salvo = s.salvo;
  if (!hit.notch || !salvo) return;
  e.notches++;
  e.notchAge = 0;
  salvo.best = Math.max(salvo.best, e.notches);
  if (e.notches < t.seven.notches || e.sevenDone || e.sevenIn > 0 || e.sevenCooldown > 0) return;
  // Le premier gèle tout ; les suivants partent 100 ms plus tard.
  // Le décompte ne tourne pas pendant le gel : 100 ms après le premier.
  e.sevenIn = salvo.froze ? t.seven.delay + 2 : 2;
  if (!salvo.froze) { s.freeze = t.seven.freeze; salvo.froze = true; }
  ev.push({ type: 'sixth', enemy: e.id, x: e.x, y: e.y });
};

/** Balle par balle dans l'ordre du tir, puis de la cible la plus proche à la plus lointaine. */
export const resolveReturns = (s: GameState, flights: Flight[], t: Tuning, ev: GameEvent[]): void => {
  for (const flight of flights) {
    const b = flight.ball;
    const found: { e: Enemy; hit: HitInfo; d: number }[] = [];
    for (const e of s.enemies) {
      if (b.hit.includes(e.id)) continue;
      const hit = testReturn(b, e, flight, s.alma, t);
      if (hit) found.push({ e, hit, d: dist(flight.fromX, flight.fromY, e.x, e.y) });
    }
    found.sort((p, q) => p.d - q.d || p.e.id - q.e.id);
    for (const { e, hit } of found) {
      b.hit.push(e.id);
      damageEnemy(s, e, hit.damage, ev);
      light(s, e, hit, t, ev);
      ev.push({ type: 'hit', ball: b.id, enemy: e.id, kind: e.kind, damage: hit.damage, heat: hit.heat,
        side: hit.side, notches: e.notches, x: e.x, y: e.y });
    }
    if (!flight.arrived || !s.salvo) continue;
    Object.assign(b, { state: 'chamber', host: -1, red: false, doused: false, hit: [] });
    s.salvo.left--;
    s.salvo.first = true;
    ev.push({ type: 'back', ball: b.id, x: b.x, y: b.y });
  }
};

const release = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  const total = e.notchDamage;
  damageEnemy(s, e, total, ev);
  e.notches = 0;
  e.notchDamage = 0;
  e.sevenDone = true;
  // Une armure déjà ouverte pour de bon le reste.
  if (e.shielded) e.open = Math.max(e.open, t.seven.openSteps);
  if (e.kind === 'prelate') e.sevenCooldown = t.seven.bossCooldown;
  ev.push({ type: 'seventh', enemy: e.id, damage: total, angle: e.facing + Math.PI, x: e.x, y: e.y });
  const half = Math.max(1, Math.round(total * t.seven.splashFactor));
  for (const f of s.enemies) {
    if (f === e || f.hp <= 0 || dist(e.x, e.y, f.x, f.y) > t.seven.splashRadius + f.radius) continue;
    damageEnemy(s, f, half, ev);
    ev.push({ type: 'splash', enemy: f.id, damage: half, x: f.x, y: f.y });
  }
};

export const tickSevens = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const e of s.enemies) {
    if (e.sevenIn === 0) continue;
    e.sevenIn--;
    if (e.sevenIn === 0) release(s, e, t, ev);
  }
};

/** Fin de salve : les crans s'éteignent, puis les morts quittent l'arène. */
export const endSalvo = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  if (s.salvo && s.salvo.left === 0) {
    ev.push({ type: 'salvoEnd', balls: s.salvo.balls.length, best: s.salvo.best });
    s.salvo = null;
  }
  if (s.salvo) return;
  for (const e of s.enemies) {
    if (e.sevenIn > 0) continue;
    if (t.rules.notchMemory === 0 || e.notchAge > t.rules.notchMemory) { e.notches = 0; e.notchDamage = 0; }
    e.sevenDone = false;
  }
  s.enemies = s.enemies.filter((e) => e.hp > 0 || e.sevenIn > 0);
};
