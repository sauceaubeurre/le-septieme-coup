// Relie les entrées, le moteur, l'image et le son.
import { replay, STEPS_PER_SECOND } from '../core/index.ts';
import type { GameEvent, Input, Preview, Recording, Tuning } from '../core/index.ts';
import type { AudioEngine } from '../audio/contracts.ts';
import type { Renderer } from '../render/contracts.ts';
import type { InputSource } from './input/index.ts';
import type { createOverlay, Screen } from './overlay.ts';
import { createSession } from './session.ts';
import type { Settings } from './settings.ts';
import { STRINGS } from './strings/index.ts';

export interface Parts {
  input: InputSource; renderer: Renderer; audio: AudioEngine;
  overlay: ReturnType<typeof createOverlay>; settings: Settings; tuning: Tuning;
}

export const createGameLoop = (p: Parts) => {
  let session = createSession(1, p.tuning);
  let attempts = 0;
  let screen: Screen = 'title';
  let frozen = false;
  let pending: GameEvent[] = [];
  let preview: Preview | null = null;
  let flash = 0;
  let accumulator = 0;
  let last = 0;
  let endTimer = 0;
  let endShownAt = 0;
  const draws: number[] = [];
  const text = () => STRINGS[p.settings.language];
  const show = (next: Screen): void => {
    screen = next;
    if (next === 'won' || next === 'lost') endShownAt = performance.now();
    p.overlay.show(next, text(), session.stats, session.state.clock / STEPS_PER_SECOND);
  };

  const start = (seed: number): void => {
    session = createSession(seed, p.tuning, ++attempts);
    pending = [];
    endTimer = 0;
    p.renderer.reset();
    p.input.flush();
    show('play');
  };

  /** Fronts d'entrée en attente du prochain pas : rien ne se perd entre deux images. */
  let dash = false;
  let recall = false;
  let shovel = false;

  const tick = (input: Input): void => {
    const events = session.advance({ ...input, dash, recall, shovel }, p.input.device);
    dash = false;
    recall = false;
    shovel = false;
    preview = session.preview(input);
    if (events.some((e) => e.type === 'dryFire')) {
      preview = session.preview({ ...input, preview: true });
      flash = 15;
    }
    for (const e of events) {
      if (e.type === 'hurt') p.input.rumble(1, 180);
      if (e.type === 'seventh') p.input.rumble(0.7, 260);
    }
    if (flash > 0 && --flash > 0) preview ??= session.preview({ ...input, preview: true });
    pending.push(...events);
    p.audio.handle(events, session.state);
    p.audio.tension(input.preview && preview ? Math.max(0, ...Object.values(preview.notches)) : null);
  };

  const frame = (now: number): void => {
    const dt = Math.min(0.1, last ? (now - last) / 1000 : 0);
    last = now;
    const { input, start: pressedStart, confirm } = p.input.read(session.state, p.settings.aimAssist, session.tuning.ball);
    if (screen === 'play') {
      dash ||= input.dash;
      recall ||= input.recall;
      shovel ||= input.shovel;
      if (!frozen) accumulator += dt * STEPS_PER_SECOND;
      while (accumulator >= 1) { tick(input); accumulator--; }
      if (pressedStart) show('pause');
      if (session.state.status !== 'play' && (endTimer += dt) > 1.6) show(session.state.status);
    } else if (screen === 'pause') {
      if (pressedStart) show('play');
    } else if (confirm) api.next();
    const before = performance.now();
    p.renderer.render({
      state: session.state, previous: session.previous, alpha: frozen ? 1 : accumulator,
      events: pending, preview, tuning: session.tuning, dt: screen === 'play' && !frozen ? dt : 0,
    });
    draws.push(performance.now() - before);
    if (draws.length > 600) draws.shift();
    pending = [];
  };

  const api = {
    get session() { return session; },
    get screen() { return screen; },
    start,
    frame,
    show,
    /** Depuis le titre ou la fin : un combat neuf. La graine vient de l'horloge, hors du moteur. */
    next(): void {
      p.audio.unlock();
      // Un clic de trop au moment de la chute ne doit pas sauter les chiffres de la partie.
      if ((screen === 'won' || screen === 'lost') && performance.now() - endShownAt < 800) return;
      start(Date.now() >>> 0);
    },
    togglePause(): void { if (screen === 'play') show('pause'); else if (screen === 'pause') show('play'); },
    refresh(): void { show(screen); },
    setFrozen(value: boolean): void { frozen = value; accumulator = 0; },
    setTuning(tuning: Tuning): void { p.tuning = tuning; session.setTuning(tuning); },
    load(recording: Recording, steps: number): void {
      start(recording.seed);
      replay({ ...recording, frames: recording.frames.slice(0, steps) }, (_s, _e, input) => {
        ({ dash, recall, shovel } = input);
        tick(input);
      });
      pending = [];
    },
    timing: () => ({
      frames: draws.length,
      worstDraw: draws.length ? Math.max(...draws) : 0,
      meanDraw: draws.length ? draws.reduce((a, b) => a + b, 0) / draws.length : 0,
    }),
  };
  return api;
};
export type Game = ReturnType<typeof createGameLoop>;
