// Le peintre WebGL2 : quai, plomb, silhouettes encrées au pochoir, puis tout ce qui informe.
import copperFrag from '../../shaders/copper.frag.glsl?raw';
import batchFrag from '../../shaders/batch.frag.glsl?raw';
import batchVert from '../../shaders/batch.vert.glsl?raw';
import fullscreenVert from '../../shaders/fullscreen.vert.glsl?raw';
import groundFrag from '../../shaders/ground.frag.glsl?raw';
import stencilFrag from '../../shaders/stencil.frag.glsl?raw';
import type { Atlas } from '../atlas/atlas.ts';
import type { Backdrop, Painter, Xform } from '../painter.ts';
import { TONE } from '../palette.ts';
import { createBatch, FLOATS } from './batch.ts';
import { createProgram, createTarget, uploadAtlas } from './context.ts';
import type { GL, Program } from './context.ts';
import { createShapes } from './shapes.ts';

export const createGlPainter = (gl: GL, atlas: Atlas): Painter => {
  const batch = createBatch(atlas);
  const ground = createProgram(gl, fullscreenVert, groundFrag);
  const shape = createProgram(gl, batchVert, batchFrag);
  const copper = createProgram(gl, batchVert, copperFrag);
  const stencil = createProgram(gl, fullscreenVert, stencilFrag);
  const art = uploadAtlas(gl, atlas.canvas);
  const ink = createTarget(gl);
  const empty = gl.createVertexArray();
  const buffer = gl.createBuffer();
  const mesh = gl.createVertexArray();
  gl.bindVertexArray(mesh);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  [[2, 0], [2, 2], [4, 4], [4, 8]].forEach(([size, offset], i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size!, gl.FLOAT, false, FLOATS * 4, offset! * 4);
  });
  let view: Xform;
  let back: Backdrop;
  let shift = 1;

  const frame = (program: Program): void => {
    program.vec3('uView', [view.ox, view.oy, view.scale]);
    program.vec2('uCanvas', view.width, view.height);
  };
  const paintGround = (): void => {
    gl.disable(gl.BLEND);
    ground.use();
    frame(ground);
    ground.vec2('uCamera', view.camX, view.camY);
    ground.float('uRise', back.rise);
    ground.float('uFlash', back.flash);
    ground.float('uNegative', back.negative);
    ground.float('uDim', back.dim);
    ground.float('uHurry', back.hurry);
    ground.vec3('uGround', TONE.ground);
    ground.vec3('uSun', TONE.sun);
    ground.vec3('uBlack', TONE.black);
    ground.vec3('uIvory', TONE.ivory);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
  };
  const composite = (): void => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    stencil.use();
    frame(stencil);
    stencil.vec2('uTexel', 1 / view.width, 1 / view.height);
    stencil.float('uShift', shift);
    stencil.float('uNegative', back.negative);
    stencil.vec3('uPlate', TONE.sun);
    stencil.vec3('uIvory', TONE.ivory);
    gl.bindTexture(gl.TEXTURE_2D, ink.texture);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    ...createShapes(batch),
    begin(next, backdrop) { view = next; back = backdrop; batch.reset(); },
    layer(name, offset) { batch.setLayer(name); if (name === 'ink') shift = offset ?? 1; },
    resize(width, height) { ink.resize(width, height); },
    end() {
      gl.viewport(0, 0, view.width, view.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      paintGround();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, batch.vertices(), gl.STREAM_DRAW);
      let inked = false;
      for (const range of batch.ranges) {
        if (range.layer === 'ink' && !inked) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, ink.frame);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          inked = true;
        } else if (range.layer !== 'ink' && inked) {
          composite();
          inked = false;
        }
        const program = range.ribbon ? copper : shape;
        program.use();
        frame(program);
        const still = range.layer === 'hud';
        program.vec2('uCamera', still ? 0 : view.camX, still ? 0 : view.camY);
        if (range.ribbon) {
          copper.float('uTime', back.time);
          copper.vec3('uIvory', TONE.ivory);
          copper.vec3('uSun', TONE.sun);
          copper.vec3('uCopper', TONE.copper);
          copper.vec3('uLead', TONE.lead);
        } else gl.bindTexture(gl.TEXTURE_2D, art);
        gl.bindVertexArray(mesh);
        gl.drawArrays(gl.TRIANGLES, range.first, range.count);
      }
      if (inked) composite();
    },
  };
};
