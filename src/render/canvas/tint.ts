// Copies de l'atlas en une seule encre, fabriquées à la première demande (secours Canvas 2D).
import { css } from '../palette.ts';
import type { RGB } from '../palette.ts';

export const createTints = (atlas: HTMLCanvasElement) => {
  const cache = new Map<string, HTMLCanvasElement>();
  return (color: RGB): HTMLCanvasElement => {
    const key = css(color);
    let copy = cache.get(key);
    if (copy) return copy;
    copy = document.createElement('canvas');
    copy.width = atlas.width;
    copy.height = atlas.height;
    const g = copy.getContext('2d')!;
    g.drawImage(atlas, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = key;
    g.fillRect(0, 0, copy.width, copy.height);
    cache.set(key, copy);
    return copy;
  };
};
