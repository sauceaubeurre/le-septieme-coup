// Le son du Septième Coup, synthétisé à l'exécution. Rien ne s'entend avant le premier geste.
import type { AudioEngine, Cues } from './contracts.ts';
import { createGraph } from './graph.ts';
import { createMusic } from './music.ts';
import { createScore } from './score.ts';
import { createTension } from './tension.ts';
import { createVoices } from './voices.ts';
import { createWatch } from './watch.ts';
import { voiceWanted } from './whisper.ts';

const build = (ctx: BaseAudioContext, speaks: () => boolean, cues: () => Cues) => {
  const graph = createGraph(ctx);
  const voices = createVoices(graph);
  return {
    graph, voices, ...createScore(graph, voices, speaks, cues), tension: createTension(graph, voices), music: createMusic(graph, voices),
  };
};

/** `make` n'est là que pour les mesures hors ligne (OfflineAudioContext). */
export const createAudio = (make: () => BaseAudioContext = () => new AudioContext()): AudioEngine & { voices(): number } => {
  let rig: ReturnType<typeof build> | null = null;
  let muted = false;
  let voice = true;
  let cues: Cues = 'steam';
  /** La veille suit l'état même son coupé : le départ du train ne se perd pas. */
  const watch = createWatch();
  /** Un contexte suspendu empilerait les sons pour les lâcher d'un coup : on les laisse passer. */
  const awake = (): boolean => !!rig && !muted && !(typeof AudioContext !== 'undefined' && rig.graph.ctx instanceof AudioContext && rig.graph.ctx.state !== 'running');

  return {
    unlock() {
      if (!rig) {
        try {
          rig = build(make(), () => voice && voiceWanted(), () => cues);
        } catch {
          return; // Sans Web Audio, le jeu reste entier : tout se lit à l'écran.
        }
        rig.graph.mute(muted);
      }
      const { ctx } = rig.graph;
      if (typeof AudioContext !== 'undefined' && ctx instanceof AudioContext && ctx.state === 'suspended') void ctx.resume();
    },
    handle(events, state) {
      const seen = watch(events, state);
      if (!awake()) return;
      for (const e of events) rig!.score(e, state.clock);
      for (const cue of seen.cues) rig!.cue(cue, seen.x);
      rig!.music(state, seen.going);
    },
    tension(notches) {
      if (rig) rig.tension(awake() ? notches : null);
    },
    setVoice(value) { voice = value; },
    setCues(value) { cues = value; },
    setMuted(value) {
      muted = value;
      rig?.graph.mute(value);
      if (value) rig?.tension(null);
    },
    voices: () => rig?.voices.count() ?? 0,
  };
};
