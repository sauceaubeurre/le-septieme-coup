// Image provisoire en formes simples (lot 3), en attendant le pochoir.
import type { CreateRenderer } from './contracts.ts';
import { GROUND, INK } from './palette.ts';
import { fit, toView, VIEW } from './projection.ts';

export const createRenderer: CreateRenderer = (canvas) => {
  const ctx = canvas.getContext('2d')!;
  let box = fit(VIEW.width, VIEW.height);
  let ratio = 1;
  const disc = (x: number, y: number, r: number, color: string): void => {
    const [vx, vy] = toView(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(vx, vy, r, r * VIEW.squash, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  const line = (ax: number, ay: number, bx: number, by: number, color: string, width = 2): void => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(...toView(ax, ay));
    ctx.lineTo(...toView(bx, by));
    ctx.stroke();
  };
  return {
    resize: (width, height, r) => {
      ratio = r;
      canvas.width = Math.round(width * r);
      canvas.height = Math.round(height * r);
      box = fit(width, height);
    },
    reset: () => {},
    render: ({ state, preview }) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = INK.black;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(box.scale * ratio, 0, 0, box.scale * ratio, box.x * ratio, box.y * ratio);
      ctx.fillStyle = GROUND.croixBasse;
      ctx.fillRect(0, VIEW.sky, VIEW.width, VIEW.height - VIEW.sky);
      for (const z of state.zones) disc(z.x, z.y, z.r, 'rgba(88,214,192,0.45)');
      for (const g of state.rings) disc(g.x, g.y, g.r, 'rgba(88,214,192,0.2)');
      for (const e of state.enemies) {
        disc(e.x, e.y, e.radius, e.phase === 'tele' ? INK.danger : INK.black);
        line(e.x, e.y, e.x + Math.cos(e.facing) * e.radius * 1.6, e.y + Math.sin(e.facing) * e.radius * 1.6, INK.ivory);
      }
      for (const t of preview?.threads ?? []) line(t.x, t.y, preview!.targetX, preview!.targetY, INK.ivory, t.cold ? 1 : 3);
      for (const b of state.balls) if (b.state !== 'chamber') disc(b.x, b.y, 5, b.red ? INK.vermilion : INK.ivory);
      disc(state.alma.x, state.alma.y, 10, INK.ivory);
      ctx.fillStyle = INK.ivory;
      for (let i = 0; i < state.alma.hp; i++) ctx.fillRect(30 + i * 22, VIEW.height - 34, 14, 22);
    },
  };
};
