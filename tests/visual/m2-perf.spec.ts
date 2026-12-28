// ROADMAP M2 : moins de 8 ms par image dans la scène la plus chargée. Tout à la fois : 28 ennemis des cinq
// sortes libres d'agir, couronne, escorte, braises, nuages, train qui part, aperçu, salves et pelle.
import { expect, test } from '@playwright/test';
import { CROWD5, CROWD5_EXTRAS } from './m2-sets.ts';
import { onScreen, stageM2 } from './scenes-m2.ts';
import { GPU, open, start, state, watch } from './support.ts';
import { addTimer, summary } from './timer.ts';

test.use(GPU);

test('la scène la plus chargée du Milestone 2 : temps par image', async ({ page }) => {
  test.setTimeout(120_000);
  const seen = watch(page);
  await addTimer(page);
  await open(page, 'desk', false);
  // CPU_THROTTLE=4 : le processeur bridé quatre fois, pour situer une machine modeste (la carte reste la même).
  const rate = Number(process.env.CPU_THROTTLE ?? 1);
  if (rate > 1) await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate });
  await page.keyboard.press('ShiftLeft');
  await start(page, 5);
  await page.waitForTimeout(300);
  // Le train s'ébranle (départ dans 12 s), la foule au plafond, tous libres d'agir.
  const awake = { ...CROWD5, foes: CROWD5.foes!.map((f) => ({ ...f, awake: true })) };
  await stageM2(page, { ...awake, ...CROWD5_EXTRAS, alma: [520, 440], clock: (150 - 12) * 60 });
  // Personne ne meurt, le Prélat reste au dernier tiers, et chaque seconde une gerbe et deux nuages de plus.
  await page.evaluate(() => {
    let frame = 0;
    const keep = (): void => {
      const s = window.septieme!.state() as import('../../src/core/index.ts').GameState;
      s.alma.hurtInvuln = 1e9;
      s.alma.invuln = 1e9;
      // Le train reste sur le départ : à 150 s il partirait, et la partie avec lui.
      if (s.clock > (150 - 3) * 60) s.clock = (150 - 12) * 60;
      for (const e of s.enemies) {
        e.hp = 1e6;
        if (e.kind === 'prelate') Object.assign(e, { maxHp: 1e6, stage: 3, open: 1e9 });
      }
      if (frame++ % 60 === 0) {
        const boss = s.enemies.find((e) => e.kind === 'prelate')!;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          s.embers.push({ id: s.nextId++, x: boss.x, y: boss.y, vx: Math.cos(a) * 6.7, vy: Math.sin(a) * 6.7, time: 0, returned: i % 3 === 0 });
        }
        s.clouds.push({ x: 640 + (frame % 200), y: 300, time: 0, delay: 30, life: 180 },
          { x: 900, y: 500 + (frame % 100), time: 0, delay: 30, life: 180 });
      }
      requestAnimationFrame(keep);
    };
    requestAnimationFrame(keep);
    window.frameTimes.length = 0;
    window.spikes.length = 0;
  });
  await page.mouse.move(...onScreen(1280, 720, 700, 330));
  let [most, embers, clouds] = [0, 0, 0];
  for (let i = 0; i < 8; i++) {
    await page.mouse.down();
    await page.waitForTimeout(900);
    await page.mouse.up();
    await page.keyboard.press('KeyE');
    await page.mouse.down({ button: 'right' });
    await page.waitForTimeout(500);
    const s = await state(page);
    [most, embers, clouds] = [Math.max(most, s.enemies.length), Math.max(embers, s.embers.length), Math.max(clouds, s.clouds.length)];
    await page.mouse.up({ button: 'right' });
    await page.waitForTimeout(600);
  }
  const { p95, text } = await summary(page);
  console.log(`M2 ${text} ; au plus ${most} ennemis, ${embers} braises, ${clouds} nuages`);
  console.log('pics :', (await page.evaluate(() => window.spikes)).slice(0, 8).join(' | ') || 'aucun');
  expect(most).toBeGreaterThanOrEqual(28);
  expect(p95).toBeLessThan(8);
  expect(seen.errors).toEqual([]);
  expect(seen.outside).toEqual([]);
});
