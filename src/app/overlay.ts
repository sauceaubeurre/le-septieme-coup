// Les écrans de texte posés sur le jeu : titre, pause, fin de combat.
import type { Stats } from './session.ts';
import type { Strings } from './strings/index.ts';

export type Screen = 'title' | 'play' | 'pause' | 'won' | 'lost';

const median = (values: number[]): number => {
  const v = [...values].sort((a, b) => a - b);
  return v.length ? v[Math.floor(v.length / 2)]! : 0;
};

const list = (items: readonly string[]): string => items.map((x) => `<li>${x}</li>`).join('');
const pct = (part: number, whole: number): string => (whole ? `${Math.round((100 * part) / whole)} %` : '—');

export const createOverlay = (root: HTMLElement) => {
  const box = document.createElement('div');
  // Sur un écran étroit, le texte rétrécit ; `safe` garde le titre visible s'il reste trop long.
  box.style.cssText = 'position:absolute;inset:0;display:none;flex-direction:column;align-items:center;'
    + 'justify-content:safe center;gap:min(14px,1.4vh);text-align:center;background:rgba(12,6,8,.78);'
    + 'padding:min(24px,3vw);font-size:min(16px,3.4vw);';
  root.appendChild(box);
  const head = (text: string): string => `<h1 style="margin:0;font-size:min(40px,6.4vw);letter-spacing:min(6px,.9vw)">${text}</h1>`;
  const lists = (s: Strings): string =>
    '<div style="display:flex;gap:40px;flex-wrap:wrap;justify-content:center;text-align:left;max-width:900px">'
    + `<div><b>${s.howTitle}</b><ol style="max-width:360px">${list(s.how)}</ol></div>`
    + `<div><b>${s.controlsTitle}</b><ul style="max-width:420px">${list(s.controls)}</ul></div></div>`;

  return {
    show(screen: Screen, s: Strings, stats?: Stats, seconds = 0): void {
      box.style.display = screen === 'play' ? 'none' : 'flex';
      if (screen === 'title') box.innerHTML = `${head(s.title)}<p>${s.subtitle}</p>${lists(s)}<p><b>${s.start}</b></p>`;
      if (screen === 'pause') box.innerHTML = `${head(s.paused)}${lists(s)}<p><b>${s.resume}</b></p>`;
      if ((screen === 'won' || screen === 'lost') && stats) {
        const rows = [
          [s.statAttempt, `${stats.attempt}`],
          [s.statTime, `${Math.floor(seconds / 60)} min ${Math.floor(seconds % 60)} s`],
          [s.statSalvos, `${stats.salvos}`],
          [s.statNotches, pct(stats.goodSalvos, stats.salvos)],
          [s.statPreview, pct(stats.previewed, stats.salvos)],
          [s.statHold, stats.holds.length ? `${Math.round((median(stats.holds) * 1000) / 60)} ms` : '—'],
          [s.statNearMiss, `${stats.nearMisses}`],
          [s.statHeals, `${stats.heals}`],
        ].map(([k, v]) => `<tr><td style="text-align:left;padding:2px 18px">${k}</td><td>${v}</td></tr>`).join('');
        const title = screen === 'won' ? s.won : stats.missed ? s.missed : s.lost;
        box.innerHTML = `${head(title)}${stats.test ? `<p><b>${s.testRun}</b></p>` : ''}<b>${s.stats}</b><table>${rows}</table><p><b>${s.again}</b></p>`;
      }
    },
  };
};
