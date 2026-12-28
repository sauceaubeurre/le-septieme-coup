// Le combat de référence du Milestone 1 (GDD § 9).
import { deg, ms, perSecond } from './units.ts';

export interface MinionSpec {
  radius: number; hp: number; speed: number; turn: number; shielded: boolean;
  reach: number; halfArc: number; stopAt: number; attackFrom: number;
  tele: number; strike: number; recover: number; rest: number; restJitter: number;
}
export interface Rush { speed: number; hit: number; lead: number; leadPerPx: number }

export interface BossSpec {
  radius: number; hp: number; speed: number; turn: number; stopAt: number;
  behindArc: number; behindRange: number; behindSteps: number;
  /** Hors de son dos, le compte redescend d'autant par pas au lieu de repartir de zéro. */
  behindDecay: number;
  nearRange: number; censerFrom: number; censerChance: number; meleeChance: number;
  farFrom: number; rest: number; restFar: number; recover: number; strike: number;
  tele: { sweep: number; charge: number; wave: number; censer: number; spin: number };
  sweepRange: number; sweepHalf: number; spinRange: number; spinReaction: number;
  charge: { speed: number; max: number; hit: number; wall: number; stunned: number; lead: number; leadPerPx: number };
  ring: { speed: number; max: number; half: number };
  censer: { radius: number; leads: readonly number[] };
}

export const MINIONS: { penitent: MinionSpec; shield: MinionSpec; duelist: MinionSpec } = {
  penitent: {
    radius: 16, hp: 40, speed: perSecond(70), turn: 9, shielded: false,
    reach: 58, halfArc: deg(35), stopAt: 48, attackFrom: 58,
    tele: ms(500), strike: ms(83), recover: ms(600), rest: ms(833), restJitter: ms(667),
  },
  shield: {
    radius: 18, hp: 60, speed: perSecond(55), turn: perSecond(deg(120)), shielded: true,
    reach: 62, halfArc: deg(35), stopAt: 52, attackFrom: 62,
    tele: ms(600), strike: ms(83), recover: ms(700), rest: ms(1000), restJitter: ms(667),
  },
  duelist: {
    radius: 15, hp: 60, speed: perSecond(190), turn: 9, shielded: false,
    reach: 320, halfArc: deg(29), stopAt: 230, attackFrom: 300,
    tele: ms(450), strike: ms(533), recover: ms(700), rest: ms(1500), restJitter: ms(667),
  },
};

export const RUSH: Rush = { speed: perSecond(600), hit: 25, lead: 27, leadPerPx: 1 / 10 };

export const PRELATE: BossSpec = {
  radius: 44, hp: 4200, speed: perSecond(80), turn: perSecond(deg(70)), stopAt: 120,
  behindArc: deg(120), behindRange: 260, behindSteps: ms(1200), behindDecay: 0.25,
  nearRange: 230, censerFrom: 170, censerChance: 1 / 3, meleeChance: 0.7,
  farFrom: 200, rest: ms(1000), restFar: ms(300), recover: ms(500), strike: ms(83),
  tele: { sweep: ms(700), charge: ms(700), wave: ms(800), censer: ms(700), spin: ms(600) },
  sweepRange: 170, sweepHalf: deg(120), spinRange: 170, spinReaction: ms(300),
  charge: { speed: perSecond(520), max: 500, hit: 54, wall: 50, stunned: ms(1200), lead: 42, leadPerPx: 1 / 8.7 },
  ring: { speed: perSecond(300), max: 420, half: 14 },
  censer: { radius: 62, leads: [26, 42, 58] },
};
