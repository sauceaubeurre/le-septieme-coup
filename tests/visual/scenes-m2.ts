// Scènes du Milestone 2 : tout ce que `stage` ne sait pas poser (cloche, encens, escorte, braises, plomb
// éteint, tombes, clous, horloge du train). Posées dans l'état vivant du jeu ; `src/` n'est pas touché.
import type { Page } from '@playwright/test';
import type { Attack, EnemyKind, GameState } from '../../src/core/index.ts';

export interface FoeM2 {
  kind: EnemyKind; x: number; y: number; facing?: number; attack?: Attack;
  /** Part de l'annonce écoulée (0 à 1). */
  progress?: number;
  /** Blindé d'escorte du premier Prélat de la scène. */
  guard?: boolean; stage?: 1 | 2 | 3; hp?: number;
  /** Laissé libre d'agir : il n'est ni étourdi ni figé. */
  awake?: boolean;
  /** Pas restants avant la prochaine cloche ou braise, et avant le prochain nuage. */
  cooldown?: number; censing?: number;
}
export interface BallM2 { x: number; y: number; lead?: 'cold' | 'red' | 'doused' }
export interface SceneM2 {
  alma?: [number, number]; foes?: FoeM2[]; balls?: BallM2[];
  /** x, y, pas écoulés depuis le jet. */
  clouds?: [number, number, number][];
  /** x, y, angle, renvoyée par la pelle. */
  embers?: [number, number, number, boolean?][];
  graves?: [number, number][];
  zones?: [number, number][]; rings?: [number, number, number][];
  clock?: number; hp?: number; shovelWait?: number;
}

/** Pose la scène ; seuls les champs donnés sont remplacés. Sans `foes`, les ennemis restent. */
export const stageM2 = (page: Page, scene: SceneM2): Promise<void> => page.evaluate(async (sc) => {
  const paths = ['/src/core/index.ts', '/src/core/spawn.ts'];
  const core = (await import(/* @vite-ignore */ paths[0]!)) as typeof import('../../src/core/index.ts');
  const { spawnEnemy } = (await import(/* @vite-ignore */ paths[1]!)) as typeof import('../../src/core/spawn.ts');
  const t = core.DEFAULT_TUNING;
  const s = window.septieme!.state() as GameState;
  if (sc.alma) Object.assign(s.alma, { x: sc.alma[0], y: sc.alma[1] });
  if (sc.foes) s.enemies = [];
  let boss = 0;
  for (const f of sc.foes ?? []) {
    const e = spawnEnemy(s, t, f.kind, f.x, f.y);
    const facing = f.facing ?? Math.atan2(s.alma.y - f.y, s.alma.x - f.x);
    Object.assign(e, { facing, stun: f.awake ? 0 : 1e9, rest: 1e9, hp: f.hp ?? (f.awake ? e.hp : 1e6) });
    if (!f.awake) e.maxHp = Math.max(e.maxHp, e.hp);
    if (f.kind === 'prelate') {
      boss ||= e.id;
      Object.assign(e, { stage: f.stage ?? 1, open: (f.stage ?? 1) >= 3 ? 1e9 : 0 });
    }
    if (f.guard) e.guard = boss;
    if (f.cooldown !== undefined) e.cooldown = f.cooldown;
    if (f.censing !== undefined) e.censing = f.censing;
    if (!f.attack) continue;
    const tele = f.kind !== 'prelate' ? t.minions[f.kind].tele
      : t.boss.tele[f.attack === 'burst' ? 'sweep' : f.attack as 'sweep' | 'spin' | 'charge' | 'wave' | 'censer'];
    Object.assign(e, { attack: f.attack, phase: 'tele', duration: tele, time: Math.round(tele * (f.progress ?? 0.6)) });
  }
  const guarded = s.enemies.some((e) => e.guard > 0);
  for (const e of s.enemies) if (e.kind === 'prelate') e.share = guarded ? t.boss.guardShare : 1;
  (sc.balls ?? []).forEach((b, i) => Object.assign(s.balls[i]!, {
    state: 'planted', x: b.x, y: b.y, red: b.lead === 'red' || !b.lead, doused: b.lead === 'doused',
    fromX: b.lead === 'cold' || b.lead === 'doused' ? s.alma.x : -900,
    fromY: b.lead === 'cold' || b.lead === 'doused' ? s.alma.y : 0, order: i, host: -1, hit: [],
  }));
  if (sc.clouds) {
    const cloud = t.thurifer.cloud;
    s.clouds = sc.clouds.map(([x, y, time]) => ({ x, y, time, delay: cloud.delay, life: cloud.life }));
  }
  if (sc.embers) {
    s.embers = sc.embers.map(([x, y, a, returned]) => ({
      id: s.nextId++, x, y, vx: Math.cos(a) * t.thurifer.speed, vy: Math.sin(a) * t.thurifer.speed, time: 0,
      returned: !!returned,
    }));
  }
  if (sc.graves) s.graves = sc.graves.map(([x, y]) => ({ x, y }));
  if (sc.zones) s.zones = sc.zones.map(([x, y]) => ({ x, y, r: t.boss.censer.radius, time: 0, delay: t.boss.tele.censer, hold: 0 }));
  if (sc.rings) s.rings = sc.rings.map(([x, y, r]) => ({ x, y, r }));
  if (sc.clock !== undefined) s.clock = sc.clock;
  if (sc.hp !== undefined) s.alma.hp = sc.hp;
  if (sc.shovelWait !== undefined) s.cards['shovel'] = { wait: sc.shovelWait, uses: 0, charge: 0 };
}, scene);

/** Coordonnées de la vue (1280×720) d'un point du sol, puis de la fenêtre pour la taille donnée. */
export const onView = (x: number, y: number): [number, number] => [x, 180 + y * 0.75];
export const onScreen = (width: number, height: number, x: number, y: number): [number, number] => {
  const k = Math.min(width / 1280, height / 720);
  const [vx, vy] = onView(x, y);
  return [(width - 1280 * k) / 2 + vx * k, (height - 720 * k) / 2 + vy * k];
};
