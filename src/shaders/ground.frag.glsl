#version 300 es
// Ciel et quai au pochoir. Coordonnées de vue : 1280 × 720, le ciel au-dessus de y = 180.
precision highp float;
uniform vec3 uView;      // xy : origine de la vue en px écran ; z : px écran par px de vue
uniform vec2 uCanvas;    // taille du canvas en px écran
uniform vec2 uCamera;    // penchant et secousse, en px de vue
uniform float uRise;     // 0..1 : le soleil se lève pendant le combat
uniform float uFlash;    // 0..1 : le fond vire au soleil (sixième cran)
uniform float uNegative; // 0..1 : coup reçu, le décor s'éteint
uniform float uDim;      // 0..1 : la défaite
uniform float uHurry;    // 0..1 : le train a sifflé
uniform vec3 uGround;    // encre du sol
uniform vec3 uSun;       // encre du soleil
uniform vec3 uBlack;     // encre noire
uniform vec3 uIvory;     // encre ivoire
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// Trame sérigraphiée : des points en quinconce dont le rayon suit `amount` (0 à 1).
float halftone(vec2 v, float amount) {
  vec2 cell = vec2(fract(v.x / 7.0 + floor(v.y / 6.0) * 0.5), fract(v.y / 6.0)) - 0.5;
  return clamp(0.5 - (length(cell * vec2(7.0, 6.0)) - amount * 3.4) * uView.z, 0.0, 1.0);
}
// Couverture d'une distance signée exprimée en px de vue : bords nets à toute échelle.
float cover(float d) { return clamp(0.5 - d * uView.z, 0.0, 1.0); }

float mesa(float x, float center, float top, float base, float height) {
  return height * clamp((base - abs(x - center)) / (base - top), 0.0, 1.0);
}

vec3 sky(vec2 v) {
  float y = v.y + (noise(v * vec2(0.035, 0.2)) - 0.5) * 9.0;
  vec3 ink = mix(uBlack, uGround, y < 58.0 ? 0.2 : y < 112.0 ? 0.42 : 0.66);
  // Les bandes se fondent par la trame, comme un passage de pochoir.
  if (y > 36.0 && y < 58.0) ink = mix(ink, mix(uBlack, uGround, 0.42), halftone(v, (y - 36.0) / 22.0));
  if (y > 88.0 && y < 112.0) ink = mix(ink, mix(uBlack, uGround, 0.66), halftone(v, (y - 88.0) / 24.0));
  vec2 c = vec2(930.0, 205.0 - 90.0 * uRise);
  float r = length(v - c);
  // Les rayons du soleil levant, à peine posés sur le ciel.
  float ray = step(0.5, fract(atan(v.y - c.y, v.x - c.x) * 4.4563 + 0.25));
  ink = mix(ink, uSun, ray * 0.07 * clamp((r - 132.0) / 30.0, 0.0, 1.0) * clamp(1.0 - r / 560.0, 0.0, 1.0));
  float below = v.y - (c.y - 70.0);
  float stripes = below > 0.0 ? step(clamp(below / 20.0, 1.5, 8.0), mod(below, 19.0)) : 1.0;
  ink = mix(ink, mix(uSun, uGround, 0.2 - 0.2 * uHurry), cover(r - 108.0) * stripes);
  ink = mix(ink, mix(uSun, uBlack, 0.35), cover(abs(r - 124.0) - 1.6) * stripes * 0.55);
  float h = max(max(mesa(v.x, 450.0, 80.0, 170.0, 58.0), mesa(v.x, 610.0, 24.0, 120.0, 30.0)),
                max(mesa(v.x, 760.0, 26.0, 120.0, 46.0), mesa(v.x, 1170.0, 70.0, 170.0, 74.0)));
  h += (noise(vec2(v.x * 0.11, 3.0)) - 0.5) * 5.0;
  ink = mix(ink, mix(uBlack, uGround, 0.12), cover(180.0 - h - v.y));
  // Poteaux du télégraphe et leurs fils.
  float px = mod(v.x + 110.0, 250.0) - 125.0;
  float pole = max(abs(px) - 2.0, 112.0 - v.y);
  float bar = min(max(abs(px) - 15.0, abs(v.y - 118.0) - 1.5), max(abs(px) - 11.0, abs(v.y - 129.0) - 1.2));
  float wire = abs(v.y - 120.0 - 9.0 * (1.0 - pow(px / 125.0, 2.0))) - 0.7;
  ink = mix(ink, uBlack, max(cover(min(pole, bar)), cover(wire) * 0.6));
  return ink;
}

vec3 planks(vec2 v) {
  float y = v.y - 180.0;
  float row = floor(y / 46.0);
  float seam = mod(y, 46.0);
  vec3 ink = uGround * (1.0 + (hash(vec2(row, 3.0)) - 0.5) * 0.07);
  float grain = noise(vec2(v.x * 0.016 + row * 13.0, y * 0.34)) - 0.5;
  ink *= 1.0 + grain * 0.08;
  float offset = hash(vec2(row, 7.0)) * 430.0;
  float joint = mod(v.x + offset, 430.0);
  ink = mix(ink, uBlack, cover(abs(seam - 1.0) - 0.9) * 0.3);
  ink = mix(ink, uIvory, cover(abs(seam - 3.0) - 0.6) * 0.06);
  ink = mix(ink, uBlack, cover(abs(joint - 2.0) - 0.9) * 0.28);
  vec2 nail = vec2(mod(v.x + offset - 13.0, 430.0), seam - 23.0);
  float head = min(length(nail - vec2(0.0, -10.0)), length(nail - vec2(0.0, 10.0))) - 2.2;
  ink = mix(ink, uBlack, cover(head) * 0.42);
  return mix(ink, uBlack, step(0.9, noise(v * 0.62)) * step(0.62, noise(v * 0.09)) * 0.16);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uCanvas.y - gl_FragCoord.y);
  vec2 v = (px - uView.xy) / uView.z;
  if (v.x < 0.0 || v.x > 1280.0 || v.y < 0.0 || v.y > 720.0) {
    outColor = vec4(uBlack * 0.6, 1.0);
    return;
  }
  v -= uCamera;
  vec3 ink = v.y < 180.0 ? sky(v) : planks(v);
  // Le bord du quai et les traverses qui font office de murs.
  ink = mix(ink, uBlack, cover(abs(v.y - 181.0) - 3.0));
  ink = mix(ink, uIvory, cover(length(vec2(mod(v.x, 46.0) - 23.0, v.y - 181.0)) - 1.1) * 0.35);
  float wall = max(min(v.x, 1280.0 - v.x) - 7.0, 180.0 - v.y);
  ink = mix(ink, uBlack, cover(min(wall, max(714.0 - v.y, 0.0) * 99.0)) * 0.55);
  ink = mix(ink, uSun, uFlash * (v.y < 180.0 ? 0.85 : 0.72));
  ink = mix(ink, uBlack * 1.6, uNegative * 0.9);
  outColor = vec4(ink * (1.0 - 0.55 * uDim), 1.0);
}
