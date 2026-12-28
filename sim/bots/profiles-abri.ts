// Façons d'abuser d'un abri, ajoutées par le critique : elles se comparent à « correct » et « débutant ».
// Au Milestone 2 elles ont les mêmes compétences qu'eux (pelle, cibles, escorte, nuages) : seule la place diffère.
import { AVERAGE, EXPERT, NOVICE, of, SKILLS } from './profile.ts';
import type { Profile } from './profile.ts';

const TOOLS = SKILLS;
const POOR = { ...NOVICE, ...TOOLS };

export const EXPLOITS: readonly Profile[] = [
  of('stick', 'collé au Prélat', { mode: 'stick', grouped: true, ...TOOLS }),
  of('stickNovice', 'collé, débutant', { mode: 'stick', ...POOR }),
  of('stickBlind', 'collé sans réflexe', { mode: 'stick', reaction: Infinity, grouped: true, ...TOOLS }),
  of('nest', 'niché dans le Prélat', { mode: 'stick', nest: true, grouped: true, ...TOOLS }),
  of('nestBlind', 'niché sans réflexe', { mode: 'stick', nest: true, reaction: Infinity, grouped: true, ...TOOLS }),
  of('flank', 'sur le flanc', { mode: 'stick', flank: true, grouped: true, ...TOOLS }),
  of('flankNovice', 'flanc, débutant', { mode: 'stick', flank: true, ...POOR }),
  of('flankBlind', 'flanc sans réflexe', { mode: 'stick', flank: true, reaction: Infinity, grouped: true, ...TOOLS }),
  of('band', 'tient le flanc', { mode: 'place', grouped: true, band: true, ...TOOLS }),
  of('bandNovice', 'tient le flanc, débutant', { mode: 'place', band: true, ...POOR }),
  of('dance', 'niché, sort à l’annonce', { mode: 'stick', flank: true, dance: true, grouped: true, ...TOOLS }),
  of('danceNovice', 'niché qui sort à l’annonce, débutant', { mode: 'stick', flank: true, dance: true, ...POOR }),
  of('bandDance', 'tient son dos, sort à l’annonce', { mode: 'place', grouped: true, band: true, dance: true, ...TOOLS }),
  of('bandDanceNovice', 'tient son dos, sort à l’annonce, débutant', { mode: 'place', band: true, dance: true, ...POOR }),
  // Ruer pour ralentir le balayage (Milestone 2) : à comparer au robot de même niveau.
  of('stallNovice', 'débutant, rue pour ralentir le balayage', { ...NOVICE, mode: 'place', ...SKILLS, stall: true }),
  of('stallAverage', 'correct, rue pour ralentir le balayage', { ...AVERAGE, stall: true }),
  of('stallExpert', 'expert, rue pour ralentir le balayage', { ...EXPERT, stall: true }),
];
