// Les ressources WebGL2 : programmes, textures, calque intermédiaire.
export type GL = WebGL2RenderingContext;

const compile = (gl: GL, type: number, source: string): WebGLShader => {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
  return shader;
};

export const createProgram = (gl: GL, vertex: string, fragment: string) => {
  const handle = gl.createProgram()!;
  gl.attachShader(handle, compile(gl, gl.VERTEX_SHADER, vertex));
  gl.attachShader(handle, compile(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(handle);
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(handle));
  const cache = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string): WebGLUniformLocation | null => {
    let found = cache.get(name);
    if (found === undefined) cache.set(name, (found = gl.getUniformLocation(handle, name)));
    return found;
  };
  return {
    use: () => gl.useProgram(handle),
    float: (name: string, x: number) => gl.uniform1f(at(name), x),
    vec2: (name: string, x: number, y: number) => gl.uniform2f(at(name), x, y),
    vec3: (name: string, v: readonly [number, number, number]) => gl.uniform3f(at(name), v[0], v[1], v[2]),
    int: (name: string, x: number) => gl.uniform1i(at(name), x),
  };
};
export type Program = ReturnType<typeof createProgram>;

/** L'atlas, envoyé une fois, avec ses niveaux réduits pour les petites fenêtres. */
export const uploadAtlas = (gl: GL, source: HTMLCanvasElement): WebGLTexture => {
  const texture = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return texture;
};

/** Le calque des silhouettes, à la taille du canvas. */
export const createTarget = (gl: GL) => {
  const texture = gl.createTexture()!;
  const frame = gl.createFramebuffer()!;
  return {
    texture,
    frame,
    resize(width: number, height: number): void {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
  };
};
