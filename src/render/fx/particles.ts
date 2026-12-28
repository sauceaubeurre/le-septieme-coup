// Éclats décoratifs : étincelles, échardes, poussière, verre, vapeur. Aucun ne décide d'une collision.
import type { RGB } from '../palette.ts';

/** 'steam' : la vapeur du train, dessinée sous l'interface (elle passe sous la barre du Prélat). */
export type Kind = 'spark' | 'splinter' | 'dust' | 'shard' | 'smoke' | 'steam';

/** x, y : au sol, en px de vue ; z : hauteur au-dessus du sol. */
export interface Particle {
  kind: Kind; x: number; y: number; z: number; vx: number; vy: number; vz: number;
  age: number; life: number; size: number; rot: number; spin: number; color: RGB;
}

export interface Spray {
  kind: Kind; x: number; y: number; z?: number; count: number; speed: number; life: number; size: number; color: RGB;
  /** Direction moyenne et ouverture, en radians ; sans elles, tout autour. */
  angle?: number; spread?: number; lift?: number;
}

const CAP = 420;
const WEIGHT: Record<Kind, number> = { spark: 420, splinter: 620, shard: 720, dust: 0, smoke: -26, steam: -26 };
const DRAG: Record<Kind, number> = { spark: 3.4, splinter: 2.2, shard: 1.8, dust: 5, smoke: 1.2, steam: 1.2 };

export const createParticles = (random: () => number) => {
  const list: Particle[] = [];
  return {
    list,
    spray(s: Spray): void {
      for (let i = 0; i < s.count; i++) {
        const a = (s.angle ?? 0) + (random() - 0.5) * (s.spread ?? Math.PI * 2);
        const v = s.speed * (0.45 + random() * 0.75);
        if (list.length >= CAP) list.shift();
        list.push({
          kind: s.kind, x: s.x, y: s.y, z: s.z ?? 0,
          vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.75, vz: (s.lift ?? 0) * (0.4 + random()),
          age: 0, life: s.life * (0.6 + random() * 0.7), size: s.size * (0.7 + random() * 0.6),
          rot: random() * Math.PI * 2, spin: (random() - 0.5) * 18, color: s.color,
        });
      }
    },
    step(dt: number): void {
      for (const p of list) {
        p.age += dt;
        const keep = Math.max(0, 1 - DRAG[p.kind] * dt);
        p.vx *= keep;
        p.vy *= keep;
        p.vz = p.vz * keep - WEIGHT[p.kind] * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.rot += p.spin * dt;
        if (p.z >= 0) continue;
        p.z = 0;
        p.vz *= -0.35;
        p.vx *= 0.7;
        p.vy *= 0.7;
        p.spin *= 0.6;
      }
      let kept = 0;
      for (const p of list) if (p.age < p.life) list[kept++] = p;
      list.length = kept;
    },
    reset(): void { list.length = 0; },
  };
};
export type Particles = ReturnType<typeof createParticles>;
