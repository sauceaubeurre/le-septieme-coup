import { expect, test } from '@playwright/test';
import type { GameState } from '../../src/core/index.ts';

const state = (page: import('@playwright/test').Page): Promise<GameState> =>
  page.evaluate(() => window.septieme!.state() as GameState);

test('le jeu démarre, tire, se déplace et rappelle, sans erreur', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await page.screenshot({ path: 'tests/visual/shots/title.png' });

  await page.keyboard.press('Space');
  await page.waitForTimeout(300);
  await page.mouse.move(900, 500);
  await page.mouse.down();
  await page.waitForTimeout(1100);
  await page.mouse.up();
  expect((await state(page)).balls.filter((b) => b.state !== 'chamber').length).toBeGreaterThan(3);

  await page.keyboard.down('KeyS');
  await page.waitForTimeout(450);
  await page.keyboard.up('KeyS');
  await page.mouse.down({ button: 'right' });
  await page.waitForTimeout(150);
  await page.screenshot({ path: 'tests/visual/shots/preview.png' });
  await page.mouse.up({ button: 'right' });
  await page.waitForTimeout(700);
  expect((await state(page)).balls.filter((b) => b.state === 'chamber').length).toBeGreaterThan(3);
  await page.screenshot({ path: 'tests/visual/shots/after-recall.png' });
  expect(errors).toEqual([]);
});
