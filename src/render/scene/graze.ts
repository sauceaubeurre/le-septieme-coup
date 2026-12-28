// Le frôlement : là d'où la ruée est partie, un double d'ivoire prend le coup à sa place ; autour d'Alma, deux
// crochets qui s'écartent. Bref, mince et translucide : il ne masque rien.
import type { Frame } from '../contracts.ts';
import type { Painter } from '../painter.ts';
import { TONE } from '../palette.ts';
import { almaStance } from '../world/pose.ts';
import type { World } from '../world/world.ts';
import { star } from './marks.ts';

export const drawGraze = (p: Painter, f: Frame, world: World): void => {
  const s = almaStance(f, world.time);
  for (const b of world.bursts) {
    if (b.kind !== 'graze') continue;
    const k = b.age / b.life;
    const fade = 1 - k * k;
    p.sprite('coat', b.x, b.y, { tint: TONE.ivory, alpha: 0.55 * fade });
    p.sprite('head', b.x, b.y - 40, { tint: TONE.ivory, alpha: 0.55 * fade });
    const r = 25 + 22 * (1 - (1 - k) * (1 - k));
    for (const mid of [0, Math.PI]) {
      p.arc(s.x, s.y - 24, r - 2, r + 6, TONE.black, 0.75 * fade, { mid, half: 0.78 });
      p.arc(s.x, s.y - 24, r, r + 4, TONE.ivory, fade, { mid, half: 0.78 });
    }
    // Un éclat au-dessus du chapeau, et trois traits dans le dos, du côté d'où elle vient.
    const gy = s.y - 78 - 8 * k;
    star(p, s.x, gy, 4, 13 * fade, 3.4, Math.PI / 4 + k * 2, TONE.black, fade);
    star(p, s.x, gy, 4, 10 * fade, 2.2, Math.PI / 4 + k * 2, TONE.ivory, fade);
    const back = Math.atan2(b.y - s.ground, b.x - s.x);
    for (let i = -1; i <= 1; i++) {
      const ox = Math.cos(back + Math.PI / 2) * i * 11;
      const oy = Math.sin(back + Math.PI / 2) * i * 11 - 24;
      const near = 20 + 10 * k;
      p.capsule(s.x + ox + Math.cos(back) * near, s.y + oy + Math.sin(back) * near,
        s.x + ox + Math.cos(back) * (near + 20 * fade), s.y + oy + Math.sin(back) * (near + 20 * fade), 1.6, TONE.ivory, fade);
    }
  }
};
