// Chronomètre la boucle du jeu (`loop`), puis attend que la carte ait fini en relisant un pixel.
import type { Page } from '@playwright/test';

declare global {
  interface Window { frameTimes: number[]; spikes: string[]; renderer: string }
}

export const addTimer = (page: Page): Promise<unknown> => page.addInitScript(() => {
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
    // Part du jeu seul : le reste est l'attente de la carte, imposée par la mesure.
    const code = performance.now() - before;
    gl?.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    const spent = performance.now() - before;
    window.frameTimes.push(spent);
    const s = window.septieme?.state() as { step: number; salvo: unknown } | undefined;
    if (spent > 8) window.spikes.push(`image ${window.frameTimes.length}, pas ${s?.step}${s?.salvo ? ', en salve' : ''} : ${spent.toFixed(1)} ms (jeu ${code.toFixed(1)})`);
  });
});

/** Médiane, centiles, pire et nombre d'images au-delà de 8 ms, en une phrase. */
export const summary = async (page: Page): Promise<{ p95: number; text: string }> => {
  const { times, renderer } = await page.evaluate(() => ({ times: [...window.frameTimes].sort((a, b) => a - b), renderer: window.renderer }));
  const at = (p: number): number => times[Math.floor((times.length - 1) * p)]!;
  const text = `${renderer} : ${times.length} images, médiane ${at(0.5).toFixed(2)} ms, 95 % ${at(0.95).toFixed(2)} ms, `
    + `99 % ${at(0.99).toFixed(2)} ms, pire ${at(1).toFixed(2)} ms, ${times.filter((v) => v > 8).length} au-delà de 8 ms`;
  return { p95: at(0.95), text };
};
