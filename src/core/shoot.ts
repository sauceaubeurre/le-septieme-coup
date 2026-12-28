// Le tir : départ, vol à l'aller, plantage.
import { damageEnemy } from './damage.ts';
import type { GameEvent } from './events.ts';
import type { Input } from './input.ts';
import { angleDiff, clamp, dist, segDist } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { Ball, Enemy, GameState } from './types.ts';

export const fire = (s: GameState, input: Input, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  const locked = t.rules.openBarrel && s.salvo !== null && !s.salvo.first;
  if (!(input.fire || a.fireBuffer > 0) || a.fireCooldown > 0 || locked) return;
  const b = s.balls.find((ball) => ball.state === 'chamber');
  if (!b) return;
  Object.assign(b, {
    state: 'out', x: a.x, y: a.y, vx: Math.cos(a.aim) * t.ball.speed, vy: Math.sin(a.aim) * t.ball.speed,
    travelled: 0, fromX: a.x, fromY: a.y, red: !t.rules.coldLead, host: -1, order: s.shots++, hit: [],
  });
  a.fireCooldown = t.ball.cooldown;
  a.fireBuffer = 0;
  ev.push({ type: 'shot', ball: b.id, angle: a.aim, x: a.x, y: a.y });
};

/** Vrai si le bouclier arrête la balle : il couvre l'avant de son porteur. */
const blocked = (e: Enemy, b: Ball, t: Tuning): boolean =>
  e.shielded && e.open === 0 && Math.abs(angleDiff(Math.atan2(b.y - e.y, b.x - e.x), e.facing)) <= t.shield.frontHalf;

const graze = (s: GameState, e: Enemy, t: Tuning, ev: GameEvent[]): void => {
  ev.push({ type: 'graze', enemy: e.id, x: e.x, y: e.y });
  damageEnemy(s, e, t.ball.fleshDamage, ev);
  if (e.kind === 'prelate' || e.immune > 0) return;
  e.stun = t.ball.stun;
  e.immune = t.ball.stunImmunity;
  // L'étourdissement coupe le coup. Annoncé, il est annulé ; déjà parti, l'ennemi récupère. Une récupération continue.
  if (e.phase === 'tele') { e.phase = 'walk'; e.time = 0; e.rest = 30; }
  else if (e.phase === 'act') { e.phase = 'rec'; e.time = 0; e.duration = t.minions[e.kind].recover; }
};

const advance = (s: GameState, b: Ball, t: Tuning, ev: GameEvent[]): void => {
  const nx = b.x + b.vx;
  const ny = b.y + b.vy;
  const touched = s.enemies
    .filter((e) => e.hp > 0 && !b.hit.includes(e.id) && segDist(e.x, e.y, b.x, b.y, nx, ny) <= e.radius + t.ball.outReach)
    .sort((p, q) => dist(b.x, b.y, p.x, p.y) - dist(b.x, b.y, q.x, q.y) || p.id - q.id);
  for (const e of touched) {
    if (blocked(e, b, t)) {
      b.host = e.id;
      b.hostAngle = angleDiff(Math.atan2(b.y - e.y, b.x - e.x), e.facing);
      b.state = 'planted';
      stick(b, e);
      ev.push({ type: 'plant', ball: b.id, where: 'shield', x: b.x, y: b.y });
      return;
    }
    b.hit.push(e.id);
    graze(s, e, t, ev);
  }
  b.x = nx;
  b.y = ny;
  b.travelled += t.ball.speed;
  const { width, height } = t.arena;
  const m = t.ball.wallMargin;
  const out = nx < m || nx > width - m || ny < m || ny > height - m;
  if (!out && b.travelled < t.ball.range) return;
  b.x = clamp(nx, m, width - m);
  b.y = clamp(ny, m, height - m);
  b.state = 'planted';
  ev.push({ type: 'plant', ball: b.id, where: out ? 'wall' : 'ground', x: b.x, y: b.y });
};

const stick = (b: Ball, e: Enemy): void => {
  b.x = e.x + Math.cos(e.facing + b.hostAngle) * e.radius;
  b.y = e.y + Math.sin(e.facing + b.hostAngle) * e.radius;
};

export const flyOut = (s: GameState, t: Tuning, ev: GameEvent[]): void => {
  for (const b of s.balls) if (b.state === 'out') advance(s, b, t, ev);
};

/** Rappelée, mais pas encore partie : elle reste accrochée le temps de son tour. */
const waiting = (s: GameState, b: Ball, t: Tuning): boolean =>
  b.state === 'return' && s.salvo !== null && s.salvo.balls.indexOf(b.id) * t.ball.stagger >= s.salvo.time;

/** Les balles plantées dans un bouclier suivent leur porteur, ou tombent s'il n'en a plus. */
export const followHosts = (s: GameState, t: Tuning): void => {
  for (const b of s.balls) {
    if (b.host < 0 || !(b.state === 'planted' || waiting(s, b, t))) continue;
    const e = s.enemies.find((x) => x.id === b.host);
    if (!e || e.hp <= 0 || e.open > 0) b.host = -1;
    else stick(b, e);
  }
};
