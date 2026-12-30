// Tous les nombres du combat, en un seul endroit (GDD § 4 et § 9).
import { BASE_CARDS } from './effects/cards.ts';
import type { Card } from './effects/cards.ts';
import { PRELATE } from './tuning-boss.ts';
import type { BossSpec } from './tuning-boss.ts';
import { MINIONS, RINGER, RUSH, THURIFER } from './tuning-foes.ts';
import type { MinionSpec, Ringer, Rush, Thurifer } from './tuning-foes.ts';
import type { MinionKind } from './types.ts';
import { deg, ms, perSecond } from './units.ts';

export interface Tuning {
  arena: { width: number; height: number };
  B: number;
  /** Test solo sans talents (F1) : multiplie les coups qu'Alma porte. 1 : référence officielle. */
  boost: number;
  alma: { radius: number; hp: number; speed: number; dashLength: number; dashSteps: number; dashInvuln: number;
    dashCooldown: number; hurtInvuln: number; startX: number; startY: number; margin: number; buffer: number;
    /** Frôler : la ruée doit partir au plus tant de pas avant le coup qui aurait touché. */
    graze: number };
  ball: { count: number; cooldown: number; speed: number; range: number; fleshDamage: number; stun: number;
    stunImmunity: number; outReach: number; backReach: number; stagger: number; wallMargin: number };
  heat: { redDistance: number; whiteRadius: number; cold: number; white: number };
  shield: { frontHalf: number; backFrom: number; front: number; back: number; hostBehind: number };
  seven: { notches: number; freeze: number; delay: number; splashRadius: number; splashFactor: number;
    openSteps: number; openFactor: number; bossCooldown: number };
  rules: { openBarrel: boolean; coldLead: boolean; notchMemory: number; whistle: boolean; penitents: boolean };
  /** Le temps de réagir : à ce pas de son annonce, un coup regarde où la ruée d'Alma la pose (GDD § 9). */
  recheck: number;
  /** Dans la foule, pas plus de coups annoncés ou portés à la fois (le Prélat à part). */
  crowdAttackers: number;
  minions: Record<MinionKind, MinionSpec>;
  ringer: Ringer;
  thurifer: Thurifer;
  rush: Rush;
  boss: BossSpec;
  /** L'équipement porté : des fiches à cinq champs que le moteur d'effets applique. */
  cards: readonly Card[];
  waves: { interval: number; cap: number; bossAt: number; bossX: number; bossY: number; ringers: number; thurifers: number;
    whistleAt: number; whistleInterval: number; whistleCap: number; leftX: number; rightX: number; clear: number;
    /** Le train repart à ce pas-là (0 : jamais), et prévient `warning` pas avant. */
    leaves: number; warning: number;
    /** Qui attend à l'entrée, puis les vagues qui se relaient. */
    opening: readonly MinionKind[]; list: readonly (readonly MinionKind[])[] };
}

export const DEFAULT_TUNING: Tuning = {
  arena: { width: 1280, height: 720 },
  B: 17,
  boost: 1,
  alma: { radius: 10, hp: 5, speed: perSecond(260), dashLength: 140, dashSteps: ms(183), dashInvuln: ms(150),
    dashCooldown: ms(600), hurtInvuln: ms(1200), startX: 240, startY: 360, margin: 14, buffer: ms(100), graze: ms(150) },
  ball: { count: 6, cooldown: ms(150), speed: perSecond(1400), range: 520, fleshDamage: 3, stun: ms(350),
    stunImmunity: ms(2000), outReach: 4, backReach: 24, stagger: ms(50), wallMargin: 4 },
  heat: { redDistance: 96, whiteRadius: 120, cold: 0.5, white: 2 },
  shield: { frontHalf: deg(60), backFrom: deg(120), front: 0.25, back: 1.5, hostBehind: deg(90) },
  seven: { notches: 6, freeze: ms(100), delay: ms(100), splashRadius: 120, splashFactor: 0.5,
    openSteps: ms(3000), openFactor: 1.5, bossCooldown: ms(4000) },
  rules: { openBarrel: true, coldLead: true, notchMemory: 0, whistle: true, penitents: true },
  recheck: ms(300),
  crowdAttackers: 4,
  minions: MINIONS,
  ringer: RINGER,
  thurifer: THURIFER,
  rush: RUSH,
  boss: PRELATE,
  cards: BASE_CARDS,
  waves: { interval: ms(9000), cap: 14, bossAt: ms(30000), bossX: 1200, bossY: 360, ringers: 1, thurifers: 2,
    whistleAt: ms(100000), whistleInterval: ms(3000), whistleCap: 28, leftX: 30, rightX: 1250, clear: 200,
    leaves: ms(150000), warning: ms(20000),
    opening: Array<MinionKind>(8).fill('penitent'),
    // Duellistes, encensoir, cloche, rangs blindés.
    list: [
      ['penitent', 'penitent', 'penitent', 'penitent', 'duelist'],
      ['shield', 'thurifer', 'penitent', 'shield'],
      ['penitent', 'penitent', 'penitent', 'ringer', 'duelist'],
      ['shield', 'penitent', 'penitent', 'shield'],
    ] },
};
