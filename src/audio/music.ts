// Le battement des roues (GDD § 12) : de 104 à 140 à la minute selon la foule, en couches qui s'ajoutent sans coupure.
// Programmé avec un peu d'avance depuis le pas du moteur : en pause ou en fin de combat, il s'arrête de lui-même.
import type { GameState } from '../core/index.ts';
import type { Graph } from './graph.ts';
import { hz, NOTE } from './scale.ts';
import { lowpass, noise, pluck, tone } from './synth.ts';
import type { Voice, Voices } from './voices.ts';

/** Secondes d'avance : assez pour une image lente, trop peu pour survivre à une pause. */
const AHEAD = 0.18;
/** Dernier tiers du Prélat : quatre notes de basse de ré mineur. */
const OSTINATO = [50, 53, 57, 60].map(hz);

interface Mood { crowd: number; boss: boolean; last: boolean; low: boolean; salvo: boolean; going: number | null }

const mood = (s: GameState, going: number | null): Mood => {
  const alive = s.enemies.filter((e) => e.hp > 0);
  const boss = alive.find((e) => e.kind === 'prelate');
  return { crowd: alive.length, boss: !!boss, last: (boss?.stage ?? 0) >= 3, low: s.alma.hp <= 2, salvo: s.salvo !== null, going };
};

/** 104 à la minute jusqu'à six, 140 à vingt-huit. */
export const tempo = (crowd: number): number => 104 + 36 * Math.min(1, Math.max(0, (crowd - 6) / 22));

/** Le train s'en va : sa cloche à chaque temps, et la vapeur qui crache de plus en plus serré. */
const leaving = (warm: Voice, going: number, period: number): AudioScheduledSourceNode[] => {
  const puffs = 1 + Math.floor(going * 3);
  return [
    tone(warm, { from: NOTE.d4, peak: 0.085 + 0.05 * going, decay: 0.3 }),
    tone(warm, { from: NOTE.d4 * 2.756, peak: 0.022, decay: 0.12 }),
    ...Array.from({ length: puffs }, (_, i) => noise(warm, { filter: 'lowpass', from: 760, to: 260, peak: 0.1 + 0.06 * going,
      attack: 0.01, decay: (period / (puffs + 1)) * 0.7, delay: (period * (i + 0.5)) / puffs })),
  ];
};

const beat = (v: Voice, m: Mood, count: number, period: number): AudioScheduledSourceNode[] => {
  const warm = lowpass(v, 900);
  /** « Ta-tac » : la roue passe le joint du rail. */
  const clack = (at: number, level: number): AudioScheduledSourceNode[] => [
    noise(warm, { filter: 'bandpass', from: 410, q: 1.6, peak: 0.26 * level, decay: 0.045, delay: at }),
    tone(warm, { from: 98, to: 52, peak: 0.13 * level, decay: 0.09, delay: at }),
  ];
  const chuff = (at: number, level: number): AudioScheduledSourceNode =>
    noise(warm, { filter: 'lowpass', from: 540, to: 210, peak: 0.11 * level, attack: 0.025, decay: period * 0.26, delay: at });
  const out = [...clack(0, 1), ...clack(period * 0.17, 0.55), chuff(period * 0.5, 1)];
  // Deux clous ou moins : la chaudière halète.
  if (m.low) out.push(chuff(period * 0.3, 0.8), chuff(period * 0.72, 0.8));
  // Le plomb rentre : un hochet entre les temps.
  if (m.salvo) out.push(noise(warm, { filter: 'bandpass', from: 820, q: 3, peak: 0.1, decay: 0.03, delay: period * 0.75 }));
  if (m.boss) {
    const root = count % 4 < 2 ? NOTE.d2 : NOTE.a2 / 2;
    out.push(tone(v, { from: root, peak: 0.15, decay: period * 0.85, attack: 0.02 }),
      tone(warm, { type: 'triangle', from: root * 2, peak: 0.038, decay: period * 0.6, attack: 0.02 }));
  }
  if (m.last) out.push(pluck(warm, OSTINATO[count % 4]!, 0.09, 0.5, period * 0.5));
  if (m.going !== null) out.push(...leaving(warm, m.going, period));
  return out;
};

export const createMusic = (graph: Graph, voices: Voices) => {
  let next = 0;
  let bpm = 104;
  let count = 0;
  return (state: GameState, going: number | null = null): void => {
    if (state.status !== 'play') { next = 0; return; }
    const now = graph.ctx.currentTime;
    if (next < now) next = now + 0.05;
    while (next < now + AHEAD) {
      const m = mood(state, going);
      // La locomotive prend et perd de la vitesse : quelques battements par minute à la fois.
      bpm += Math.max(-3, Math.min(3, tempo(m.crowd) - bpm));
      const period = 60 / bpm;
      voices.play('wheels', { priority: 0, length: period, delay: next - now - 0.004, send: 0.08 }, (v) => beat(v, m, count, period));
      count++;
      next += period;
    }
  };
};
