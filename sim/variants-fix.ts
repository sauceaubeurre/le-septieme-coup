// Les corrections du 30 décembre, une par une : protection (A 800 ms, B 1 200 ms) et pelle (S1 à S4).
import { deg, ms } from '../src/core/units.ts';
import type { Effect, Tuning } from '../src/core/index.ts';
import type { Variant } from './variants.ts';

type Swing = Extract<Effect, { kind: 'swing' }>;

const swing = (change: Partial<Swing>) => (t: Tuning): void => {
  t.cards = t.cards.map((c) => (c.effect.kind === 'swing' ? { ...c, effect: { ...c.effect, ...change } } : c));
};

export const FIX_VARIANTS: readonly Variant[] = [
  { id: 'guardA', label: 'Protection 800 ms', apply: (t) => { t.alma.hurtInvuln = ms(800); } },
  { id: 'guardB', label: 'Protection 1 200 ms', apply: (t) => { t.alma.hurtInvuln = ms(1200); } },
  { id: 'shovelS0', label: 'S0 : 85 px, 120°, 300 ms', apply: swing({ range: 85, arc: deg(120), stun: ms(300), push: 100, active: 1 }) },
  { id: 'shovelS1', label: 'S1 : 105 px', apply: swing({ range: 105, arc: deg(120), stun: ms(300), push: 100, active: 1 }) },
  { id: 'shovelS2', label: 'S2 : 115 px, 130°, 600 ms', apply: swing({ range: 115, arc: deg(130), stun: ms(600), push: 100, active: 1 }) },
  { id: 'shovelS3', label: 'S3 : S2 et recul 140 px', apply: swing({ range: 115, arc: deg(130), stun: ms(600), push: 140, active: 1 }) },
  { id: 'shovelS4', label: 'S4 : 105 px, parade de 6 pas', apply: swing({ range: 105, arc: deg(120), stun: ms(300), push: 100, active: 6 }) },
  { id: 'shovelS5', label: 'S5 : 85 px, parade de 6 pas', apply: swing({ range: 85, arc: deg(120), stun: ms(300), push: 100, active: 6 }) },
  // La volte : quatre réglages de son compte, décroissance conservée.
  { id: 'volte15', label: 'Compte redescend de 0,15', apply: (t) => { t.boss.behindDecay = 0.15; } },
  { id: 'volte10', label: 'Compte redescend de 0,1', apply: (t) => { t.boss.behindDecay = 0.1; } },
  { id: 'volte60', label: 'Volte à 60 pas', apply: (t) => { t.boss.behindSteps = 60; } },
  { id: 'volte48', label: 'Volte à 48 pas', apply: (t) => { t.boss.behindSteps = 48; } },
  // La visée par silhouette donne plus de coups au but : de combien baisser un retour pour garder le défi.
  { id: 'b18', label: 'Retour à 18', apply: (t) => { t.B = 18; } },
  { id: 'b17', label: 'Retour à 17', apply: (t) => { t.B = 17; } },
  { id: 'b16', label: 'Retour à 16', apply: (t) => { t.B = 16; } },
];
