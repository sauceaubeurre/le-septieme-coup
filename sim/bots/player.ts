// Un robot qui joue : choisir sa cible, tirer à côté du bouclier, se placer, s'écarter, rappeler, piocher.
import { dist } from '../../src/core/index.ts';
import type { Enemy, GameState, Input, Tuning } from '../../src/core/index.ts';
import { nearest, pickTarget, wantsRecall } from './choice.ts';
import { beside } from './aside.ts';
import { dodge } from './dodge.ts';
import { cloudComing } from './lead.ts';
import type { Memory } from './memory.ts';
import { goalOf, steer } from './move.ts';
import type { Scene } from './move.ts';
import type { Profile } from './profiles.ts';
import { swingAim } from './shovel.ts';
import { stall } from './stall.ts';
import { lodged } from './stick.ts';

export const play = (s: GameState, t: Tuning, p: Profile, m: Memory, live: Enemy[]): Input => {
  const a = s.alma;
  const near = nearest(s, live)!;
  const boss = live.find((e) => e.kind === 'prelate');
  const target = pickTarget(s, t, p, live, near, boss);
  const closed = target.shielded && target.open === 0;
  const d = dist(a.x, a.y, target.x, target.y);
  let aim = Math.atan2(target.y - a.y, target.x - a.x);
  if (closed && !p.through && p.mode !== 'none') {
    // Viser à côté du bouclier : les balles le longent, pieds et tête, et se plantent derrière.
    aim = beside(a, target, m.side) + m.side * 0.05;
  }
  // Collé : on tire vers l'arrière, les balles reviendront à travers lui.
  if (p.mode === 'stick' && boss) aim = Math.atan2(a.y - boss.y, a.x - boss.x);
  // Sur le flanc, toute balle repasse par lui au retour : on peut viser la foule sans perdre un cran.
  const pest = p.flank && boss ? nearest(s, live.filter((e) => e !== boss)) : undefined;
  if (pest) aim = Math.atan2(pest.y - a.y, pest.x - a.x);
  aim += m.rng.gauss() * p.aimError;
  if (p.mode === 'none') aim = Math.atan2(near.y - a.y, near.x - a.x);

  const planted = s.balls.filter((b) => b.state === 'planted');
  const out = s.balls.filter((b) => b.state !== 'chamber').length;
  const chambers = s.balls.length - out;
  const room = p.single ? out === 0 : p.magazine ? out < p.magazine : true;
  const free = p.auto || (room && (p.spam || !s.salvo));
  const fire = !p.mute && free && chambers > 0 && d < t.ball.range + 100;

  const scene: Scene = { s, t, p, m, live, boss, target, closed, planted, out, chambers };
  const goal = goalOf(scene);
  let move = steer(scene, goal);
  let dash = goal.dash;
  if (p.reaction < Infinity) {
    const escape = dodge(s, t, p, m, move);
    move = escape.move;
    dash = escape.dash ?? dash;
  }

  const done = p.spam || p.single ? planted.length > 0
    : p.magazine ? out >= p.magazine && planted.length === out : planted.length === s.balls.length;
  const ready = (): boolean => (p.mode === 'stick' && boss
    ? lodged(scene, boss) || s.clock - m.lastShot > 170 : wantsRecall(s, t, p, m, target));
  // Un nuage qui tombe sur son plomb chaud n'attend pas que le barillet soit vide.
  const recall = !s.salvo && ((done && ready()) || cloudComing(s, t, p, m));
  // La ruée suit le déplacement : on ne la demande que prête, pour qu'elle ne parte pas plus tard.
  const free2 = a.dash === 0 && a.dashCooldown <= 1;
  const slow = stall(s, t, p, m);
  let jump = dash !== null && free2;
  if (slow) [move, jump] = [slow, true];
  else if (jump) move = dash!;
  else if (p.dashSpam && free2) jump = true;
  // La ruée à cadence fixe part dans le sens de la marche, sans rien regarder.
  else if (p.beat && free2 && s.clock % p.beat.every === p.beat.offset) jump = true;
  const swing = swingAim(s, t, p, m, live);
  return {
    moveX: move[0], moveY: move[1], aim: swing ?? aim, fire, dash: jump, recall: p.auto || recall, preview: false,
    shovel: swing !== null,
  };
};
