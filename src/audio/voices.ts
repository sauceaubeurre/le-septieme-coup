// Les voix : 24 au plus. Le danger passe d'abord, puis le rappel, puis le reste, et la musique en dernier.
import type { Graph } from './graph.ts';

/** 3 : le danger ; 2 : le rappel ; 1 : le reste ; 0 : les roues du train. */
export type Priority = 0 | 1 | 2 | 3;

export interface Voice { ctx: BaseAudioContext; t: number; out: AudioNode }
export type Build = (v: Voice) => AudioScheduledSourceNode[];

export interface VoiceSpec {
  priority: Priority;
  /** Durée en secondes, queue comprise : la voix est libre ensuite. */
  length: number;
  pan?: number;
  /** Part envoyée dans la réverbération. */
  send?: number;
  /** Écart minimal entre deux sons de même nom : vingt-huit ennemis ne s'empilent pas. */
  gap?: number;
  delay?: number;
  /** De quoi la couper avant son terme. */
  tag?: string;
}

interface Live { tag?: string | undefined; priority: Priority; start: number; end: number; gain: GainNode; sources: AudioScheduledSourceNode[] }

export const MAX_VOICES = 24;

export const createVoices = (graph: Graph) => {
  const live: Live[] = [];
  const last = new Map<string, number>();

  /** Fait de la place : la voix la moins importante, puis la plus ancienne. */
  const room = (priority: Priority, t: number): boolean => {
    for (let i = live.length - 1; i >= 0; i--) if (live[i]!.end <= t) live.splice(i, 1);
    if (live.length < MAX_VOICES) return true;
    let weak = 0;
    live.forEach((v, i) => {
      const w = live[weak]!;
      if (v.priority < w.priority || (v.priority === w.priority && v.start < w.start)) weak = i;
    });
    const victim = live[weak]!;
    if (victim.priority > priority) return false;
    victim.gain.gain.setTargetAtTime(0, t, 0.004);
    for (const source of victim.sources) source.stop(t + 0.025);
    live.splice(weak, 1);
    return true;
  };

  return {
    play(name: string, spec: VoiceSpec, build: Build): boolean {
      const now = graph.ctx.currentTime;
      const t = now + 0.004 + (spec.delay ?? 0);
      if (t - (last.get(name) ?? -Infinity) < (spec.gap ?? 0.03)) return false;
      if (!room(spec.priority, now)) return false;
      last.set(name, t);
      const gain = graph.ctx.createGain();
      const pan = graph.ctx.createStereoPanner();
      pan.pan.value = spec.pan ?? 0;
      gain.connect(pan).connect(graph.dry);
      if (spec.send) {
        const send = graph.ctx.createGain();
        send.gain.value = spec.send;
        pan.connect(send).connect(graph.wet);
      }
      const sources = build({ ctx: graph.ctx, t, out: gain });
      live.push({ tag: spec.tag, priority: spec.priority, start: t, end: t + spec.length, gain, sources });
      return true;
    },
    /** Fond court, puis arrêt : une annonce qui attend laisse la place à sa suite. */
    cut(tag: string): void {
      const now = graph.ctx.currentTime;
      for (let i = live.length - 1; i >= 0; i--) {
        const v = live[i]!;
        if (v.tag !== tag) continue;
        v.gain.gain.setTargetAtTime(0, now, 0.012);
        for (const source of v.sources) source.stop(now + 0.05);
        live.splice(i, 1);
      }
    },
    count: (): number => live.filter((v) => v.end > graph.ctx.currentTime).length,
    clear(): void {
      last.clear();
    },
  };
};
export type Voices = ReturnType<typeof createVoices>;
