// ROADMAP M1 : moins de 100 ms entre le bouton et sa réponse à l'écran, clavier, souris et manette.
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { addPad } from './pad.ts';
import { GPU, open, start, state } from './support.ts';

test.use(GPU);

declare global {
  interface Window { measured: Promise<number> }
}

/** Délai entre l'évènement d'entrée et la fin de la première image qui montre l'effet. */
const latency = async (page: Page, event: string, effect: string, act: () => Promise<unknown>): Promise<number> => {
  // L'écouteur est posé et confirmé avant le geste : sinon le clic peut arriver avant lui.
  await page.evaluate(([type, test]) => {
    let from = 0;
    window.addEventListener(type!, () => { from ||= performance.now(); }, { capture: true, once: true });
    const done = new Function('s', `return ${test};`) as (s: unknown) => boolean;
    const asked = performance.now();
    window.measured = new Promise<number>((resolve, reject) => {
      const look = (): void => {
        const s = window.septieme!.state() as { status: string; alma: { hp: number }; balls: { state: string }[] };
        if (from && done(s)) resolve(performance.now() - from);
        else if (performance.now() - (from || asked) > 3000) {
          reject(new Error(`${type} ${from ? 'sans effet' : 'jamais reçu'} : partie ${s.status}, balles ${s.balls.map((b) => b.state).join(' ')}`));
        } else requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    });
  }, [event, effect] as const);
  await act();
  return page.evaluate(() => window.measured);
};

const out = async (page: Page): Promise<number> => (await state(page)).balls.filter((b) => b.state !== 'chamber').length;
const trigger = (page: Page, value: number): Promise<void> => page.evaluate((v) => {
  // Stick droit relâché avec la gâchette : sinon la manette reste l'appareil actif et la souris est ignorée.
  window.robotPad!.axes = v ? [0, 0, 1, 0] : [0, 0, 0, 0];
  window.dispatchEvent(new Event(v ? 'padpress' : 'padrelease'));
  window.robotPad!.buttons[7]!.value = v;
}, value);

/** Rappelle tout et attend que le barillet soit plein. */
const reload = async (page: Page): Promise<void> => {
  await page.mouse.down({ button: 'right' });
  await page.waitForTimeout(150);
  await page.mouse.up({ button: 'right' });
  await page.waitForTimeout(1500);
};

test('du bouton à l’image : tir, ruée, rappel, pelle, manette', async ({ page }) => {
  test.setTimeout(120_000);
  await addPad(page);
  await open(page, 'desk', false);
  await start(page, 5);
  // Invulnérable : immobile trente secondes au milieu de la foule, Alma mourrait avant la fin de la mesure.
  await page.evaluate(() => { (window.septieme!.state() as { alma: { hurtInvuln: number } }).alma.hurtInvuln = 1e9; });
  await page.waitForTimeout(500);
  await page.mouse.move(900, 400);
  const balls = 's.balls.filter((b) => b.state !== "chamber").length > ';
  // Le tout premier geste d'une session ouvre le son. En jeu, l'écran titre l'a déjà payé.
  const cold = await latency(page, 'mousedown', `${balls}0`, () => page.mouse.down());
  await page.mouse.up();
  const times: Record<'tir' | 'gachette' | 'rappel' | 'ruee' | 'pelle', number[]> = { tir: [], gachette: [], rappel: [], ruee: [], pelle: [] };
  for (let i = 0; i < 5; i++) {
    await reload(page);
    times.tir.push(await latency(page, 'mousedown', `${balls}${await out(page)}`, () => page.mouse.down()));
    await page.mouse.up();
    // La balle doit être plantée pour que le rappel réponde : jusqu'au mur le plus loin, près d'une seconde.
    await page.waitForTimeout(1300);
    await page.mouse.down({ button: 'right' });
    await page.waitForTimeout(200);
    // Une balle au pied d'Alma rentre dans le pas même du rappel : la salve ne se voit alors jamais ouverte.
    const home = 's.salvo !== null || s.balls.every((b) => b.state === "chamber")';
    times.rappel.push(await latency(page, 'mouseup', home, () => page.mouse.up({ button: 'right' })));
    await page.waitForTimeout(1500);
    times.gachette.push(await latency(page, 'padpress', `${balls}${await out(page)}`, () => trigger(page, 1)));
    await trigger(page, 0);
    await page.waitForTimeout(800);
    times.ruee.push(await latency(page, 'keydown', 's.alma.dash > 0', () => page.keyboard.press('Space')));
    await page.waitForTimeout(800);
    times.pelle.push(await latency(page, 'keydown', '(s.cards.shovel?.wait ?? 0) > 0', () => page.keyboard.press('KeyE')));
    await page.waitForTimeout(1600);
  }
  const summary = Object.entries(times).map(([name, list]) => {
    const sorted = [...list].sort((a, b) => a - b);
    return `${name} médiane ${sorted[2]!.toFixed(0)}, pire ${sorted[4]!.toFixed(0)} ms`;
  });
  console.log(`premier geste (son compris) ${cold.toFixed(0)} ms ; puis ${summary.join(' ; ')} (5 essais chacun)`);
  for (const ms of Object.values(times).flat()) expect(ms).toBeLessThan(100);
});
