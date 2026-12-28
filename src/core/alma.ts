// Déplacement et ruée.
import type { GameEvent } from './events.ts';
import type { Input } from './input.ts';
import { clamp } from './math.ts';
import type { Tuning } from './tuning.ts';
import type { GameState } from './types.ts';

export const moveAlma = (s: GameState, input: Input, t: Tuning, ev: GameEvent[]): void => {
  const a = s.alma;
  const c = t.alma;
  if (a.invuln > 0) a.invuln--;
  if (a.hurtInvuln > 0) a.hurtInvuln--;
  if (a.fireCooldown > 0) a.fireCooldown--;
  if (a.dash === 0 && a.dashCooldown > 0) a.dashCooldown--;
  a.aim = input.aim;
  // Le double d'Alma continue sa marche, sans ruer : ce qu'il aurait pris, elle l'a frôlé.
  if (a.ghost > 0) {
    a.ghost--;
    a.ghostX = clamp(a.ghostX + a.ghostVx, c.margin, t.arena.width - c.margin);
    a.ghostY = clamp(a.ghostY + a.ghostVy, c.margin, t.arena.height - c.margin);
  }

  const len = Math.hypot(input.moveX, input.moveY);
  const mx = len > 1 ? input.moveX / len : input.moveX;
  const my = len > 1 ? input.moveY / len : input.moveY;

  if (a.dashBuffer > 0 && a.dash === 0 && a.dashCooldown === 0) {
    const moving = len > 0.01;
    a.dashX = moving ? mx / Math.hypot(mx, my) : Math.cos(input.aim);
    a.dashY = moving ? my / Math.hypot(mx, my) : Math.sin(input.aim);
    a.dash = c.dashSteps;
    a.invuln = c.dashInvuln;
    a.dashBuffer = 0;
    // Pas de frôlement juste après un coup reçu.
    if (a.hurtInvuln === 0) {
      const [vx, vy] = [mx * c.speed, my * c.speed];
      Object.assign(a, { ghost: c.graze, ghostX: a.x + vx, ghostY: a.y + vy, ghostVx: vx, ghostVy: vy });
    }
    ev.push({ type: 'dash', x: a.x, y: a.y, dx: a.dashX, dy: a.dashY });
  }

  // La vitesse lissée sert à anticiper. Pendant la ruée, elle vaut la vitesse de marche.
  let vx = mx * c.speed;
  let vy = my * c.speed;
  if (a.dash > 0) {
    a.dash--;
    a.x += (a.dashX * c.dashLength) / c.dashSteps;
    a.y += (a.dashY * c.dashLength) / c.dashSteps;
    vx = a.dashX * c.speed;
    vy = a.dashY * c.speed;
    if (a.dash === 0) a.dashCooldown = c.dashCooldown;
  } else {
    a.x += vx;
    a.y += vy;
  }
  a.vx = a.vx * 0.85 + vx * 0.15;
  a.vy = a.vy * 0.85 + vy * 0.15;
  a.x = clamp(a.x, c.margin, t.arena.width - c.margin);
  a.y = clamp(a.y, c.margin, t.arena.height - c.margin);
};
