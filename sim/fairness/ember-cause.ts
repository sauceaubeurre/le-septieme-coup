// Les braises : chacune garde son lanceur et son annonce, pour dire depuis quand on pouvait la voir venir.
import { dist } from '../../src/core/index.ts';
import type { GameEvent, GameState, Tuning } from '../../src/core/index.ts';
import type { Cause } from './cause.ts';

/** Le Prélat qui crache la corolle au pas qui suit cet état : le premier du coup couronné. */
const spitting = (s: GameState) => s.enemies.find((e) => e.kind === 'prelate' && e.phase === 'act' && e.attack === 'burst'
  && e.time === 0);

export const createEmberBook = (t: Tuning) => {
  const since = new Map<number, Cause>();
  const thrown = new Map<number, number>();
  const reach = t.thurifer.radius + t.alma.radius;
  let spat = 0;
  return {
    note(before: GameState, after: GameState, events: readonly GameEvent[], announced: (enemy: number) => number): void {
      const strikes = events.flatMap((e) => (e.type === 'strike' && e.attack === 'ember' ? [e] : []));
      for (const e of strikes) thrown.set(e.enemy, announced(e.enemy));
      const boss = spitting(before);
      if (boss) spat = announced(boss.id);
      for (const m of after.embers) {
        if (since.has(m.id) || before.embers.some((b) => b.id === m.id)) continue;
        // La braise a fait un pas depuis le bord de l'armure.
        if (boss && dist(boss.x, boss.y, m.x, m.y) <= boss.radius + t.boss.burstSpeed + 1) {
          since.set(m.id, { label: 'prelate burst', announced: spat });
        } else if (strikes.length) {
          const from = strikes.reduce((a, b) => (dist(a.x, a.y, m.x, m.y) <= dist(b.x, b.y, m.x, m.y) ? a : b));
          since.set(m.id, { label: 'thurifer ember', announced: thrown.get(from.enemy) ?? 0 });
        }
      }
    },
    /** Les braises qui viennent de s'éteindre sur Alma. */
    find(before: GameState, after: GameState, events: readonly GameEvent[]): Cause[] {
      const a = after.alma;
      const found: Cause[] = [];
      for (const m of before.embers) {
        if (m.returned || after.embers.some((x) => x.id === m.id)) continue;
        if (dist(m.x + m.vx, m.y + m.vy, a.x, a.y) > reach + 1) continue;
        found.push(since.get(m.id) ?? { label: 'thurifer ember', announced: 0 });
      }
      // Une braise lancée à bout portant touche au pas même où elle naît.
      const boss = spitting(before);
      if (boss && dist(boss.x, boss.y, a.x, a.y) <= boss.radius + reach + t.boss.burstSpeed + 2) {
        found.push({ label: 'prelate burst', announced: spat });
      }
      for (const e of events) {
        if (e.type !== 'strike' || e.attack !== 'ember') continue;
        if (dist(e.x, e.y, a.x, a.y) <= t.minions.thurifer.radius + reach + t.thurifer.speed + 2) {
          found.push({ label: 'thurifer ember', announced: thrown.get(e.enemy) ?? 0 });
        }
      }
      return found;
    },
  };
};
