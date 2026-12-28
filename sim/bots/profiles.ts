// Les quatorze façons de jouer de la ROADMAP. Valeurs reprises du calcul jetable (GDD § 2).
export type Movement = 'none' | 'still' | 'kite' | 'orbit' | 'place';

export interface Profile {
  id: string; label: string; panic: boolean;
  /** Pas avant de voir une annonce (Infinity : ne s'écarte jamais), erreur de visée, attaques ratées. */
  reaction: number; aimError: number; miss: number; mode: Movement;
  /** Distance visée, seuils de rappel (crans sur la cible, ou au total). */
  distance: number; need: number; total: number;
  grouped: boolean; spam: boolean; single: boolean; magazine: number; through: boolean;
  /** Variante « recharge automatique » : le rappel est demandé à chaque pas. */
  auto: boolean;
}

const BASE: Omit<Profile, 'id' | 'label'> = {
  panic: false, reaction: 18, aimError: 0.07, miss: 0.25, mode: 'orbit', distance: 130, need: 4, total: 6,
  grouped: false, spam: false, single: false, magazine: 0, through: false, auto: false,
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

export const profile = (id: string): Profile => {
  const found = PROFILES.find((p) => p.id === id);
  if (!found) throw new Error(`Robot inconnu : ${id}`);
  return found;
};
