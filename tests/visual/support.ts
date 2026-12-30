// Outils communs : ouvrir le jeu, relever erreurs et requêtes, avancer l'horloge, photographier.
import type { Page } from '@playwright/test';
import type { GameState } from '../../src/core/index.ts';

export const SIZES = { desk: { width: 1280, height: 720 }, phone: { width: 390, height: 844 } } as const;
export type Size = keyof typeof SIZES;

/** La carte graphique, comme chez un joueur : le navigateur sans fenêtre dessine en logiciel, 40 ms par image. */
export const GPU = { channel: 'chromium', launchOptions: { args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] } };

export interface Watch { errors: string[]; warnings: string[]; outside: string[] }

/** Erreurs, avertissements, et toute requête qui sort du serveur de développement. */
export const watch = (page: Page): Watch => {
  const seen: Watch = { errors: [], warnings: [], outside: [] };
  page.on('pageerror', (e) => seen.errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') seen.errors.push(m.text());
    if (m.type() === 'warning') seen.warnings.push(m.text());
  });
  page.on('request', (r) => {
    if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(r.url())) seen.outside.push(r.url());
  });
  return seen;
};

/** `clock` : le temps de la page n'avance plus que par `run`, les images sont donc reproductibles. */
export const open = async (page: Page, size: Size = 'desk', clock = true): Promise<void> => {
  await page.setViewportSize(SIZES[size]);
  await page.addInitScript(() => localStorage.setItem('septieme-coup:settings', '{"language":"fr","aimAssist":false}'));
  if (clock) await page.clock.install({ time: new Date('2027-01-01T00:00:00Z') });
  await page.goto('/');
};

export const run = (page: Page, ms: number): Promise<void> => page.clock.runFor(ms);

export const start = (page: Page, seed: number): Promise<void> =>
  page.evaluate((n) => window.septieme!.start(n), seed);

export const freeze = (page: Page, value = true): Promise<void> =>
  page.evaluate((v) => window.septieme!.setFrozen(v), value);

export const state = (page: Page): Promise<GameState> =>
  page.evaluate(() => window.septieme!.state() as GameState);

/** Une capture en couleur et la même en niveaux de gris ; rend la version grise. */
export const shot = async (page: Page, label: string): Promise<Buffer> => {
  // Les captures Firefox gardent leur préfixe : les deux séries se comparent côte à côte.
  const name = page.context().browser()?.browserType().name() === 'firefox' ? `ff-${label}` : label;
  await page.screenshot({ path: `tests/visual/shots/${name}.png` });
  const style = await page.addStyleTag({ content: 'html { filter: grayscale(1); }' });
  const gray = await page.screenshot({ path: `tests/visual/shots/${name}-gris.png` });
  await style.evaluate((node) => (node as Element).remove());
  return gray;
};

/** Plusieurs images sur une planche, chacune avec sa légende. */
export const sheet = async (page: Page, name: string, shots: { label: string; png: Buffer }[]): Promise<void> => {
  const viewer = await page.context().newPage();
  await viewer.setViewportSize({ width: 1284, height: 200 });
  const cells = shots.map((s) => '<figure style="margin:0;position:relative">'
    + `<img width="640" src="data:image/png;base64,${s.png.toString('base64')}">`
    + `<figcaption style="position:absolute;left:4px;bottom:6px;font:bold 18px sans-serif;background:#000;color:#fff">${s.label}</figcaption></figure>`);
  await viewer.setContent(`<body style="margin:0;display:grid;grid-template-columns:640px 640px;gap:4px;background:#fff">${cells.join('')}</body>`);
  await viewer.screenshot({ path: `tests/visual/shots/${name}.png`, fullPage: true });
  await viewer.close();
};
