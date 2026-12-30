import { describe, expect, it } from 'vitest';
import { count, emptyGame, plant, run, statue } from './helpers.ts';

const setup = () => {
  const s = emptyGame();
  s.alma.x = 200;
  const boss = statue(s, 'prelate', 640, 360);
  // Assez bas pour que les retours passent sous son corps, assez près pour l'éclat.
  const bystander = statue(s, 'penitent', 640, 495);
  for (let i = 0; i < 6; i++) plant(s, i, 1000, 360, { x: 60, y: 360 });
  return { s, boss, bystander };
};

describe('le Septième Coup', () => {
  it('gèle 6 pas, puis frappe de la somme des six retours', () => {
    const { s } = setup();
    let state = s;
    const freezes: number[] = [];
    let seventh = 0;
    for (let i = 0; i < 90; i++) {
      const r = run(state, 1, () => ({ recall: i === 0 }));
      state = r.state;
      freezes.push(state.freeze);
      for (const ev of r.events) if (ev.type === 'seventh') seventh = ev.damage;
    }
    expect(seventh).toBe(180);
    expect(freezes.filter((f) => f > 0)).toHaveLength(6);
    expect(state.enemies.find((e) => e.kind === 'prelate')!.open).toBeGreaterThan(0);
  });
  it('frappe la moitié autour, à 120 px', () => {
    const { s, bystander } = setup();
    const r = run(s, 90, (i) => ({ recall: i === 0 }));
    const splash = r.events.find((e) => e.type === 'splash');
    expect(splash).toMatchObject({ enemy: bystander.id, damage: 90 });
    expect(count(r.events, 'kill')).toBe(1);
  });
  it('deux cibles à six crans : un seul gel, puis deux Septièmes Coups à 100 ms d’écart', () => {
    const s = emptyGame();
    s.alma.x = 200;
    statue(s, 'penitent', 700, 360);
    statue(s, 'penitent', 700, 384);
    s.enemies.forEach((e) => { e.hp = 1e6; });
    for (let i = 0; i < 6; i++) plant(s, i, 1000, 360, { x: 60, y: 360 });
    let state = s;
    const at: number[] = [];
    let frozen = 0;
    for (let i = 0; i < 120; i++) {
      const r = run(state, 1, () => ({ recall: i === 0 }));
      state = r.state;
      if (state.freeze > 0) frozen++;
      else if (r.events.some((e) => e.type === 'seventh')) at.push(i);
    }
    expect(at).toHaveLength(2);
    expect(at[1]! - at[0]!).toBe(6);
    expect(frozen).toBe(6);
  });
  it('les crans et les dégâts comptés repartent de zéro à la fin de la salve', () => {
    const s = emptyGame();
    s.alma.x = 200;
    statue(s, 'prelate', 640, 360);
    for (let i = 0; i < 4; i++) plant(s, i, 1000, 360, { x: 60, y: 360 });
    const r = run(s, 90, (i) => ({ recall: i === 0 }));
    expect(r.events.find((e) => e.type === 'salvoEnd')).toMatchObject({ balls: 4, best: 4 });
    expect(r.state.enemies[0]).toMatchObject({ notches: 0, notchDamage: 0 });
    expect(count(r.events, 'seventh')).toBe(0);
  });
});
