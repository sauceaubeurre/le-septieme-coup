#version 300 es
// Aplats, pièces de l'atlas, anneaux, segments à bouts ronds et trame de points.
precision highp float;
uniform sampler2D uAtlas;  // pièces dessinées au démarrage, prémultipliées
uniform vec3 uView;        // xy : origine de la vue ; z : px écran par px de vue (pas de la trame)
in vec2 vUv;
in vec4 vColor;
in vec4 vShape;            // x : mode, puis les paramètres
out vec4 outColor;

float cover(float d) { return clamp(0.5 - d / max(fwidth(d), 1e-4), 0.0, 1.0); }

// Anneau ou secteur : y = rayon extérieur, z = rayon intérieur, w = demi-angle.
float ring() {
  float r = length(vUv);
  float d = max(r - vShape.y, vShape.z - r);
  if (vShape.w < 3.1415) d = max(d, (abs(atan(vUv.y, vUv.x)) - vShape.w) * r);
  return d;
}

void main() {
  int mode = int(vShape.x + 0.5);
  if (mode == 0) {
    outColor = vColor;
  } else if (mode == 1) {
    outColor = texture(uAtlas, vUv) * vColor;
  } else if (mode == 2) {
    outColor = vColor * texture(uAtlas, vUv).a;  // silhouette en une seule encre
  } else if (mode == 3) {
    outColor = vColor * cover(ring());
  } else if (mode == 4) {
    // Segment : y = longueur, z = rayon, w = épaisseur du contour (grande : forme pleine).
    float d = length(vUv - vec2(clamp(vUv.x, 0.0, vShape.y), 0.0)) - vShape.z;
    outColor = vColor * cover(max(d, -vShape.w - d));
  } else {
    // Trame de points en quinconce, à la taille de l'écran : les ombres sérigraphiées.
    float step = max(2.6, 3.4 * uView.z);
    vec2 p = gl_FragCoord.xy / step;
    p.x += 0.5 * mod(floor(p.y), 2.0);
    float dots = (length(fract(p) - 0.5) - 0.34) * step;
    outColor = vColor * cover(ring()) * clamp(0.5 - dots, 0.0, 1.0);
  }
}
