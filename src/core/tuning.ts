// Tous les nombres du combat, en un seul endroit (GDD § 4 et § 9).
import { deg, ms, perSecond } from './units.ts';
import { MINIONS, PRELATE, RUSH } from './tuning-foes.ts';
import type { BossSpec, MinionSpec, Rush } from './tuning-foes.ts';

export interface Tuning {
  arena: { width: number; height: number };
  B: number;
  alma: { radius: number; hp: number; speed: number; dashLength: number; dashSteps: number; dashInvuln: number;
    dashCooldown: number; hurtInvuln: number; startX: number; startY: number; margin: number; buffer: number };
  ball: { count: number; cooldown: number; speed: number; range: number; fleshDamage: number; stun: number;
    stunImmunity: number; outReach: number; backReach: number; stagger: number; wallMargin: number };
  heat: { redDistance: number; whiteRadius: number; cold: number; white: number };
  shield: { frontHalf: number; backFrom: number; front: number; back: number; hostBehind: number };
  seven: { notches: number; freeze: number; delay: number; splashRadius: number; splashFactor: number;
    openSteps: number; openFactor: number; bossCooldown: number };
  rules: { openBarrel: boolean; coldLead: boolean; returnsFollow: boolean; emptyAutoRecall: boolean;
    notchMemory: number; whistle: boolean };
  /** Dans la foule, pas plus de coups annoncés ou portés à la fois (le Prélat à part). */
  crowdAttackers: number;
  minions: { penitent: MinionSpec; shield: MinionSpec; duelist: MinionSpec };
  rush: Rush;
  boss: BossSpec;
  waves: { interval: number; cap: number; bossAt: number; bossX: number; bossY: number;
    whistleAt: number; whistleInterval: number; whistleCap: number; leftX: number; rightX: number; clear: number };
}

export const DEFAULT_TUNING: Tuning = {
  arena: { width: 1280, height: 720 },
  B: 20,
  alma: { radius: 10, hp: 5, speed: perSecond(260), dashLength: 140, dashSteps: ms(183), dashInvuln: ms(150),
    dashCooldown: ms(600), hurtInvuln: ms(800), startX: 240, startY: 360, margin: 14, buffer: ms(100) },
  ball: { count: 6, cooldown: ms(150), speed: perSecond(1400), range: 520, fleshDamage: 3, stun: ms(350),
    stunImmunity: ms(2000), outReach: 4, backReach: 24, stagger: ms(50), wallMargin: 4 },
  heat: { redDistance: 96, whiteRadius: 120, cold: 0.5, white: 2 },
  shield: { frontHalf: deg(60), backFrom: deg(120), front: 0.25, back: 1.5, hostBehind: deg(90) },
  seven: { notches: 6, freeze: ms(100), delay: ms(100), splashRadius: 120, splashFactor: 0.5,
    openSteps: ms(3000), openFactor: 1.5, bossCooldown: ms(4000) },
  rules: { openBarrel: true, coldLead: true, returnsFollow: true, emptyAutoRecall: false, notchMemory: 0, whistle: true },
  crowdAttackers: 4,
  minions: MINIONS,
  rush: RUSH,
  boss: PRELATE,
  waves: { interval: ms(9000), cap: 14, bossAt: ms(30000), bossX: 1200, bossY: 360,
    whistleAt: ms(100000), whistleInterval: ms(3000), whistleCap: 28, leftX: 30, rightX: 1250, clear: 200 },
};
