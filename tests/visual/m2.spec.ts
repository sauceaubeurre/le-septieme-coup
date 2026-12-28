// Milestone 2, images figées : les cinq sortes, 28 ennemis, couronne, plomb, escorte, nuages, train.
// Chaque capture existe en couleur et en gris, à 1280×720 et 390×844.
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { begin } from './m2-live.ts';
import { CLOUDS, CROWD5, CROWD5_EXTRAS, crowned, ESCORT, LEAD, LINEUP } from './m2-sets.ts';
import { onScreen, stageM2 } from './scenes-m2.ts';
import type { SceneM2 } from './scenes-m2.ts';
import { wake } from './scenes.ts';
import { freeze, GPU, run, shot, SIZES, start, state, watch } from './support.ts';
import type { Size } from './support.ts';

test.use(GPU);

/** Pose, laisse vivre les fumées, fige, puis ajoute ce qui ne doit pas bouger. */
const still = async (page: Page, scene: SceneM2, size: Size, extras?: SceneM2, hold?: [number, number]): Promise<void> => {
  await freeze(page, false);
  // Un combat neuf par image, posé avant toute image : sinon les morts de la scène d'avant traînent au sol.
  await start(page, 7);
  await stageM2(page, { ...scene, foes: scene.foes ?? [] });
  if (hold) {
    const [x, y] = onScreen(SIZES[size].width, SIZES[size].height, ...hold);
    await page.mouse.move(x, y);
    await page.mouse.down({ button: 'right' });
  }
  await run(page, 600);
  await freeze(page);
  if (extras) await stageM2(page, extras);
  await wake(page);
  await run(page, 50);
};

for (const size of ['desk', 'phone'] as const) {
  test(`les cinq sortes et 28 ennemis, ${size}`, async ({ page }) => {
    const seen = watch(page);
    await begin(page, size);
    await still(page, LINEUP, size);
    await shot(page, `m2-${size}-sortes`);
    await still(page, CROWD5, size, CROWD5_EXTRAS, [700, 330]);
    const s = await state(page);
    expect(s.enemies).toHaveLength(28);
    expect(new Set(s.enemies.map((e) => e.kind)).size).toBe(6);
    await shot(page, `m2-${size}-foule5`);
    expect(seen.errors).toEqual([]);
    expect(seen.outside).toEqual([]);
  });

  test(`balayage et couronne, ${size}`, async ({ page }) => {
    await begin(page, size);
    await still(page, crowned('sweep', 0.6), size);
    await shot(page, `m2-${size}-balayage`);
    for (const [name, progress] of [['debut', 0.12], ['milieu', 0.5], ['fin', 0.95]] as const) {
      await still(page, crowned('burst', progress), size);
      await shot(page, `m2-${size}-couronne-${name}`);
    }
  });

  test(`plomb, escorte et nuages, ${size}`, async ({ page }) => {
    await begin(page, size);
    await still(page, LEAD, size);
    await shot(page, `m2-${size}-plomb`);
    await still(page, ESCORT, size);
    await shot(page, `m2-${size}-escorte`);
    await still(page, CLOUDS, size, { clouds: [[660, 270, 75], [1010, 230, 14]] });
    await shot(page, `m2-${size}-nuages`);
    // Les fils : tirets pour le plomb froid, points ternes pour l'éteint. Deux pénitents sur leur chemin.
    await still(page, { ...LEAD, foes: [{ kind: 'penitent', x: 460, y: 390 }, { kind: 'penitent', x: 630, y: 450 }] },
      size, undefined, [700, 330]);
    await shot(page, `m2-${size}-plomb-fils`);
  });

  test(`le train s'en va, ${size}`, async ({ page }) => {
    const seen = watch(page);
    await begin(page, size);
    // Secondes avant le départ (150 s) : à quai, il s'ébranle, à mi-course, presque sorti, parti.
    for (const left of [25, 17, 10, 4, -2]) {
      await still(page, { clock: (150 - left) * 60, foes: [] }, size);
      await shot(page, `m2-${size}-train-${left < 0 ? 'parti' : left}`);
    }
    expect(seen.errors).toEqual([]);
  });
}
