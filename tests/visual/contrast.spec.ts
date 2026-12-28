// Contrastes mesurés sur l'image rendue (ROADMAP M1) : fils 4,5 au moins, silhouettes et danger 3.
// Luminance relative (WCAG) : c'est ce qui reste en niveaux de gris.
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { stage, wake } from './scenes.ts';
import type { Scene } from './scenes.ts';
import { freeze, GPU, open, run, shot, start } from './support.ts';

test.use(GPU);

// Deux Prélats : l'un au repos pour sa silhouette, l'autre en pleine volte. Le pénitent en (312, 550) est sur le
// fil : sans cible sur sa route, un fil est dessiné à 35 % (GDD § 5) et ne compte pas.
const SCENE: Scene = {
  alma: [150, 640],
  foes: [
    { kind: 'prelate', x: 640, y: 260, facing: Math.PI / 2 },
    { kind: 'penitent', x: 312, y: 550, facing: Math.PI / 2 },
    { kind: 'prelate', x: 980, y: 520, facing: Math.PI, attack: 'spin', progress: 0 },
    { kind: 'penitent', x: 300, y: 150, facing: 0, attack: 'thrust', progress: 0 },
    { kind: 'shield', x: 520, y: 130, facing: Math.PI / 2 },
    { kind: 'penitent', x: 760, y: 100, facing: Math.PI / 2 },
    { kind: 'duelist', x: 620, y: 660, facing: Math.PI, attack: 'rush', progress: 0 },
  ],
  balls: [{ x: 1230, y: 40 }],
};

type Box = [x: number, y: number, w: number, h: number];
const view = (x: number, y: number): [number, number] => [x, 180 + y * 0.75];
const around = ([x, y]: [number, number], r: number): Box => [x - r, y - r, 2 * r + 1, 2 * r + 1];

/** Luminances relatives des pixels de chaque rectangle, triées. */
const sample = async (page: Page, png: Buffer, boxes: Box[]): Promise<number[][]> => {
  const viewer = await page.context().newPage();
  await viewer.setContent('<p></p>');
  const values = await viewer.evaluate(async ([src, list]) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    const g = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
    g.drawImage(image, 0, 0);
    const linear = (v: number): number => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
    return list.map(([x, y, w, h]) => {
      const d = g.getImageData(Math.round(x), Math.round(y), Math.round(w), Math.round(h)).data;
      const out: number[] = [];
      for (let i = 0; i < d.length; i += 4) out.push(0.2126 * linear(d[i]!) + 0.7152 * linear(d[i + 1]!) + 0.0722 * linear(d[i + 2]!));
      return out.sort((a, b) => a - b);
    });
  }, [`data:image/png;base64,${png.toString('base64')}`, boxes] as const);
  await viewer.close();
  return values;
};

const q = (v: number[], p: number): number => v[Math.floor((v.length - 1) * p)]!;
const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

test('contrastes des fils, des silhouettes et du danger', async ({ page }) => {
  await open(page);
  await start(page, 3);
  await run(page, 100);
  await stage(page, SCENE);
  await page.mouse.move(700, 430);
  await page.mouse.down({ button: 'right' });
  await run(page, 500);
  await freeze(page);
  await wake(page);
  await run(page, 50);
  await shot(page, 'contraste');
  const png = await page.screenshot();

  // Le fil : de la balle vers Alma. En plusieurs points, un trait de 13 px en travers.
  const [bx, by] = view(1230, 40);
  const [ax, ay] = view(150, 640);
  const length = Math.hypot(ax - bx, ay - by);
  const [nx, ny] = [-(ay - by) / length, (ax - bx) / length];
  const across = [0.22, 0.34, 0.47, 0.6, 0.72].flatMap((f) => Array.from({ length: 13 }, (_, i): Box =>
    [bx + (ax - bx) * f + nx * (i - 6), by + (ay - by) * f + ny * (i - 6), 1, 1]));
  const floors = [[420, 260], [300, 420], [760, 640], [1180, 300], [640, 330]].map(([x, y]) => around(view(x!, y!), 6));
  // Silhouettes : du pied jusqu'à la lanterne.
  const bodies = [[300, 150], [520, 130], [760, 100], [620, 660], [640, 260], [980, 520], [150, 640]]
    .map(([x, y]): Box => { const [vx, vy] = view(x!, y!); return [vx - 11, vy - 44, 23, 40]; });
  // Danger : le bord de la volte en trois points, et le bord du coup de pénitent.
  const rim = (cx: number, cy: number, r: number, angle: number): Box[] => Array.from({ length: 13 }, (_, i): Box => {
    const [vx, vy] = view(cx + Math.cos(angle) * (r + i - 8), cy + Math.sin(angle) * (r + i - 8));
    return [vx, vy, 1, 1];
  });
  const edges = [rim(980, 520, 170, Math.PI), rim(980, 520, 170, 0), rim(980, 520, 170, Math.PI / 2),
    rim(300, 150, 58, 0), rim(300, 150, 58, 0.45)];

  const data = await sample(page, png, [...floors, ...across, ...bodies, ...edges.flat()]);
  const floor = q(data.slice(0, floors.length).flat().sort((a, b) => a - b), 0.5);
  let at = floors.length;
  const take = (n: number): number[][] => data.slice(at, (at += n));
  const scans = Array.from({ length: 5 }, () => take(13).map((v) => v[0]!));
  const thread = q(scans.map((s) => ratio(Math.max(...s), floor)).sort((a, b) => a - b), 0.5);
  const casing = q(scans.map((s) => ratio(Math.min(...s), floor)).sort((a, b) => a - b), 0.5);
  const names = ['pénitent', 'blindé', 'pénitent au fond', 'duelliste', 'Prélat', 'Prélat sous sa volte', 'Alma'];
  const figures = take(bodies.length).map((v, i) => [names[i]!, ratio(q(v, 0.2), floor), ratio(q(v, 0.97), floor)] as const);
  const dangers = edges.map(() => ratio(Math.max(...take(13).map((v) => v[0]!)), floor));
  const fmt = (v: number): string => v.toFixed(1);
  console.log(`sol ${floor.toFixed(3)} ; fil ivoire ${fmt(thread)}, son cerne ${fmt(casing)} ; silhouettes (sombre / clair) `
    + figures.map(([n, dark, light]) => `${n} ${fmt(dark)}/${fmt(light)}`).join(', ')
    + ` ; danger : volte ${dangers.slice(0, 3).map(fmt).join(' ')}, pénitent ${dangers.slice(3).map(fmt).join(' ')}`);
  expect.soft(thread).toBeGreaterThanOrEqual(4.5);
  for (const [name, dark, light] of figures) expect.soft(Math.max(dark, light), name).toBeGreaterThanOrEqual(3);
  for (const d of dangers) expect.soft(d).toBeGreaterThanOrEqual(3);
});

// Le moment le plus dangereux : la volte armée sur Alma. Elle doit s'y retrouver autant qu'ailleurs.
test('Alma sous la volte armée contre elle', async ({ page }) => {
  await open(page);
  await start(page, 3);
  await run(page, 100);
  await stage(page, { alma: [650, 400], foes: [{ kind: 'prelate', x: 720, y: 340, facing: 0, attack: 'spin', progress: 0.8 }] });
  await freeze(page);
  await wake(page);
  await run(page, 50);
  const png = await page.screenshot();
  const [x, y] = view(650, 400);
  const [figure, ground] = await sample(page, png, [[x - 11, y - 44, 23, 40], [700, 505, 60, 30]]);
  const floor = q(ground!, 0.5);
  const best = Math.max(ratio(q(figure!, 0.2), floor), ratio(q(figure!, 0.97), floor));
  console.log(`Alma sous la volte, contre le sol teinté : ${best.toFixed(1)} au mieux (seuil 3)`);
  expect(best).toBeGreaterThanOrEqual(3);
});
