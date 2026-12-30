// La visée et la silhouette : ce qu'on vise à l'écran est ce qui est touché, à l'aller comme au retour.
import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING, previewRecall } from '../../src/core/index.ts';
import type { EnemyKind, GameState } from '../../src/core/index.ts';
import { aimAngle, stickAngle, toView, VIEW } from '../../src/render/projection.ts';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

const ALMA = { x: 200, y: 360 };

/** Clic `up` px d'écran au-dessus des pieds d'une cible à `dx`, puis Alma s'écarte et rappelle. */
const click = (kind: EnemyKind, up: number, dx = 280, set: (s: GameState) => void = () => {}) => {
  const s = emptyGame();
  Object.assign(s.alma, ALMA);
  const e = statue(s, kind, ALMA.x + dx, ALMA.y, 0);
  set(s);
  const [vx, vy] = toView(e.x, e.y);
  const aim = aimAngle(s.alma, vx, vy - up);
  const out = run(s, 60, (i) => ({ aim, fire: i === 0 }));
  const back = run(out.state, 80, (i) => ({ recall: i === 0 }));
  return { out: count(out.events, 'graze'), back: count(back.events, 'hit'), events: out.events };
};

describe('la zone visée suit la silhouette', () => {
  it('un clic de 0 à 48 px au-dessus des pieds du pénitent touche à l’aller et au retour', () => {
    for (const up of [0, 12, 24, 32, 48]) expect({ up, ...click('penitent', up), events: 0 }).toMatchObject({ out: 1, back: 1 });
  });
  it('chaque sorte se touche jusqu’au haut de son dessin', () => {
    const tops: [EnemyKind, number][] = [['penitent', 60], ['shield', 64], ['duelist', 64], ['ringer', 60], ['thurifer', 64]];
    for (const [kind, top] of tops) {
      expect({ kind, out: click(kind, top).out }).toEqual({ kind, out: 1 });
      expect({ kind, out: click(kind, top + 40).out }).toEqual({ kind, out: 0 });
    }
  });
  it('le buste et le heaume du Prélat, armure ouverte ou fermée', () => {
    for (const up of [0, 48, 66, 100, 130]) {
      const open = click('prelate', up, 280, (s) => { s.enemies[0]!.open = 1e9; });
      expect({ up, out: open.out, back: open.back }).toEqual({ up, out: 1, back: 1 });
      // Fermée et de face : le bouclier arrête la balle à la même hauteur.
      const shut = click('prelate', up, 280, (s) => { s.enemies[0]!.facing = Math.PI; });
      expect(shut.events.find((x) => x.type === 'plant')).toMatchObject({ where: 'shield' });
    }
  });
  it('dans les huit directions, un clic sur le corps touche', () => {
    for (let k = 0; k < 8; k++) {
      const s = emptyGame();
      Object.assign(s.alma, { x: 640, y: 360 });
      const angle = (k * Math.PI) / 4;
      const e = statue(s, 'penitent', 640 + Math.cos(angle) * 220, 360 + Math.sin(angle) * 220);
      const [vx, vy] = toView(e.x, e.y);
      const aim = aimAngle(s.alma, vx, vy - 40);
      expect({ k, n: count(run(s, 40, (i) => ({ aim, fire: i === 0 })).events, 'graze') }).toEqual({ k, n: 1 });
    }
  });
  it('une cible en marche se touche là où elle sera', () => {
    const s = emptyGame();
    Object.assign(s.alma, ALMA);
    statue(s, 'penitent', 480, 300);
    const aim = Math.atan2(320 - 360, 280);
    let state = s;
    let hits = 0;
    for (let i = 0; i < 30; i++) {
      const r = run(state, 1, () => ({ aim, fire: i === 0 }));
      state = r.state;
      hits += count(r.events, 'graze');
      state.enemies[0]!.y += 2;
    }
    expect(hits).toBe(1);
  });
  it('deux ennemis serrés sont traversés dans l’ordre', () => {
    const s = emptyGame();
    Object.assign(s.alma, ALMA);
    const near = statue(s, 'penitent', 480, 360);
    const far = statue(s, 'penitent', 520, 400);
    const touched = run(s, 40, (i) => ({ fire: i === 0 })).events.flatMap((e) => (e.type === 'graze' ? [e.enemy] : []));
    expect(touched).toEqual([near.id, far.id]);
  });
  it('à côté d’un bouclier, la balle passe ; et un tir dans le vide reste dans le vide', () => {
    const shoot = (y: number) => {
      const s = emptyGame();
      Object.assign(s.alma, ALMA);
      statue(s, 'shield', 480, 360, Math.PI);
      s.alma.y = y;
      return run(s, 40, (i) => ({ fire: i === 0 })).events.filter((e) => e.type === 'plant' || e.type === 'graze');
    };
    for (const y of [360 + 18 + 4 + 2, 360 - 70 - 18 - 4 - 2, 120]) expect(shoot(y)).toMatchObject([{ where: 'ground' }]);
    for (const y of [360 + 20, 360 - 80]) expect(shoot(y)).toMatchObject([{ where: 'shield' }]);
  });
  it('plantée de face en haut du bouclier, rappelée depuis le dos : elle traverse', () => {
    const s = emptyGame();
    Object.assign(s.alma, ALMA);
    const e = statue(s, 'shield', 480, 360, Math.PI);
    const [vx, vy] = toView(480, 360);
    const out = run(s, 40, (i) => ({ aim: aimAngle(s.alma, vx, vy - 44), fire: i === 0 }));
    expect(out.state.balls[0]).toMatchObject({ host: e.id });
    expect(out.state.balls[0]!.hostRise).toBeGreaterThan(20);
    out.state.alma.x = 800;
    const back = run(out.state, 60, (i) => ({ recall: i === 0 }));
    expect(back.events.find((x) => x.type === 'hit')).toMatchObject({ side: 'flank', notches: 1 });
  });
  it('le stick pointe où l’on pousse, sol écrasé compris', () => {
    const angle = stickAngle(1, 1);
    expect(Math.tan(angle) * VIEW.squash).toBeCloseTo(1);
  });
});

describe('à scène fixe, l’aperçu dit ce que le rappel fera', () => {
  it('400 scènes tirées au sort : les mêmes balles touchent les mêmes ennemis', () => {
    let seed = 7;
    const rand = (): number => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const kinds: EnemyKind[] = ['penitent', 'shield', 'duelist', 'prelate'];
    for (let n = 0; n < 400; n++) {
      const s = emptyGame();
      const at = () => ({ x: 100 + rand() * 1080, y: 80 + rand() * 560 });
      Object.assign(s.alma, at());
      for (let i = 0; i < 6; i++) statue(s, kinds[Math.floor(rand() * 4)]!, at().x, at().y, rand() * 6.3).hp = 1e9;
      for (let i = 0; i < 6; i++) { const p = at(); plant(s, i, p.x, p.y, { x: 0, y: 0 }); }
      const said = previewRecall(s, DEFAULT_TUNING).threads
        .flatMap((th) => th.hits.map((h) => `${th.ball}:${h.enemy}`)).sort();
      const done = run(s, 120, (i) => ({ recall: i === 0 })).events
        .flatMap((e) => (e.type === 'hit' ? [`${e.ball}:${e.enemy}`] : [])).sort();
      expect({ n, done }).toEqual({ n, done: said });
    }
  });
});
