// Les quatorze façons de jouer de la ROADMAP. Valeurs reprises du calcul jetable (GDD § 2).
export type Movement = 'none' | 'still' | 'kite' | 'orbit' | 'place' | 'stick';

export interface Profile {
  id: string; label: string; panic: boolean;
  /** Pas avant de voir une annonce (Infinity : ne s'écarte jamais), erreur de visée, attaques ratées. */
  reaction: number; aimError: number; miss: number; mode: Movement;
  /** Distance visée, seuils de rappel (crans sur la cible, ou au total). */
  distance: number; need: number; total: number;
  grouped: boolean; spam: boolean; single: boolean; magazine: number; through: boolean;
  /** Variante « recharge automatique » : le rappel est demandé à chaque pas. */
  auto: boolean;
  /** « Collé au Prélat » : ne quitte jamais son centre, au lieu de danser au bord du trou de la volte. */
  nest: boolean;
  /** « Sur le flanc » : collé à son centre, à 105 degrés de son regard, entre balayage et volte. */
  flank: boolean;
  /** Le joueur ordinaire, qui garde en plus le Prélat entre 100 et 115 degrés de son regard. */
  band: boolean;
  /** Il compte ses pas dans le dos et en sort avant que la volte s'arme ; il y retourne pour le balayage. */
  dance: boolean;
}

const BASE: Omit<Profile, 'id' | 'label'> = {
  panic: false, reaction: 18, aimError: 0.07, miss: 0.25, mode: 'orbit', distance: 130, need: 4, total: 6,
  grouped: false, spam: false, single: false, magazine: 0, through: false, auto: false, nest: false, flank: false, band: false, dance: false,
};

const of = (id: string, label: string, over: Partial<Profile> = {}): Profile => ({ ...BASE, id, label, ...over });

export const PROFILES: readonly Profile[] = [
  of('idle', 'immobile', { reaction: Infinity, aimError: 0, miss: 0, mode: 'none' }),
  of('panic', 'au hasard', { panic: true, reaction: Infinity, mode: 'none' }),
  of('novice', 'débutant', { reaction: 27, aimError: 0.14, miss: 0.4, mode: 'place', distance: 170, need: 2, total: 2 }),
  of('average', 'correct', { mode: 'place', grouped: true }),
  of('expert', 'expert', {
    reaction: 9, aimError: 0.035, miss: 0.05, mode: 'place', distance: 105, need: 5, total: 9, grouped: true,
  }),
  of('standStill', 'sur place', { mode: 'still' }),
  of('backpedal', 'à reculons', { mode: 'kite' }),
  of('singleShot', 'balle par balle', { single: true }),
  of('halfSalvo', 'demi-salve', { mode: 'place', need: 2, total: 3, grouped: true, magazine: 3 }),
  of('spinBurst', 'rafale en tournant', { spam: true }),
  of('shieldBurst', 'rafale au bouclier', { mode: 'place', distance: 90, need: 1, total: 1, spam: true, through: true }),
  of('circle', 'ronde'),
  of('distant', 'loin', { mode: 'place', distance: 260, grouped: true }),
  of('through', 'traverse le bouclier', { mode: 'place', distance: 95, need: 5, grouped: true, through: true }),
];

/** Façons d'abuser d'un abri, ajoutées par le critique : elles se comparent à « correct » et « débutant ». */
export const EXPLOITS: readonly Profile[] = [
  of('stick', 'collé au Prélat', { mode: 'stick', grouped: true }),
  of('stickNovice', 'collé, débutant', {
    mode: 'stick', reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2,
  }),
  of('stickBlind', 'collé sans réflexe', { mode: 'stick', reaction: Infinity, grouped: true }),
  of('nest', 'niché dans le Prélat', { mode: 'stick', nest: true, grouped: true }),
  of('nestBlind', 'niché sans réflexe', { mode: 'stick', nest: true, reaction: Infinity, grouped: true }),
  of('flank', 'sur le flanc', { mode: 'stick', flank: true, grouped: true }),
  of('flankNovice', 'flanc, débutant', {
    mode: 'stick', flank: true, reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2,
  }),
  of('flankBlind', 'flanc sans réflexe', { mode: 'stick', flank: true, reaction: Infinity, grouped: true }),
  of('band', 'tient le flanc', { mode: 'place', grouped: true, band: true }),
  of('bandNovice', 'tient le flanc, débutant', {
    mode: 'place', reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2, band: true,
  }),
  of('dance', 'niché, sort du dos à temps', { mode: 'stick', flank: true, dance: true, grouped: true }),
  of('danceNovice', 'niché qui sort, débutant', {
    mode: 'stick', flank: true, dance: true, reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2,
  }),
  of('bandDance', 'sort du dos à temps', { mode: 'place', grouped: true, band: true, dance: true }),
  of('bandDanceNovice', 'sort du dos à temps, débutant', {
    mode: 'place', reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2, band: true, dance: true,
  }),
];

export const profile = (id: string): Profile => {
  const found = [...PROFILES, ...EXPLOITS].find((p) => p.id === id);
  if (!found) throw new Error(`Robot inconnu : ${id}`);
  return found;
};
