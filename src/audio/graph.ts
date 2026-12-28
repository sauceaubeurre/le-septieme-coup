// La table de mixage : bus sec, réverbération calculée, silence du sixième cran, limiteur.
import { createRandom } from './random.ts';

/** Une halle de gare : un bruit qui décroît et s'assombrit, fabriqué à l'ouverture. */
const impulse = (ctx: BaseAudioContext, seconds: number): AudioBuffer => {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    const random = createRandom(31 + channel);
    let low = 0;
    for (let i = Math.floor(ctx.sampleRate * 0.012); i < length; i++) {
      const k = i / length;
      low += (random() * 2 - 1 - low) * (0.7 - 0.55 * k);
      data[i] = low * (1 - k) ** 3;
    }
  }
  return buffer;
};

/** Droit jusqu'à 0,7, arrondi au-delà : la sortie ne dépasse jamais 0,93. */
const softClip = (): Float32Array<ArrayBuffer> => {
  const curve = new Float32Array(2049);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    const a = Math.abs(x);
    curve[i] = a < 0.7 ? x : Math.sign(x) * (0.7 + 0.27 * Math.tanh((a - 0.7) / 0.27));
  }
  return curve;
};

export const createGraph = (ctx: BaseAudioContext) => {
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  const room = ctx.createConvolver();
  const back = ctx.createGain();
  const duck = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  const clip = ctx.createWaveShaper();
  const master = ctx.createGain();

  room.buffer = impulse(ctx, 1.5);
  back.gain.value = 0.55;
  // Le compresseur ajoute son propre gain de rattrapage : on part bas pour garder de la marge.
  dry.gain.value = 0.62;
  wet.gain.value = 0.62;
  limiter.threshold.value = -10;
  limiter.knee.value = 4;
  limiter.ratio.value = 16;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.16;
  clip.curve = softClip();

  dry.connect(duck);
  wet.connect(room).connect(back).connect(duck);
  duck.connect(limiter).connect(clip).connect(master).connect(ctx.destination);

  return {
    ctx,
    dry,
    wet,
    /** Tout se tait `seconds` à partir de `at`, puis revient d'un coup. */
    hush(at: number, seconds: number): void {
      duck.gain.cancelScheduledValues(at);
      duck.gain.setTargetAtTime(0, at, 0.005);
      duck.gain.setTargetAtTime(1, at + seconds, 0.006);
    },
    mute(muted: boolean): void {
      master.gain.value = muted ? 0 : 1;
    },
  };
};
export type Graph = ReturnType<typeof createGraph>;
