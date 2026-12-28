#version 300 es
// Un seul triangle qui couvre tout le canvas, sans tampon de sommets.
out vec2 vUv;  // 0..1, origine en bas à gauche (comme les textures de rendu)

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
