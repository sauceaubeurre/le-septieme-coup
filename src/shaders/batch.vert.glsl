#version 300 es
// Sommets communs aux pièces de l'atlas, aux formes et aux rubans.
layout(location = 0) in vec2 aPos;    // position en px de vue
layout(location = 1) in vec2 aUv;     // coordonnées d'atlas, ou locales à la forme (px au sol)
layout(location = 2) in vec4 aColor;  // couleur prémultipliée par l'opacité
layout(location = 3) in vec4 aShape;  // x : mode ; yzw : paramètres de la forme
uniform vec3 uView;    // xy : origine de la vue en px écran ; z : px écran par px de vue
uniform vec2 uCanvas;  // taille du canvas en px écran
uniform vec2 uCamera;  // décalage de caméra en px de vue
out vec2 vUv;
out vec4 vColor;
out vec4 vShape;

void main() {
  vec2 px = uView.xy + (aPos + uCamera) * uView.z;
  gl_Position = vec4(px / uCanvas * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  vUv = aUv;
  vColor = aColor;
  vShape = aShape;
}
