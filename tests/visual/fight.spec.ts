// Un combat entier joué par le robot « correct » à la manette, horloge simulée, sans erreur ni requête sortante,
// puis les premières secondes en planche : ce qu'un nouveau venu verrait.
import { expect, test } from '@playwright/test';
import { addPad, drive } from './pad.ts';
import { GPU, open, run, sheet, shot, start, state, watch } from './support.ts';

test.use(GPU);

const SEED = 3;

test('un combat joué en entier', async ({ page }) => {
  test.setTimeout(420_000);
  const seen = watch(page);
  await addPad(page);
  await open(page);
  // Un appui ouvre le son, comme chez un joueur.
  await page.keyboard.press('ShiftLeft');
  await start(page, SEED);
  await drive(page, 'average', SEED);
  let now = await state(page);
  for (let i = 1; i <= 60 && now.status === 'play'; i++) {
    await run(page, 5000);
    now = await state(page);
    const boss = now.enemies.find((e) => e.kind === 'prelate');
    console.log(`${(now.step / 60).toFixed(0)} s : ${now.status}, Alma ${now.alma.hp} PV en ${now.alma.x.toFixed(0)},${now.alma.y.toFixed(0)}, `
      + `Prélat ${boss ? `${boss.hp.toFixed(0)} en ${boss.x.toFixed(0)},${boss.y.toFixed(0)}` : '-'}, ${now.enemies.length} ennemis, `
      + `balles ${now.balls.map((b) => b.state[0]).join('')}, tirs ${now.shots}`);
  }
  await run(page, 2500);
  await shot(page, 'fin-de-combat');
  expect(now.status).not.toBe('play');
  expect(seen.errors).toEqual([]);
  expect(seen.outside).toEqual([]);
  if (seen.warnings.length) console.log('avertissements :', [...new Set(seen.warnings)].slice(0, 5));
});

test('cinq secondes de jeu, puis l’arrivée du Prélat', async ({ page }) => {
  test.setTimeout(240_000);
  await addPad(page);
  await open(page);
  await start(page, SEED);
  await drive(page, 'average', SEED);
  const opening: { label: string; png: Buffer }[] = [];
  await run(page, 1000);
  for (let i = 1; i <= 10; i++) {
    await run(page, 500);
    opening.push({ label: `${(1 + i * 0.5).toFixed(1)} s`, png: await page.screenshot() });
  }
  await sheet(page, 'cinq-secondes', opening);
  await run(page, 25_000);
  const boss: { label: string; png: Buffer }[] = [];
  for (let i = 1; i <= 10; i++) {
    await run(page, 700);
    const s = await state(page);
    const attack = s.enemies.find((e) => e.kind === 'prelate');
    boss.push({ label: `${(s.step / 60).toFixed(1)} s ${attack && attack.phase !== 'walk' ? attack.attack : ''}`, png: await page.screenshot() });
  }
  await sheet(page, 'prelat', boss);
});
