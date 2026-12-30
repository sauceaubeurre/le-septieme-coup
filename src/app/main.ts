import { DEFAULT_TUNING } from '../core/index.ts';
import { createAudio } from '../audio/index.ts';
import { createRenderer } from '../render/index.ts';
import { createGameLoop } from './game.ts';
import { createInput } from './input/index.ts';
import { createOverlay } from './overlay.ts';
import { createPanel } from './panel.ts';
import { loadSettings, saveSettings } from './settings.ts';
import { STRINGS } from './strings/index.ts';
import { exposeTestApi } from './test-api.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const ui = document.querySelector<HTMLElement>('#ui')!;
const settings = loadSettings();
const options = { get shake() { return settings.shake; }, get flashes() { return settings.flashes; } };

const renderer = createRenderer(canvas, options);
const audio = createAudio();
const game = createGameLoop({
  input: createInput(canvas), renderer, audio, overlay: createOverlay(ui), settings, tuning: DEFAULT_TUNING,
});

const save = (): void => {
  const blob = new Blob([JSON.stringify(game.session.recording)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `septieme-coup-${game.session.recording.seed}${game.session.recording.test ? '-test' : ''}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
};

const panel = createPanel(ui, {
  restart: () => game.next(),
  save,
  changed: (tuning) => game.setTuning(tuning),
  settings: (next) => { Object.assign(settings, next); audio.setVoice(settings.voice); audio.setCues(settings.cues); saveSettings(settings); },
});

const apply = (): void => {
  document.documentElement.lang = settings.language;
  document.title = STRINGS[settings.language].title;
  audio.setMuted(settings.muted);
  audio.setVoice(settings.voice);
  audio.setCues(settings.cues);
  saveSettings(settings);
  game.refresh();
};

window.addEventListener('keydown', (e) => {
  if (e.code === 'F1') panel.toggle(STRINGS[settings.language], game.session.tuning, settings);
  if (e.code === 'KeyM') { settings.muted = !settings.muted; apply(); }
  if (e.code === 'KeyL') { settings.language = settings.language === 'fr' ? 'en' : 'fr'; panel.close(); apply(); }
  if (e.code === 'Escape') { if (panel.open) panel.close(); else game.togglePause(); }
  if (e.code === 'Space' && !e.repeat && game.screen !== 'play' && game.screen !== 'pause') game.next();
});
canvas.addEventListener('mousedown', () => {
  audio.unlock();
  if (game.screen !== 'play' && game.screen !== 'pause') game.next();
});
window.addEventListener('keydown', () => audio.unlock(), { once: true });
window.addEventListener('blur', () => { if (game.screen === 'play') game.show('pause'); });

const resize = (): void => renderer.resize(canvas.clientWidth, canvas.clientHeight, window.devicePixelRatio || 1);
window.addEventListener('resize', resize);
resize();
apply();
if (import.meta.env.DEV) exposeTestApi(game);

const loop = (now: number): void => {
  game.frame(now);
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);
