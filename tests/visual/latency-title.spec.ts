// Le premier geste, à froid : au démarrage direct des tests, puis par le vrai parcours depuis l'écran titre,
// qui réveille le son. Le seuil de 100 ms vaut pour le premier tir réel en combat.
import { expect, test } from '@playwright/test';
import type { Browser } from '@playwright/test';
import { FIRED, latency } from './latency-probe.ts';
import { open, start } from './support.ts';

type Path = 'direct' | 'clic' | 'espace';
const TRIES = 5;

/** Une page neuve par essai : le geste à froid n'existe qu'une fois. Rend [départ, premier tir] en ms. */
const once = async (browser: Browser, path: Path): Promise<[number, number]> => {
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:5173' });
  const page = await context.newPage();
  await open(page, 'desk', false);
  await page.waitForTimeout(800);
  await page.mouse.move(900, 400);
  let begin = 0;
  // La partie existe déjà derrière le titre, figée : un combat neuf se reconnaît à son horloge.
  const fresh = 's.status === "play" && s.clock > 0';
  if (path === 'direct') await start(page, 5);
  else if (path === 'clic') {
    begin = await latency(page, 'mousedown', fresh, () => page.mouse.down());
    await page.mouse.up();
  } else begin = await latency(page, 'keydown', fresh, () => page.keyboard.press('Space'));
  await page.waitForTimeout(1200);
  const shot = await latency(page, 'mousedown', FIRED, () => page.mouse.down());
  await context.close();
  return [begin, shot];
};

const spread = (list: number[]): string => {
  const sorted = [...list].sort((a, b) => a - b);
  return `médiane ${sorted[sorted.length >> 1]!.toFixed(0)}, pire ${sorted.at(-1)!.toFixed(0)} ms`;
};

for (const path of ['direct', 'clic', 'espace'] as const) {
  test(`premier tir à froid, départ ${path}`, async ({ browser }) => {
    test.setTimeout(120_000);
    const list: [number, number][] = [];
    for (let i = 0; i < TRIES; i++) list.push(await once(browser, path));
    const begun = path === 'direct' ? '' : ` ; du geste au combat ${spread(list.map((x) => x[0]))}`;
    console.log(`${path} : premier tir ${spread(list.map((x) => x[1]))}${begun} (${TRIES} pages neuves)`);
    // Le démarrage direct est un raccourci de test : son premier tir paie le réveil du son, on le publie seulement.
    if (path !== 'direct') for (const [, shot] of list) expect(shot).toBeLessThan(100);
  });
}
