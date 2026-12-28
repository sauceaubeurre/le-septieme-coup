// Clavier (positions physiques : ZQSD sur AZERTY, WASD sur QWERTY) et souris.
import { fit, toView } from '../../render/projection.ts';

export interface RawInput {
  moveX: number; moveY: number; aim: number | null; fire: boolean; dash: boolean; recall: boolean; preview: boolean;
  shovel: boolean;
}

export const createKeyboard = (canvas: HTMLCanvasElement) => {
  const keys = new Set<string>();
  const mouse = { x: 0, y: 0, left: false, right: false, moved: false };
  let dash = false;
  let recall = false;
  let shovel = false;

  window.addEventListener('keydown', (e) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'F1'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === 'Space') dash = true;
    if (e.code === 'KeyR') recall = true;
    if (e.code === 'KeyE') shovel = true;
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => { keys.clear(); mouse.left = false; mouse.right = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointermove', (e) => { mouse.x = e.offsetX; mouse.y = e.offsetY; mouse.moved = true; });
  canvas.addEventListener('mousedown', (e) => {
    mouse.x = e.offsetX;
    mouse.y = e.offsetY;
    mouse.moved = true;
    if (e.button === 0) mouse.left = true;
    if (e.button === 2) mouse.right = true;
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.left = false;
    if (e.button === 2 && mouse.right) { mouse.right = false; recall = true; }
  });

  const axis = (minus: string[], plus: string[]): number =>
    (plus.some((k) => keys.has(k)) ? 1 : 0) - (minus.some((k) => keys.has(k)) ? 1 : 0);

  return {
    /** Le clic ou l'Espace qui lance un combat ne doit ni tirer ni ruer. */
    flush(): void { dash = false; recall = false; shovel = false; mouse.left = false; mouse.right = false; },
    /** Lit et consomme les fronts. `alma` : position au sol, pour viser depuis son corps. */
    read(alma: { x: number; y: number }): RawInput {
      const box = fit(canvas.clientWidth, canvas.clientHeight);
      const [ax, ay] = toView(alma.x, alma.y);
      // La visée se calcule dans le plan du sol : on défait l'écrasement vertical.
      const dx = (mouse.x - box.x) / box.scale - ax;
      const dy = ((mouse.y - box.y) / box.scale - ay) / 0.75;
      const out: RawInput = {
        moveX: axis(['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight']),
        moveY: axis(['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown']),
        aim: mouse.moved ? Math.atan2(dy, dx) : null,
        fire: mouse.left, dash, recall, preview: mouse.right, shovel,
      };
      dash = false;
      recall = false;
      shovel = false;
      return out;
    },
    active(): boolean { return keys.size > 0 || mouse.left || mouse.right; },
  };
};
