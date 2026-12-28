// ROADMAP M1 : moins de 8 ms par image à 28 ennemis. La réponse au bouton est dans latency.spec.ts.
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { CROWD, stage, wake } from './scenes.ts';
import { GPU, open, start, state, watch } from './support.ts';

test.use(GPU);

declare global {
  interface Window { frameTimes: number[]; spikes: string[]; renderer: string }
}

/** Chronomètre la boucle du jeu (`loop`), puis attend que la carte ait fini en relisant un pixel. */
const addTimer = (page: Page): Promise<unknown> => page.addInitScript(() => {
  window.frameTimes = [];
  window.spikes = [];
  let gl: WebGL2RenderingContext | null = null;
  const getContext = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: unknown[]) {
    const context = (getContext as (...a: unknown[]) => unknown).apply(this, args);
    if (args[0] === 'webgl2' && context) {
      gl = context as WebGL2RenderingContext;
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      window.renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'inconnu');
    }
    return context;
  } as typeof getContext;
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (callback) => raf((now) => {
    if (callback.name !== 'loop') { callback(now); return; }
    const before = performance.now();
    callback(now);
    gl?.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    const spent = performance.now() - before;
    window.frameTimes.push(spent);
    const s = window.septieme?.state() as { step: number; salvo: unknown } | undefined;
    if (spent > 8) window.spikes.push(`image ${window.frameTimes.length}, pas ${s?.step}${s?.salvo ? ', en salve' : ''} : ${spent.toFixed(1)} ms`);
  });
});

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
  const { times, renderer } = await page.evaluate(() => ({ times: [...window.frameTimes].sort((a, b) => a - b), renderer: window.renderer }));
  const at = (p: number): number => times[Math.floor((times.length - 1) * p)]!;
  console.log(`${renderer} : ${times.length} images, médiane ${at(0.5).toFixed(2)} ms, 95 % ${at(0.95).toFixed(2)} ms, 99 % ${at(0.99).toFixed(2)} ms, pire ${at(1).toFixed(2)} ms, ${times.filter((v) => v > 8).length} au-delà de 8 ms ; ${(await state(page)).enemies.length} ennemis`);
  console.log('pics :', (await page.evaluate(() => window.spikes)).join(' | ') || 'aucun');
  expect((await state(page)).enemies.length).toBeGreaterThanOrEqual(28);
  expect(at(0.95)).toBeLessThan(8);
  expect(seen.errors).toEqual([]);
});
