// Le Septième Coup, image par image, et les éclairs : trois par seconde au plus (GDD § 5).
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { stage } from './scenes.ts';
import type { Scene } from './scenes.ts';
import { GPU, open, run, sheet, shot, start, state, watch } from './support.ts';

test.use(GPU);

/** Six balles derrière le Prélat : le rappel les fait toutes passer par son dos. */
const BEHIND: Scene = {
  alma: [240, 360],
  foes: [
    { kind: 'prelate', x: 700, y: 360, facing: Math.PI },
    { kind: 'penitent', x: 780, y: 300 }, { kind: 'penitent', x: 800, y: 430 }, { kind: 'duelist', x: 640, y: 470 },
  ],
  balls: [300, 325, 350, 375, 400, 425].map((y) => ({ x: 1150, y })),
};

const arm = async (page: Page): Promise<void> => {
  await start(page, 11);
  await run(page, 100);
  await stage(page, BEHIND);
  await page.mouse.move(700, 450);
  await page.mouse.down({ button: 'right' });
  await run(page, 400);
};

/** Avance image par image jusqu'à ce que `until` soit vrai. */
const until = async (page: Page, done: () => Promise<boolean>): Promise<void> => {
  for (let i = 0; i < 180 && !(await done()); i++) await run(page, 16);
};

test('du barillet plein à l’armure ouverte', async ({ page }) => {
  const seen = watch(page);
  await open(page);
  await arm(page);
  const shots = [{ label: 'aperçu tenu : six crans', png: await shot(page, 'septieme-1-apercu') }];
  await page.mouse.up({ button: 'right' });
  await run(page, 120);
  shots.push({ label: '120 ms : les balles rentrent', png: await page.screenshot() });
  await until(page, async () => (await state(page)).freeze > 0);
  await run(page, 16);
  shots.push({ label: 'sixième cran', png: await shot(page, 'septieme-2-sixieme') });
  await until(page, async () => (await state(page)).enemies.some((e) => e.open > 0));
  await run(page, 16);
  shots.push({ label: 'le Septième Coup', png: await shot(page, 'septieme-3-coup') });
  await run(page, 100);
  shots.push({ label: '+100 ms', png: await page.screenshot() });
  await run(page, 500);
  shots.push({ label: '+600 ms : armure ouverte', png: await shot(page, 'septieme-4-ouvert') });
  await sheet(page, 'septieme-planche', shots);
  expect((await state(page)).enemies.find((e) => e.kind === 'prelate')!.open).toBeGreaterThan(0);
  expect(seen.errors).toEqual([]);
});

/** Luminance moyenne de la capture, de 0 à 255. */
const luminance = async (page: Page, viewer: Page): Promise<number> => {
  const url = `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;
  return viewer.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    const canvas = new OffscreenCanvas(64, 36);
    const g = canvas.getContext('2d')!;
    g.drawImage(image, 0, 0, 64, 36);
    const d = g.getImageData(0, 0, 64, 36).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i]! + 0.7152 * d[i + 1]! + 0.0722 * d[i + 2]!;
    return sum / (d.length / 4);
  }, url);
};

test('les éclairs d’écran : moins de quatre par seconde', async ({ page }) => {
  await open(page);
  await arm(page);
  const viewer = await page.context().newPage();
  await viewer.setContent('<p></p>');
  await page.mouse.up({ button: 'right' });
  const series: number[] = [];
  for (let i = 0; i < 90; i++) {
    await run(page, 33);
    series.push(await luminance(page, viewer));
  }
  const jumps = series.filter((v, i) => i > 0 && v - series[i - 1]! > 25).length;
  console.log(`luminance moyenne ${Math.min(...series).toFixed(0)} à ${Math.max(...series).toFixed(0)}, ${jumps} sauts en ${series.length} images de 33 ms`);
  expect(jumps).toBeLessThan(4 * 3);
});
