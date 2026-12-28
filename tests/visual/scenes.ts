// Scènes montées dans l'état vivant du jeu, par la poignée de test : `src/` n'est pas touché.
import type { Page } from '@playwright/test';
import type { GameState } from '../../src/core/index.ts';

export interface Foe {
  kind: 'penitent' | 'shield' | 'duelist' | 'prelate'; x: number; y: number;
  facing?: number; attack?: 'thrust' | 'rush' | 'sweep' | 'spin' | 'charge' | 'wave'; progress?: number;
}
export interface Ball { x: number; y: number; cold?: boolean }
export interface Scene {
  alma: [number, number]; foes: Foe[]; balls?: Ball[];
  zones?: [number, number][]; rings?: [number, number, number][];
}

/**
 * Pose la scène. Les ennemis sont figés (étourdis, au repos) ; sans `attack` ils attendent.
 * Les annonces sont posées à `progress` (0 à 1) de leur durée, jeu en marche ou non.
 */
export const stage = (page: Page, scene: Scene): Promise<void> => page.evaluate(async (sc) => {
  const paths = ['/src/core/index.ts', '/src/core/spawn.ts'];
  const core = (await import(/* @vite-ignore */ paths[0]!)) as typeof import('../../src/core/index.ts');
  const { spawnEnemy } = (await import(/* @vite-ignore */ paths[1]!)) as typeof import('../../src/core/spawn.ts');
  const t = core.DEFAULT_TUNING;
  const s = window.septieme!.state() as GameState;
  s.enemies = [];
  Object.assign(s.alma, { x: sc.alma[0], y: sc.alma[1] });
  for (const f of sc.foes) {
    const e = spawnEnemy(s, t, f.kind, f.x, f.y);
    Object.assign(e, { facing: f.facing ?? Math.atan2(sc.alma[1] - f.y, sc.alma[0] - f.x), stun: 1e9, rest: 1e9, hp: 1e6 });
    if (!f.attack) continue;
    const duration = f.kind === 'prelate'
      ? t.boss.tele[f.attack as 'sweep' | 'spin' | 'charge' | 'wave']
      : t.minions[f.kind].tele;
    Object.assign(e, { attack: f.attack, phase: 'tele', duration, time: Math.round(duration * (f.progress ?? 0.6)) });
  }
  (sc.balls ?? []).forEach((b, i) => Object.assign(s.balls[i]!, {
    state: 'planted', x: b.x, y: b.y, fromX: b.cold ? sc.alma[0] : -900, fromY: b.cold ? sc.alma[1] : 0,
    red: !b.cold, order: i, host: -1, hit: [],
  }));
  s.zones = (sc.zones ?? []).map(([x, y]) => ({ x, y, r: t.boss.censer.radius, time: 0, delay: t.boss.tele.censer, hold: 0 }));
  s.rings = (sc.rings ?? []).map(([x, y, r]) => ({ x, y, r }));
}, scene);

/** Retire l'étourdissement : sans le tremblement des étourdis, les postures d'annonce se voient. */
export const wake = (page: Page): Promise<void> => page.evaluate(() => {
  for (const e of (window.septieme!.state() as GameState).enemies) e.stun = 0;
});

const toAlma = (x: number, y: number): number => Math.atan2(420 - y, 230 - x);

/** 28 ennemis (un Prélat qui annonce une volte, 27 autres), six balles, une onde en cours. */
export const CROWD: Scene = {
  alma: [230, 420],
  foes: [
    { kind: 'prelate', x: 700, y: 330, facing: toAlma(700, 330), attack: 'spin' },
    ...Array.from({ length: 27 }, (_, i): Foe => {
      const kind = (['penitent', 'shield', 'duelist'] as const)[i % 3]!;
      const x = 420 + (i % 9) * 92 + (i % 2) * 18;
      const y = [90, 560, 660][Math.floor(i / 9)]!;
      const attack = i === 1 ? 'thrust' : i === 9 ? 'thrust' : i === 11 ? 'rush' : undefined;
      return { kind, x, y, ...(attack ? { attack } : {}) };
    }),
  ],
  balls: [
    { x: 1230, y: 250 }, { x: 1230, y: 330 }, { x: 1230, y: 400 }, { x: 1150, y: 40 },
    { x: 240, y: 40 }, { x: 900, y: 690, cold: true },
  ],
  rings: [[700, 330, 260]],
};

/** La mêlée la plus serrée : la volte armée sur Alma, les six fils qui convergent sur elle, la foule autour. */
export const MELEE: Scene = {
  alma: [650, 400],
  foes: [
    { kind: 'prelate', x: 720, y: 340, facing: 0, attack: 'spin', progress: 0.8 },
    ...Array.from({ length: 13 }, (_, i): Foe => {
      const kind = (['penitent', 'shield', 'penitent', 'duelist'] as const)[i % 4]!;
      const angle = (i / 13) * 2 * Math.PI + 0.3;
      const r = i % 2 ? 150 : 215;
      const attack = i === 5 || i === 9 ? (kind === 'duelist' ? 'rush' : 'thrust') : undefined;
      return { kind, x: 650 + Math.cos(angle) * r * 1.4, y: 400 + Math.sin(angle) * r, ...(attack ? { attack } : {}) };
    }),
  ],
  balls: [{ x: 1230, y: 120 }, { x: 1230, y: 620 }, { x: 900, y: 40 }, { x: 60, y: 90 }, { x: 40, y: 560 }, { x: 420, y: 690 }],
};
