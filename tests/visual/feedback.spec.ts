// Les signes du 30 décembre : raté, amorti, froid sans cran, cran validé, et la protection qui se résorbe.
import { expect, test } from '@playwright/test';
import { begin, point, release, settle, until } from './m2-live.ts';
import { stageM2 } from './scenes-m2.ts';
import { run, shot, state, watch } from './support.ts';

for (const size of ['desk', 'phone'] as const) {
  test(`amorti, froid et cran sur la même salve, ${size}`, async ({ page }) => {
    const seen = watch(page);
    await begin(page, size);
    // Alma à l'ouest, trois balles à l'est : le bouclier lui tourne le dos, les deux autres la regardent.
    await settle(page, {
      alma: [200, 360],
      foes: [{ kind: 'shield', x: 650, y: 190, facing: 0.36 }, { kind: 'penitent', x: 650, y: 360 }, { kind: 'penitent', x: 650, y: 530 }],
      balls: [{ x: 1100, y: 20 }, { x: 1100, y: 360, lead: 'cold' }, { x: 1100, y: 700 }],
    });
    await release(page);
    await page.keyboard.press('KeyR');
    await until(page, (s) => s.enemies.filter((e) => e.hp < 1e6).length === 3);
    await run(page, 50);
    await shot(page, `verdicts-${size}`);
    expect([seen.errors, seen.outside]).toEqual([[], []]);
  });

  test(`raté, ${size}`, async ({ page }) => {
    await begin(page, size);
    await settle(page, { alma: [300, 360], foes: [{ kind: 'penitent', x: 650, y: 600 }], balls: [] });
    await point(page, size, 1000, 250);
    await page.mouse.down();
    await run(page, 16);
    await page.mouse.up();
    await until(page, (s) => s.balls.some((b) => b.state === 'planted'));
    await run(page, 120);
    await shot(page, `rate-${size}`);
  });

  test(`protection : éclair, puis contour qui se résorbe, ${size}`, async ({ page }) => {
    await begin(page, size);
    await settle(page, { alma: [640, 400], foes: [{ kind: 'penitent', x: 900, y: 400 }], balls: [] });
    await stageM2(page, { zones: [[640, 400]] });
    await until(page, (s) => s.alma.hp < 5);
    await run(page, 33);
    await shot(page, `garde-${size}-eclair`);
    await run(page, 560);
    await shot(page, `garde-${size}-mi`);
    expect((await state(page)).alma.hurtInvuln).toBeGreaterThan(20);
    await run(page, 500);
    await shot(page, `garde-${size}-fin`);
  });
}
