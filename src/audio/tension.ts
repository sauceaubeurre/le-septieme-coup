// La corde de l'aperçu : elle se tend tant qu'on tient, un ton plus haut par cran attendu.
import type { Graph } from './graph.ts';
import { STRING } from './scale.ts';
import { pluck } from './synth.ts';
import type { Voices } from './voices.ts';

interface Bow { sources: OscillatorNode[]; gain: GainNode; filter: BiquadFilterNode; top: GainNode }

const draw = (graph: Graph): Bow => {
  const { ctx } = graph;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 2.5;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  filter.connect(gain).connect(graph.dry);
  const top = ctx.createGain();
  top.gain.value = 0;
  top.connect(filter);
  // Deux cordes à peine désaccordées qui battent, une octave qui n'entre qu'au sixième cran.
  const sources = [1, 1.006, 2].map((ratio, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 2 ? 'square' : 'sawtooth';
    osc.frequency.value = STRING[0]! * ratio;
    osc.connect(i === 2 ? top : filter);
    osc.start();
    return osc;
  });
  return { sources, gain, filter, top };
};

/** La corde lâche d'elle-même si plus personne ne la tient : pause, écran de fin. */
const sustain = (gain: AudioParam, level: number, t: number): void => {
  gain.cancelScheduledValues(t);
  gain.setTargetAtTime(level, t, 0.04);
  gain.setTargetAtTime(0, t + 0.2, 0.05);
};

export const createTension = (graph: Graph, voices: Voices) => {
  let bow: Bow | null = null;
  let held = -1;
  return (notches: number | null): void => {
    const t = graph.ctx.currentTime;
    if (notches === null) {
      if (!bow) return;
      bow.gain.gain.setTargetAtTime(0, t, 0.025);
      for (const source of bow.sources) source.stop(t + 0.2);
      bow = null;
      held = -1;
      return;
    }
    const n = Math.max(0, Math.min(6, Math.round(notches)));
    bow ??= draw(graph);
    sustain(bow.gain.gain, 0.055 + n * 0.006, t);
    if (n === held) return;
    held = n;
    const note = STRING[n]!;
    bow.sources.forEach((osc, i) => osc.frequency.setTargetAtTime(note * [1, 1.006, 2][i]!, t, 0.03));
    bow.filter.frequency.setTargetAtTime(360 + n * 160, t, 0.03);
    bow.top.gain.setTargetAtTime(n === 6 ? 0.45 : 0, t, 0.02);
    voices.play('string', { priority: 2, length: 0.4, gap: 0.02 }, (v) => [pluck(v, note * 2, n === 6 ? 0.34 : 0.2, 0.35)]);
  };
};
