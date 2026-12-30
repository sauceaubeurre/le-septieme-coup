import { describe, expect, it } from 'vitest';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

/** Six balles derrière le Prélat (il regarde vers l'ouest), Alma à l'ouest. */
const salvo = (almaX: number, red: boolean) => {
  const s = emptyGame();
  s.alma.x = almaX;
  const boss = statue(s, 'prelate', 640, 360);
  for (let i = 0; i < 6; i++) plant(s, i, 1000, 360, { x: red ? 60 : almaX, y: 360 }, red);
  const r = run(s, 120, (i) => ({ recall: i === 0 }));
  return { ...r, taken: boss.maxHp - r.state.enemies.find((e) => e.kind === 'prelate')!.hp };
};

describe('les totaux du GDD § 4', () => {
  it('sur place, plomb froid : 78, sans cran ni Septième Coup', () => {
    const r = salvo(200, false);
    expect(r.taken).toBe(78);
    expect(count(r.events, 'seventh')).toBe(0);
  });
  it('de loin, plomb rouge : 312', () => {
    const r = salvo(200, true);
    expect(r.taken).toBe(312);
    expect(count(r.events, 'seventh')).toBe(1);
  });
  it('au contact, plomb blanc : 612', () => {
    const r = salvo(540, true);
    expect(r.taken).toBe(612);
  });
});

describe('le bouclier', () => {
  const one = (facing: number) => {
    const s = emptyGame();
    s.alma.x = 200;
    const e = statue(s, 'prelate', 640, 360, facing);
    plant(s, 0, 1000, 360, { x: 60, y: 360 });
    const r = run(s, 60, (i) => ({ recall: i === 0 }));
    return { hit: r.events.find((x) => x.type === 'hit'), taken: e.maxHp - r.state.enemies[0]!.hp };
  };
  it('de face : quart des dégâts, aucun cran', () => {
    const r = one(0); // il regarde l'est, d'où vient la balle
    expect(r.taken).toBe(4);
    expect(r.hit).toMatchObject({ side: 'front', notches: 0 });
  });
  it('de flanc : dégâts pleins et un cran', () => {
    const r = one(Math.PI / 2);
    expect(r.taken).toBe(17);
    expect(r.hit).toMatchObject({ side: 'flank', notches: 1 });
  });
  it('une balle plantée dans le bouclier ne blesse pas si Alma reste devant', () => {
    const s = emptyGame();
    const e = statue(s, 'prelate', 640, 360);
    const r = run(s, 90, (i) => ({ fire: i === 0, recall: i === 40 }));
    expect(count(r.events, 'plant')).toBe(1);
    expect(count(r.events, 'hit')).toBe(0);
    expect(r.state.enemies[0]!.hp).toBe(e.maxHp - 0);
  });
});
