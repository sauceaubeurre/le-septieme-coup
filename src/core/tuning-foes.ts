// Les ennemis de Croix-Basse (GDD § 9).
import { deg, ms, perSecond } from './units.ts';

export interface MinionSpec {
  radius: number; rise: number; hp: number; speed: number; turn: number; shielded: boolean;
  reach: number; halfArc: number; stopAt: number; attackFrom: number;
  tele: number; strike: number; recover: number; rest: number; restJitter: number;
}
export interface Rush { speed: number; hit: number; lead: number; leadPerPx: number }
/** Le Sonneur : il garde ses distances et relève les morts à la cloche. */
export interface Ringer { near: number; far: number; first: number; every: number; retry: number; raises: number;
  rising: number; ring: number;
  /** Vie rendue au Prélat par une cloche menée au bout (0 : rien). */
  heal: number }
/** Le Thuriféraire : il rôde près du plomb, le refroidit, et jette une braise lente. */
export interface Thurifer { chill: number; keep: number; hold: number; range: number; first: number; every: number; retry: number;
  speed: number; radius: number; life: number; back: number; backDamage: number;
  /** Le nuage jeté sur le plomb planté (every à 0 : pas de nuage). */
  cloud: { first: number; every: number; delay: number; life: number } }

// `rise` : hauteur du dessin à l'écran (62 à 66 px) / 0,75, moins le rayon.
const BASE = { turn: 9, shielded: false, halfArc: deg(35) };

export const MINIONS: Record<'penitent' | 'shield' | 'duelist' | 'ringer' | 'thurifer', MinionSpec> = {
  penitent: {
    ...BASE, rise: 67, radius: 16, hp: 40, speed: perSecond(70), reach: 58, stopAt: 48, attackFrom: 58,
    tele: ms(500), strike: ms(83), recover: ms(600), rest: ms(833), restJitter: ms(667),
  },
  shield: {
    ...BASE, rise: 70, radius: 18, hp: 60, speed: perSecond(55), turn: perSecond(deg(120)), shielded: true,
    reach: 62, stopAt: 52, attackFrom: 62, tele: ms(600), strike: ms(83), recover: ms(700), rest: ms(1000), restJitter: ms(667),
  },
  duelist: {
    ...BASE, rise: 73, radius: 15, hp: 60, speed: perSecond(190), reach: 320, halfArc: deg(29), stopAt: 230, attackFrom: 300,
    tele: ms(450), strike: ms(533), recover: ms(700), rest: ms(1500), restJitter: ms(667),
  },
  ringer: {
    ...BASE, rise: 67, radius: 16, hp: 50, speed: perSecond(60), reach: 0, stopAt: 0, attackFrom: 0,
    tele: ms(800), strike: ms(83), recover: ms(600), rest: ms(500), restJitter: 0,
  },
  thurifer: {
    ...BASE, rise: 73, radius: 15, hp: 50, speed: perSecond(65), reach: 0, stopAt: 0, attackFrom: 0,
    tele: ms(500), strike: ms(83), recover: ms(700), rest: ms(500), restJitter: 0,
  },
};

export const RINGER: Ringer = {
  near: 260, far: 430, first: ms(3000), every: ms(6000), retry: ms(4000), raises: 3, rising: ms(600), ring: 52, heal: 150,
};
export const THURIFER: Thurifer = {
  chill: 90, keep: 170, hold: 260, range: 430, first: ms(1500), every: ms(2500), retry: ms(1500),
  speed: perSecond(200), radius: 9, life: ms(4000), back: perSecond(600), backDamage: 2,
  cloud: { first: ms(1500), every: ms(2500), delay: ms(500), life: ms(3000) },
};
export const RUSH: Rush = { speed: perSecond(600), hit: 25, lead: 27, leadPerPx: 1 / 10 };
