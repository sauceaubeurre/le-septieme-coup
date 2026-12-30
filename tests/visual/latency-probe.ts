// Le chronomètre commun : de l'évènement d'entrée à la première image qui montre son effet.
import type { Page } from '@playwright/test';

declare global {
  interface Window { measured: Promise<number> }
}

export const latency = async (page: Page, event: string, effect: string, act: () => Promise<unknown>): Promise<number> => {
  // L'écouteur est posé et confirmé avant le geste : sinon le clic peut arriver avant lui.
  await page.evaluate(([type, test]) => {
    let from = 0;
    window.addEventListener(type!, () => { from ||= performance.now(); }, { capture: true, once: true });
    const done = new Function('s', `return ${test};`) as (s: unknown) => boolean;
    const asked = performance.now();
    window.measured = new Promise<number>((resolve, reject) => {
      const look = (): void => {
        const s = window.septieme!.state() as { status: string; balls: { state: string }[] };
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

export const FIRED = 's.balls.some((b) => b.state !== "chamber")';
