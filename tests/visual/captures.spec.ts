// Images figées à graine fixe : titre, foule de 28 avec six fils, annonces, Septième Coup.
import { expect, test } from '@playwright/test';
import { CROWD, MELEE, stage, wake } from './scenes.ts';
import { freeze, GPU, open, run, shot, SIZES, start, state, watch } from './support.ts';
import type { Size } from './support.ts';

const view = (x: number, y: number): [number, number] => [x, 180 + y * 0.75];

/** Tient l'aperçu (bouton droit) le temps que les silhouettes entrent et que les fils se calculent. */
const hold = async (page: Parameters<typeof run>[0], size: Size, at: [number, number]): Promise<void> => {
  const k = Math.min(SIZES[size].width / 1280, SIZES[size].height / 720);
  const [x, y] = view(...at);
  await page.mouse.move(x * k + (SIZES[size].width - 1280 * k) / 2, y * k + (SIZES[size].height - 720 * k) / 2);
  await page.mouse.down({ button: 'right' });
  await run(page, 500);
};

test.use(GPU);

for (const size of ['desk', 'phone'] as const) {
  test(`mêlée sous la volte, ${size}`, async ({ page }) => {
    await open(page, size);
    await start(page, 7);
    await run(page, 100);
    await stage(page, MELEE);
    await hold(page, size, [720, 340]);
    await freeze(page);
    await wake(page);
    await run(page, 50);
    await shot(page, `${size}-melee`);
  });

  test(`titre et foule de 28, ${size}`, async ({ page }) => {
    const seen = watch(page);
    await open(page, size);
    await run(page, 100);
    await shot(page, `${size}-titre`);
    await start(page, 7);
    await run(page, 100);
    await stage(page, CROWD);
    await hold(page, size, [700, 330]);
    await freeze(page);
    await wake(page);
    await run(page, 50);
    const s = await state(page);
    expect(s.enemies).toHaveLength(28);
    expect(s.balls.every((b) => b.state === 'planted')).toBe(true);
    await shot(page, `${size}-foule`);
    expect(seen.errors).toEqual([]);
    expect(seen.outside).toEqual([]);
  });

  test(`annonces du Prélat, ${size}`, async ({ page }) => {
    await open(page, size);
    await start(page, 7);
    await run(page, 100);
    const scenes = {
      volte: { alma: [600, 390] as [number, number], foes: [{ kind: 'prelate' as const, x: 640, y: 360, facing: 0, attack: 'spin' as const }] },
      balayage: { alma: [500, 420] as [number, number], foes: [{ kind: 'prelate' as const, x: 640, y: 360, attack: 'sweep' as const }] },
      charge: { alma: [200, 500] as [number, number], foes: [{ kind: 'prelate' as const, x: 900, y: 250, attack: 'charge' as const }] },
      onde: {
        alma: [330, 420] as [number, number], foes: [{ kind: 'prelate' as const, x: 760, y: 330, attack: 'wave' as const }],
        zones: [[330, 420], [390, 440], [450, 460]] as [number, number][], rings: [[760, 330, 200] as [number, number, number]],
      },
    };
    for (const [name, scene] of Object.entries(scenes)) {
      await freeze(page, false);
      await stage(page, scene);
      await run(page, 400);
      await freeze(page);
      await wake(page);
      await run(page, 50);
      await shot(page, `${size}-${name}`);
    }
  });
}

test('le Prélat contre les deux murs', async ({ page }) => {
  await open(page, 'desk');
  await start(page, 7);
  await run(page, 100);
  await stage(page, {
    alma: [640, 360],
    foes: [{ kind: 'prelate', x: 50, y: 330, facing: 0 }, { kind: 'prelate', x: 1230, y: 330, facing: Math.PI }],
  });
  await run(page, 200);
  await freeze(page);
  await wake(page);
  await run(page, 50);
  await shot(page, 'desk-bords');
});
