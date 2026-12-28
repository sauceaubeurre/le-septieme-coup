#version 300 es
// L'encrage au pochoir : bords rongés de 2 px et seconde encre décalée (1 px, 4 au Septième Coup).
precision highp float;
uniform sampler2D uInk;   // calque des silhouettes, prémultiplié, à la taille du canvas
uniform vec2 uTexel;      // 1 / taille du canvas
uniform vec3 uView;       // xy : origine de la vue ; z : px écran par px de vue
uniform float uShift;     // décalage de la seconde encre, en px de vue
uniform float uNegative;  // 0..1 : silhouettes en ivoire (coup reçu)
uniform vec3 uPlate;      // la seconde encre
uniform vec3 uIvory;
in vec2 vUv;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 24634.6345); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 canvas = 1.0 / uTexel;
  vec2 view = (vec2(vUv.x, 1.0 - vUv.y) * canvas - uView.xy) / uView.z;
  vec4 ink = texture(uInk, vUv);
  float solid = ink.a;
  vec2 bite = uTexel * uView.z * 1.05;
  float low = min(min(texture(uInk, vUv + vec2(bite.x, 0.0)).a, texture(uInk, vUv - vec2(bite.x, 0.0)).a),
                  min(texture(uInk, vUv + vec2(0.0, bite.y)).a, texture(uInk, vUv - vec2(0.0, bite.y)).a));
  float keep = mix(ink.a, low, smoothstep(0.66, 0.76, noise(view * 0.3)));
  ink *= keep / max(ink.a, 1e-3);
  ink.rgb = mix(ink.rgb, uIvory * ink.a, uNegative);
  vec2 slip = vec2(-1.0, 0.55) * uShift * uView.z * uTexel;
  float ghost = smoothstep(0.35, 0.65, texture(uInk, vUv + slip).a) * (1.0 - solid);
  float strength = clamp(uShift * 0.2, 0.0, 0.8);
  outColor = ink + vec4(uPlate, 1.0) * ghost * strength;
}
