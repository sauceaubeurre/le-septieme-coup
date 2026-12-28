// Le pochoir : WebGL2 si possible, Canvas 2D sinon. Lit l'état et le journal, ne décide de rien.
import { buildAtlas } from './atlas/atlas.ts';
import { createPainter2d } from './canvas/painter-2d.ts';
import type { CreateRenderer } from './contracts.ts';
import { createGlPainter } from './gl/painter-gl.ts';
import { fit, VIEW } from './projection.ts';
import { drawScene } from './scene/draw.ts';
import type { HudSpot } from './scene/hud.ts';
import { update } from './world/update.ts';
import { createWorld } from './world/world.ts';

export const createRenderer: CreateRenderer = (canvas, options) => {
  const atlas = buildAtlas();
  const open = () => canvas.getContext('webgl2', { alpha: false, antialias: false });
  const gl = open();
  let painter = gl ? createGlPainter(gl, atlas) : createPainter2d(canvas.getContext('2d')!, atlas);
  const world = createWorld(options);
  let box = fit(VIEW.width, VIEW.height);
  let ratio = 1;
  let thick = 1;
  let hud: HudSpot = { x: 26, y: 686, k: 1, alpha: 1 };

  // Un contexte perdu (pilote relancé) se reconstruit à l'identique.
  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => {
    const restored = open();
    if (!restored) return;
    painter = createGlPainter(restored, atlas);
    painter.resize(canvas.width, canvas.height);
  });

  return {
    resize(width, height, pixelRatio) {
      ratio = Math.min(pixelRatio, 2560 / Math.max(1, width));
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      box = fit(width, height);
      thick = Math.min(1.7, Math.max(1, 0.62 / box.scale));
      // En hauteur libre (téléphone), l'interface descend sous le quai et grandit.
      const free = (height - box.y - VIEW.height * box.scale) / box.scale;
      const k = free > 120 ? Math.min(2.8, free / 110) : 1;
      hud = free > 120 ? { x: 40, y: VIEW.height + 40 * k, k, alpha: 1 } : { x: 26, y: 686, k: 1, alpha: 1 };
      painter.resize(canvas.width, canvas.height);
    },
    reset() { world.reset(); },
    render(frame) {
      update(world, frame);
      const [camX, camY] = world.calm() ? [0, 0] : world.camera.offset(options.shake);
      drawScene(painter, frame, world,
        { scale: box.scale * ratio, ox: box.x * ratio, oy: box.y * ratio, width: canvas.width, height: canvas.height, camX, camY },
        hud, thick);
    },
  };
};
