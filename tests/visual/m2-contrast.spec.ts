// Contrastes du Milestone 2 sur l'image rendue (seuil GDD § 5 : 3), à 1280 et à 390 : le liseré du balayage, le bord
// des nuages et de l'encens, et la place que prennent à l'écran les signes pâles (nuage, plomb éteint).
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { crowned } from './m2-sets.ts';
import { onScreen, stageM2 } from './scenes-m2.ts';
import type { SceneM2 } from './scenes-m2.ts';
import { freeze, open, run, SIZES, start } from './support.ts';
import type { Size } from './support.ts';

/** Luminances relatives (WCAG) de toute la capture. */
const lum = async (page: Page): Promise<{ w: number; v: number[] }> => {
  const url = `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;
  const viewer = await page.context().newPage();
  await viewer.setContent('<p></p>');
  const out = await viewer.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    const g = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
    g.drawImage(image, 0, 0);
    const d = g.getImageData(0, 0, image.width, image.height).data;
    const linear = (c: number): number => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
    const v: number[] = [];
    for (let i = 0; i < d.length; i += 4) v.push(0.2126 * linear(d[i]!) + 0.7152 * linear(d[i + 1]!) + 0.0722 * linear(d[i + 2]!));
    return { w: image.width, v };
  }, url);
  await viewer.close();
  return out;
};
const ratio = (a: number, b: number): number => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const median = (v: number[]): number => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)]!;

const still = async (page: Page, scene: SceneM2): Promise<void> => {
  await freeze(page, false);
  await stageM2(page, scene);
  await run(page, 600);
  await freeze(page);
  await run(page, 50);
};

/** Le plus fort contraste, le long d'un rayon entre `r0` et `r1`, contre le sol nu au-delà (`out` à `out` + 12). */
const ray = (img: { w: number; v: number[] }, size: Size, [cx, cy]: [number, number], angle: number,
  r0: number, r1: number, out: number): number => {
  const at = (r: number): number => {
    const [x, y] = onScreen(SIZES[size].width, SIZES[size].height, cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    return img.v[Math.floor(y) * img.w + Math.floor(x)]!;
  };
  const floor = median(Array.from({ length: 25 }, (_, i) => at(out + i / 2)));
  return Math.max(...Array.from({ length: (r1 - r0) * 3 + 1 }, (_, i) => ratio(at(r0 + i / 3), floor)));
};

test('liseré du balayage couronné, et signes pâles', async ({ page }) => {
  // 36 à 39 s sous Firefox sur la machine de référence, plus que le délai par défaut.
  test.setTimeout(90_000);
  const report: string[] = [];
  for (const size of ['desk', 'phone'] as const) {
    await open(page, size);
    await start(page, 7);
    await run(page, 100);
    await stageM2(page, { foes: [] });
    await still(page, crowned('burst', 0.5));
    const img = await lum(page);
    const peaks = [80, 95, 110, 215, 230].map((d) => ray(img, size, [660, 360], (d * Math.PI) / 180, 162, 178, 186));
    report.push(`${size} : liseré ${peaks.map((p) => p.toFixed(1)).join(' ')} (médiane ${median(peaks).toFixed(1)})`);
    expect.soft(median(peaks), `${size} liseré`).toBeGreaterThanOrEqual(3);
    // Un signe et le même endroit sans lui : combien de pixels changent d'au moins 1,5 puis 3.
    const signs: [string, SceneM2, SceneM2][] = [
      ['nuage annoncé', { foes: [], clouds: [] }, { clouds: [[640, 330, 20]] }],
      ['nuage fumant', { clouds: [] }, { clouds: [[640, 330, 90]] }],
      ['encens', { clouds: [], foes: [] }, { foes: [{ kind: 'thurifer', x: 640, y: 330 }] }],
      // Sans le Thuriféraire d'avant : son encens éteindrait aussi le témoin.
      ['éteinte (contre froide)', { clouds: [], foes: [], balls: [{ x: 640, y: 330, lead: 'cold' }] }, { balls: [{ x: 640, y: 330, lead: 'doused' }] }],
    ];
    for (const [name, without, with_] of signs) {
      await still(page, { alma: [200, 500], ...without });
      const a = await lum(page);
      await stageM2(page, with_);
      await run(page, 50);
      const b = await lum(page);
      const k = b.v.map((v, i) => ratio(v, a.v[i]!));
      let line = `${size} : ${name} ${k.filter((r) => r >= 1.5).length} px à 1,5 ; ${k.filter((r) => r >= 3).length} px à 3`;
      // Le bord d'un nuage ou de l'encens, à 90 px du centre : la médiane sur 36 rayons.
      if (!name.startsWith('éteinte')) {
        const hem = median(Array.from({ length: 36 }, (_, i) => ray(b, size, [640, 330], (i * Math.PI) / 18, 72, 96, 102)));
        expect.soft(hem, `${size} ${name}`).toBeGreaterThanOrEqual(3);
        line += ` ; bord ${hem.toFixed(1)}`;
      }
      report.push(line);
    }
  }
  console.log(report.join('\n'));
});
