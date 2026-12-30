// Ce qui décrit un robot. Les valeurs de départ viennent du calcul jetable (GDD § 2).
import type { Metronome } from './metronome.ts';
import type { Routine } from './routine.ts';

export type Movement = 'none' | 'still' | 'kite' | 'orbit' | 'place' | 'stick' | 'melee' | 'wall';
/** « guard » : un blindé d'escorte, qui protège le Prélat. */
export type Prey = 'guard' | 'ringer' | 'thurifer';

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
  /** Il cherche son dos et ne le quitte que sur une annonce : la volte, le balayage. */
  dance: boolean;
  // Milestone 2.
  /** Se sert de la pelle : braise qui arrive, coup qui s'annonce, ennemi qui traîne à portée. */
  shovel: boolean;
  /** Les sortes visées avant le reste, dans l'ordre, quand elles sont à portée de tir. */
  prey: readonly Prey[];
  /** Ne les vise que s'ils sont plus près que le Prélat. */
  preyNearer?: boolean;
  /** Sait qu'une balle éteinte par l'encens ne rougira plus : ne l'attend pas, ne se place pas pour elle. */
  reheat: boolean;
  /** Rappelle son plomb chaud quand il voit un nuage tomber dessus : un réflexe qui lui coûte, gardé en témoin. */
  cloudRecall: boolean;
  /** Fait un pas de côté sous le balayage couronné. */
  sidestep: boolean;
  /** Voit les braises : s'en écarte et les renvoie. */
  embers: boolean;
  /** Ne tire jamais. */
  mute: boolean;
  /** Rue dès qu'elle est prête. */
  dashSpam: boolean;
  /** Rue au lieu de marcher quand un coup arrive, pour frôler. */
  grazer: boolean;
  /** Rue exprès sous le balayage pour qu'il attende (voir stall.ts). */
  stall: boolean;
  /** Le témoin aveugle du dos (metronome.ts). */
  metro?: Metronome;
  /** Rue pour ralentir en réagissant à ce qu'il voit, avec ses délais et ses oublis (stall.ts). */
  stallSeen?: boolean;
  /** Rue tous les `every` pas sans rien lire. */
  beat?: { every: number; offset: number };
  /** Ignore le Prélat pour se placer (routine.ts). */
  routine?: Routine;
}

const BASE: Omit<Profile, 'id' | 'label'> = {
  panic: false, reaction: 18, aimError: 0.07, miss: 0.25, mode: 'orbit', distance: 130, need: 4, total: 6,
  grouped: false, spam: false, single: false, magazine: 0, through: false, auto: false, nest: false, flank: false,
  band: false, dance: false, shovel: false, prey: [], reheat: false, embers: true, mute: false, dashSpam: false,
  grazer: false, cloudRecall: false, sidestep: true, stall: false,
};

export const of = (id: string, label: string, over: Partial<Profile> = {}): Profile => ({ ...BASE, id, label, ...over });

/** Ce qu'un joueur qui a appris le Milestone 2 sait faire. */
export const SKILLS = {
  shovel: true, prey: ['guard', 'ringer', 'thurifer'], reheat: true,
} satisfies Partial<Profile>;
export const NOVICE = { reaction: 27, aimError: 0.14, miss: 0.4, distance: 170, need: 2, total: 2 } satisfies Partial<Profile>;
export const AVERAGE = { mode: 'place', grouped: true, ...SKILLS } satisfies Partial<Profile>;
export const EXPERT = {
  reaction: 9, aimError: 0.035, miss: 0.05, mode: 'place', distance: 105, need: 5, total: 9, grouped: true, ...SKILLS,
} satisfies Partial<Profile>;
