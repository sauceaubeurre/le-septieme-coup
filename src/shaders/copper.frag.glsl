#version 300 es
// Le ruban de cuivre d'une balle qui rentre : blanc à la tête, rouge de cuivre à la queue.
precision highp float;
uniform float uTime;   // secondes, pour le bouillonnement du métal
uniform vec3 uIvory;   // tête chauffée à blanc
uniform vec3 uSun;     // milieu
uniform vec3 uCopper;  // queue
uniform vec3 uLead;    // plomb froid
in vec2 vUv;           // x : 0 à la tête, 1 à la queue ; y : -1..1 en travers
in vec4 vColor;        // seule l'opacité compte
in vec4 vShape;        // y : chaleur (0 froid, 1 rouge, 2 blanc)
out vec4 outColor;

void main() {
  float along = clamp(vUv.x, 0.0, 1.0);
  float across = abs(vUv.y);
  float heat = vShape.y;
  vec3 ink = mix(uIvory, uSun, smoothstep(0.02, heat > 1.5 ? 0.7 : 0.3, along));
  ink = mix(ink, uCopper, smoothstep(heat > 1.5 ? 0.6 : 0.3, 0.85, along));
  if (heat < 0.5) ink = mix(uIvory, uLead, smoothstep(0.0, 0.25, along));
  float core = (1.0 - smoothstep(0.1, 0.42, across)) * (1.0 - along) * step(0.5, heat);
  ink = mix(ink, uIvory, core);
  float ripple = 0.86 + 0.14 * sin(along * 44.0 - uTime * 38.0 + vUv.y * 2.0);
  float edge = 1.0 - smoothstep(0.62, 1.0, across);
  float alpha = edge * (1.0 - along * along) * ripple * (heat < 0.5 ? 0.6 : 1.0) * vColor.a;
  outColor = vec4(ink * alpha, alpha);
}
