// ROADMAP M1 : moins de 8 ms par image à 28 ennemis. La réponse au bouton est dans latency.spec.ts.
import { expect, test } from '@playwright/test';
import { CROWD, stage, wake } from './scenes.ts';
import { GPU, open, start, state, watch } from './support.ts';
import { addTimer, summary } from './timer.ts';

test.use(GPU);

test('28 ennemis, aperçu tenu et salves : temps par image', async ({ page }) => {
  const seen = watch(page);
  await addTimer(page);
  await open(page, 'desk', false);
  // CPU_THROTTLE=4 : le processeur bridé quatre fois, pour situer une machine modeste (la carte reste la même).
  const rate = Number(process.env.CPU_THROTTLE ?? 1);
  if (rate > 1) await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate });
  await page.keyboard.press('ShiftLeft');
  await start(page, 5);
  await page.waitForTimeout(300);
  await stage(page, CROWD);
  await wake(page);
  // Personne ne meurt : la scène reste à son plus chargé.
  await page.evaluate(() => {
    const keep = (): void => {
      const s = window.septieme!.state() as { alma: { hurtInvuln: number }; enemies: { hp: number; rest: number }[] };
      s.alma.hurtInvuln = 1e9;
      for (const e of s.enemies) e.hp = 1e6;
      requestAnimationFrame(keep);
    };
    requestAnimationFrame(keep);
    window.frameTimes.length = 0;
    window.spikes.length = 0;
  });
  await page.mouse.move(700, 430);
  for (let i = 0; i < 5; i++) {
    await page.mouse.down();
    await page.waitForTimeout(900);
    await page.mouse.up();
    await page.mouse.down({ button: 'right' });
    await page.waitForTimeout(700);
    await page.mouse.up({ button: 'right' });
    await page.waitForTimeout(600);
  }
  // La même foule, six balles dans le dos du Prélat : trois Septièmes Coups de suite, le moment le plus chargé.
  let sevens = 0;
  for (let i = 0; i < 3; i++) {
    await stage(page, { ...CROWD, balls: [234, 248, 262, 276, 290, 304].map((y) => ({ x: 1190, y })) });
    await wake(page);
    await page.mouse.down({ button: 'right' });
    await page.waitForTimeout(300);
    await page.mouse.up({ button: 'right' });
    await page.waitForTimeout(1300);
    sevens += Number((await state(page)).enemies.some((e) => e.open > 0));
  }
  console.log(`Septièmes Coups joués dans la foule : ${sevens} sur 3`);
  const { p95, text } = await summary(page);
  console.log(`${text} ; ${(await state(page)).enemies.length} ennemis`);
  console.log('pics :', (await page.evaluate(() => window.spikes)).join(' | ') || 'aucun');
  expect((await state(page)).enemies.length).toBeGreaterThanOrEqual(28);
  expect(p95).toBeLessThan(8);
  expect(seen.errors).toEqual([]);
});
