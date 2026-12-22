"use strict";
/* The star sky (WebGL2).
   Far layer:  a celestial sphere. Real directions, real brightness order. It only ever turns with the camera.
   Milky Way:  a density map with dark dust lanes, drawn twice: as a soft glow and as thousands of specks that drift one by one.
   Near layer: a few hundred stars in a box around the camera. They stream past when the camera travels.
   Every streak is true motion blur: each star is drawn from where it was one shutter ago to where it is now.
   Lengths are points; px is backing pixels per point. */
(() => {
const VS_STAR = `#version 300 es
precision highp float;
layout(location=0) in vec2 aQ;
layout(location=1) in vec4 aS;
layout(location=2) in vec4 aT;
uniform mat3 uR, uR0;
uniform vec2 uRes, uC, uC0;
uniform vec3 uT, uT0, uBox;
uniform float uF, uF0, uPx, uTime, uAdapt, uGain, uTw, uMaxL, uSize, uKeep;
uniform int uMode;
out vec2 vP; out float vL; out vec4 vK; out float vR;
void main(){
  vec3 d, d0; float fade = 1.;
  if (uMode == 1) {
    vec3 p = mod(aS.xyz * uBox - uT, uBox);
    p.xy -= .5 * uBox.xy;
    float z = p.z / uBox.z;
    fade = smoothstep(1., .72, z) * smoothstep(.0, .1, z);
    p.z += .1;
    d = uR * p; d0 = uR0 * (p + (uT - uT0));
  } else { d = uR * aS.xyz; d0 = uR0 * aS.xyz; }
  vec2 s, s0;
  if (uMode == 2) { s = aS.xy * uPx; s0 = s; }
  else {
    if (d.z < .04) { gl_Position = vec4(2., 2., 0., 1.); return; }
    s = (uC + uF * d.xy / d.z) * uPx;
    s0 = (uC0 + uF0 * d0.xy / max(d0.z, .04)) * uPx;
  }
  float flux = aS.w;
  if (uMode == 1) flux *= fade * .32 / (d.z * d.z * .9 + .1);
  // dark adaptation: the brightest stars show first, the faint ones last
  float rank = aT.z;
  float see = smoothstep(0., .22, uAdapt * 1.22 - rank);
  see = mix(see, step(rank, .0015), uKeep);
  float tw = 1. + aT.y * uTw * sin(uTime * aT.w * 6.2832 + aT.x);
  flux *= see * tw * uGain;
  vec2 v = s - s0; float L = length(v);
  float cap = uMaxL * uPx;
  if (L > cap) { s0 = s - v * (cap / L); v = s - s0; L = cap; }
  vec2 ax = L > .01 ? v / L : vec2(1., 0.);
  vec2 ay = vec2(-ax.y, ax.x);
  float sg = max(.62, uSize * uPx * .5) ;            // core sigma in px, never under a pixel
  float lost = min(1., (uSize * uPx * .5) / sg); lost *= lost;
  float hal = clamp(log2(1. + flux * 1.6), 0., 4.);
  float R = sg * 3.2 + hal * 4.2 * uPx;
  float e = 1. / pow(1. + L / (sg * 3.), .62);       // the light is spread along the streak
  vK = vec4(flux * lost * e, .5 / (sg * sg), .055 * hal, 1. / (pow(1.9 * uPx, 2.)));
  vR = R; vL = L;
  vec2 q = vec2(aQ.x < 0. ? -R : L + R, aQ.y * R);
  vP = q;
  vec2 w = s0 + ax * q.x + ay * q.y;
  gl_Position = vec4(w.x / uRes.x * 2. - 1., 1. - w.y / uRes.y * 2., 0., 1.);
}`;
const FS_STAR = `#version 300 es
precision highp float;
in vec2 vP; in float vL; in vec4 vK; in float vR; out vec4 o;
void main(){
  float dx = vP.x - clamp(vP.x, 0., vL);
  float r2 = dx * dx + vP.y * vP.y;
  float core = exp(-r2 * vK.y);
  float h = vK.z / pow(1. + r2 * vK.w, 1.35);
  float h1 = vK.z / pow(1. + vR * vR * vK.w, 1.35);
  float along = vL > 1. ? mix(.28, 1., smoothstep(0., 1., clamp(vP.x / vL, 0., 1.))) : 1.;
  float a = vK.x * along * (core + max(0., h - h1) * .75);
  o = vec4(vec3(a), 1.);
}`;
const VS_SPECK = `#version 300 es
precision highp float;
layout(location=0) in vec4 aS;
layout(location=1) in vec4 aW;
uniform mat3 uG, uG1; uniform vec2 uRes, uC, uC1; uniform float uF, uF1, uPx, uTime, uAdapt, uGain, uLmid, uLspan, uSize, uK, uN;
uniform sampler2D uMap;
out float vA;
const float PI = 3.14159265;
void main(){
  float l = aS.x + uTime * aW.x;
  l = uLmid + (fract((l - uLmid) / uLspan + .5) - .5) * uLspan;
  float edge = 1. - smoothstep(.42, .5, abs((l - uLmid) / uLspan));
  float ph = uTime * aW.y + aW.z;
  float b = aS.y + aW.w * sin(ph); l += aW.w * cos(ph * .83);
  vec3 g = vec3(cos(b) * cos(l), cos(b) * sin(l), sin(b));
  vec3 d = uG * g, e = uG1 * g;
  if (d.z < .1 || e.z < .1) { gl_Position = vec4(2., 2., 0., 1.); gl_PointSize = 1.; vA = 0.; return; }
  /* each speck is caught at its own random moments while the shutter is open, so a streak never shows a pattern */
  float w1 = uN > 1.5 ? (uK + fract(aW.z * 7.31 + aS.x * 91.7)) / uN : 0.;
  vec2 s = mix(uC + uF * d.xy / d.z, uC1 + uF1 * e.xy / e.z, w1) * uPx;
  float dens = textureLod(uMap, vec2(l / (2. * PI) + .5, .5 - b / (PI / 3.)), 0.).r;
  dens *= dens;
  float want = uSize * uPx * aS.w, sz = max(1.25, want);
  float see = smoothstep(.0, .3, uAdapt * 1.3 - (.55 + .45 * (1. - aS.z)));
  vA = aS.z * (.12 + 1.35 * dens) * edge * see * uGain * min(1., (want * want) / (sz * sz) * 1.15);
  gl_PointSize = sz + 1.;
  gl_Position = vec4(s.x / uRes.x * 2. - 1., 1. - s.y / uRes.y * 2., 0., 1.);
}`;
const FS_SPECK = `#version 300 es
precision mediump float;
in float vA; out vec4 o;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float a = vA * smoothstep(1., .25, length(p)); o = vec4(vec3(a), 1.); }`;
const VS_FULL = `#version 300 es
layout(location=0) in vec2 aQ; void main(){ gl_Position = vec4(aQ, 0., 1.); }`;
/* the glow is soft by nature: it is drawn at half size and enlarged */
const FS_COPY = `#version 300 es
precision highp float; uniform sampler2D uHaze; uniform vec2 uRes; out vec4 o; void main(){ o = vec4(texture(uHaze, gl_FragCoord.xy / uRes).rrr, 1.); }`;
const FS_HAZE = `#version 300 es
precision highp float;
uniform mat3 uGi, uGj; uniform vec2 uRes, uC, uC0; uniform float uF, uF0, uPx, uGain; uniform int uN; uniform sampler2D uMap; out vec4 o;
const float PI = 3.14159265;
float at(vec3 g){
  vec2 uv = vec2(atan(g.y, g.x) / (2. * PI) + .5, .5 - asin(clamp(g.z, -1., 1.)) / (PI / 3.));
  float m = textureLod(uMap, uv, 1.2).r, w = textureLod(uMap, uv, 4.5).r;
  return (m * m * .8 + w * w * .35) * step(0., uv.y) * step(uv.y, 1.);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uPx;
  vec3 a = uGi * normalize(vec3((p - uC) / uF, 1.));
  float s = 0.;
  if (uN <= 1) s = at(a);
  else { vec3 b = uGj * normalize(vec3((p - uC0) / uF0, 1.)); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); for (int i = 0; i < uN; i++) s += at(normalize(mix(a, b, (float(i) + j) / float(uN)))); s /= float(uN); }
  o = vec4(vec3(s * uGain), 1.);
}`;
const FS_SEG = `#version 300 es
precision highp float;
uniform vec2 uRes, uA, uB; uniform float uW, uI, uPx; out vec4 o;
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), a = uA * uPx, b = uB * uPx, d = b - a;
  float L = max(length(d), .001); vec2 u = d / L; float x = dot(p - a, u), y = abs(dot(p - a, vec2(-u.y, u.x)));
  float t = clamp(x / L, 0., 1.);
  float w = uW * uPx * mix(.25, 1., t);
  float body = exp(-y * y / (2. * w * w)) * pow(t, 2.2) * step(x, L);
  float r = length(p - b);
  float head = exp(-r * r / (2. * pow(uW * uPx * 1.25, 2.))) * 1.3 + .10 / pow(1. + r * r / pow(3.2 * uPx, 2.), 1.4);
  o = vec4(vec3((body + head) * uI), 1.);
}`;
const FS_OUT = `#version 300 es
precision highp float;
uniform sampler2D uHdr, uWm; uniform vec2 uRes; uniform vec4 uWr; uniform float uPx, uExp, uOcc, uLx, uLit, uFill, uWa, uSeed, uSpread, uNearD, uTexW, uVeil, uVk, uVo, uHa; uniform vec4 uHo;
out vec4 o;
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33 + uSeed); return fract((q.x + q.y) * q.z); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float c = texture(uHdr, uv).r;
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uPx;
  float vx = p.x * uPx / uRes.x, vy = p.y * uPx / uRes.y;
  float sh = uVk < .5 ? 1. - smoothstep(.30, .66, vx) : smoothstep(.40 - uVo, .66 - uVo, vy);   // a quiet place behind the words
  c *= 1. - uVeil * sh;
  c *= 1. - uHa * exp(-dot((p - uHo.xy) / uHo.zw, (p - uHo.xy) / uHo.zw) * .9);
  float add = 0.;
  if (uOcc + uFill + uLit > .001) {
    vec2 q = (p - uWr.xy) / uWr.zw;
    if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) {
      vec4 m = texture(uWm, q);
      float k = uWr.z / uTexW;                                  // texture pixels to points
      float sd = (m.g - .5) * 2. * uNearD * k;                  // + inside the letters
      float far = m.b * m.b * uSpread * k;
      float body = m.r;
      c *= 1. - body * uOcc;
      float dx = q.x - uLx;                                      // the light's place behind the word
      float passed = smoothstep(.16, -.20, dx);                 // a wide, soft edge: a sunrise, not a scanner
      float near = exp(-dx * dx / (2. * .15 * .15));
      float cut = 1. - smoothstep(.5, 1., m.b);
      float spill = (exp(-far / 6.) * .20 + exp(-far / 20.) * .11) * near * (1. - body) * cut;
      float rise = mix(1., smoothstep(-1.5, 3.2, sd + 5. * passed), .55);   // the edge of each stroke lights a touch later than its heart
      add += uLit * spill;
      add += body * uFill * passed * rise * .985;
      add = min(add, 1.);
    }
  }
  c = 1. - exp(-c * uExp);
  c = c * (1. - add) + add;
  c *= uWa;
  float d = (h(gl_FragCoord.xy) + h(gl_FragCoord.xy + 17.3) - 1.) / 255.;   // dither: no bands on black
  c = c <= .0002 ? 0. : c + d;                              // full strength right down to black, so no bands
  o = vec4(vec3(clamp(c, 0., 1.)), 1.);
}`;

function prog(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) + "\n" + s.slice(0, 200));
    gl.attachShader(p, o);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
  return { p, u };
}
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; };
/* column-major 3x3 helpers */
const mul = (a, b) => { const r = new Float32Array(9); for (let c = 0; c < 3; c++) for (let i = 0; i < 3; i++) r[c * 3 + i] = a[i] * b[c * 3] + a[3 + i] * b[c * 3 + 1] + a[6 + i] * b[c * 3 + 2]; return r; };
const tr = a => new Float32Array([a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]]);
const rotX = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([1, 0, 0, 0, c, s, 0, -s, c]); };
const rotY = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, 0, -s, 0, 1, 0, s, 0, c]); };
const rotZ = t => { const c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, s, 0, -s, c, 0, 0, 0, 1]); };

class Sky {
  /* data: {stars: Float32Array [x,y,z,flux]*n (unit vectors, brightest first), map: ImageBitmap (galactic, l across, b ±30°), g2e: mat3 galactic to star frame} */
  constructor(canvas, opt) {
    this.cv = canvas; this.W = opt.w; this.H = opt.h; this.tall = opt.h > opt.w;
    const gl = this.gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: !!opt.keep });
    if (!gl) throw new Error("no webgl2");
    this.half = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    this.pStar = prog(gl, VS_STAR, FS_STAR); this.pSpeck = prog(gl, VS_SPECK, FS_SPECK);
    this.pHaze = prog(gl, VS_FULL, FS_HAZE); this.pCopy = prog(gl, VS_FULL, FS_COPY); this.pSeg = prog(gl, VS_FULL, FS_SEG); this.pOut = prog(gl, VS_FULL, FS_OUT);
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.vFull = gl.createVertexArray(); gl.bindVertexArray(this.vFull); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.base = opt.base; this.g2e = opt.g2e; this.box = opt.box || [3.2, 2.6, 2.2];
    this._far(opt.stars); this._near(opt.near || 340, opt.seed || 7);
    this._map(opt.map); this._specks(opt.specks || 26000, opt.mapData, opt.lmid, opt.lspan || 2.4, opt.seed || 7);
    this.hero = this._inst(new Float32Array(32 * 4), new Float32Array(32 * 4), true); this.heroN = 0; this.heroS = new Float32Array(32 * 4);
    this.wm = null;
    this.p = { yaw: 0, pitch: 0, roll: 0, f: opt.f, cx: this.W / 2, cy: this.H / 2, x: 0, y: 0, z: 0, adapt: 1, far: 1, near: 1, speck: 1, haze: 1, exp: 1, tw: 1, keep: 0, wa: 1, occ: 0, lx: -.3, lit: 0, fill: 0, wr: [0, 0, 1, 1], shoot: null };
    this.q = { ...this.p };
  }
  _inst(a, b, dyn) {
    const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const mk = (d, loc) => { const f = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, f); gl.bufferData(gl.ARRAY_BUFFER, d, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(loc, 1); return f; };
    return { v, a: mk(a, 1), b: mk(b, 2), n: a.length / 4 };
  }
  _far(stars) {
    const n = stars.length / 4, t = new Float32Array(n * 4), r = mulberry(11);
    for (let i = 0; i < n; i++) { t[i * 4] = r() * 6.283; t[i * 4 + 1] = r() < .3 ? .10 + r() * .16 : .03; t[i * 4 + 2] = Math.pow(i / n, .55); t[i * 4 + 3] = .22 + r() * .4; }
    this.farI = this._inst(stars, t);
  }
  _near(n, seed) {
    const r = mulberry(seed * 31 + 5), a = new Float32Array(n * 4), t = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      a[i * 4] = r(); a[i * 4 + 1] = r(); a[i * 4 + 2] = r();
      a[i * 4 + 3] = Math.min(4, .22 * Math.pow(1 - r() * .985, -.62));
      t[i * 4] = r() * 6.283; t[i * 4 + 1] = .05; t[i * 4 + 2] = .25 + r() * .75; t[i * 4 + 3] = .3 + r() * .4;
    }
    this.nearI = this._inst(a, t);
  }
  _map(img) {
    const gl = this.gl, t = this.map = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  /* specks land where the map is bright, so the dust lanes stay dark */
  _specks(n, md, lmid, lspan, seed) {
    const r = mulberry(seed * 77 + 1), a = new Float32Array(n * 4), w = new Float32Array(n * 4), { w: mw, h: mh, d } = md; let k = 0, guard = 0;
    while (k < n && guard++ < n * 60) {
      const l = lmid + (r() - .5) * lspan, b = (r() - .5) * Math.PI / 3 * .96;
      const u = ((l / (2 * Math.PI) + .5) % 1 + 1) % 1, v = .5 - b / (Math.PI / 3);
      const m = d[Math.min(mh - 1, v * mh | 0) * mw + Math.min(mw - 1, u * mw | 0)] / 255;
      if (r() > m * m * 1.05 + .012) continue;
      const o = k * 4, big = r();
      a[o] = l; a[o + 1] = b; a[o + 2] = Math.min(1, .16 * Math.pow(1 - r() * .97, -.72)); a[o + 3] = big < .05 ? 1.45 : .8 + r() * .35;
      w[o] = (r() < .5 ? 1 : .6) * (.0011 + r() * .0042); w[o + 1] = .25 + r() * .9; w[o + 2] = r() * 6.283; w[o + 3] = (.4 + r() * 2.2) / 1000; k++;
    }
    const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v);
    [[a, 0], [w, 1]].forEach(([d2, loc]) => { const f = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, f); gl.bufferData(gl.ARRAY_BUFFER, d2.subarray(0, k * 4), gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0); });
    this.spk = { v, n: k }; this.lmid = lmid; this.lspan = lspan;
  }
  /* the wordmark: its shape and a distance field, so light can pass behind the letters */
  setWordmark(o) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, o.w, o.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, o.data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.wm = { t, ...o };
  }
  resize(pw, ph) {
    pw = Math.max(2, Math.round(pw)); ph = Math.max(2, Math.round(ph)); if (this.cv.width === pw && this.cv.height === ph && this.fbo) return;
    const gl = this.gl; this.cv.width = pw; this.cv.height = ph;
    if (this.fbo) { gl.deleteFramebuffer(this.fbo); gl.deleteTexture(this.hdr); } if (this.hzF) { gl.deleteFramebuffer(this.hzF); gl.deleteTexture(this.hz); this.hzF = null; }
    this.hdr = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.hdr);
    if (this.half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, pw, ph, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, pw, ph, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.hdr, 0);
    const whole = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (whole === gl.FRAMEBUFFER_COMPLETE && this.half) {
      const hw = this.hw = Math.ceil(pw / 2), hh = this.hh = Math.ceil(ph / 2); this.hz = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.hz); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, hw, hh, 0, gl.RGBA, gl.HALF_FLOAT, null);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      this.hzF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.hzF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.hz, 0); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) this.hzF = null;
    }
    if (whole !== gl.FRAMEBUFFER_COMPLETE) { this.half = false; this.fbo = null; this.cv.width = 1; return this.resize(pw, ph); }
  }
  cam(p) { return mul(rotZ(p.roll), mul(rotX(p.pitch), rotY(p.yaw))); }
  /* where a far direction lands on screen, in points (for labels) */
  project(dir, p = this.p) { const R = mul(this.cam(p), this.base), x = R[0] * dir[0] + R[3] * dir[1] + R[6] * dir[2], y = R[1] * dir[0] + R[4] * dir[1] + R[7] * dir[2], z = R[2] * dir[0] + R[5] * dir[1] + R[8] * dir[2]; return z > .05 ? [p.cx + p.f * x / z, p.cy + p.f * y / z] : null; }
  /* p: pose and light now; q: the pose one shutter ago */
  render(time) {
    const gl = this.gl, p = this.p, q = this.q, pw = this.cv.width, ph = this.cv.height, px = pw / this.W;
    const Rn = this.cam(p), Rn0 = this.cam(q), R = mul(Rn, this.base), R0 = mul(Rn0, this.base), G = mul(R, this.g2e);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, pw, ph); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    /* how far the middle of the sky moves while the shutter is open decides how many samples the soft layers need */
    const mvx = (p.yaw - q.yaw) * p.f - (p.cx - q.cx), mvy = (p.pitch - q.pitch) * p.f - (p.cy - q.cy), mv = Math.hypot(mvx, mvy, (p.f - q.f) * .6, (p.roll - q.roll) * this.W * .4) * px, N = Math.max(1, Math.min(10, Math.round(mv / 1.7)));
    if (p.haze > .001) {
      const { p: P, u } = this.pHaze; gl.useProgram(P); gl.bindVertexArray(this.vFull); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.map); const G0 = mul(R0, this.g2e);
      gl.uniform1i(u.uMap, 0); gl.uniformMatrix3fv(u.uGi, false, tr(G)); gl.uniformMatrix3fv(u.uGj, false, tr(G0)); gl.uniform1i(u.uN, N); const small = !!this.hzF, hw = small ? this.hw : pw, hh = small ? this.hh : ph; gl.uniform2f(u.uRes, hw, hh); gl.uniform2f(u.uC, p.cx, p.cy); gl.uniform2f(u.uC0, q.cx, q.cy); gl.uniform1f(u.uF, p.f); gl.uniform1f(u.uF0, q.f); gl.uniform1f(u.uPx, px * hw / pw);
      gl.uniform1f(u.uGain, .165 * p.haze * Math.pow(Math.max(0, p.adapt * 1.5 - .5), 1.4));
      if (small) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.hzF); gl.viewport(0, 0, hw, hh); gl.disable(gl.BLEND); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (small) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, pw, ph); gl.enable(gl.BLEND); const C = this.pCopy; gl.useProgram(C.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.hz); gl.uniform1i(C.u.uHaze, 0); gl.uniform2f(C.u.uRes, pw, ph); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    }
    if (p.speck > .001) {
      const { p: P, u } = this.pSpeck; gl.useProgram(P); gl.bindVertexArray(this.spk.v); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.map); gl.uniform1i(u.uMap, 0);
      gl.uniform2f(u.uRes, pw, ph); gl.uniform1f(u.uPx, px); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uAdapt, p.adapt); gl.uniform1f(u.uGain, 1.0 * p.speck / Math.pow(N, .82)); gl.uniform1f(u.uLmid, this.lmid); gl.uniform1f(u.uLspan, this.lspan); gl.uniform1f(u.uSize, 1.15);
      gl.uniformMatrix3fv(u.uG, false, G); gl.uniformMatrix3fv(u.uG1, false, mul(R0, this.g2e)); gl.uniform2f(u.uC, p.cx, p.cy); gl.uniform2f(u.uC1, q.cx, q.cy); gl.uniform1f(u.uF, p.f); gl.uniform1f(u.uF1, q.f); gl.uniform1f(u.uN, N);
      for (let i = 0; i < N; i++) { gl.uniform1f(u.uK, i); gl.drawArrays(gl.POINTS, 0, this.spk.n); }
    }
    const S = this.pStar, u = S.u; gl.useProgram(S.p); gl.uniform2f(u.uRes, pw, ph); gl.uniform2f(u.uC, p.cx, p.cy); gl.uniform2f(u.uC0, q.cx, q.cy);
    gl.uniform1f(u.uF, p.f); gl.uniform1f(u.uF0, q.f); gl.uniform1f(u.uPx, px); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uTw, p.tw); gl.uniform3f(u.uBox, ...this.box);
    gl.uniform3f(u.uT, p.x, p.y, p.z); gl.uniform3f(u.uT0, q.x, q.y, q.z); gl.uniform1f(u.uAdapt, p.adapt);
    const draw = (I, n, mode, gain, size, maxL, keep, A, B) => { gl.uniform1i(u.uMode, mode); gl.uniformMatrix3fv(u.uR, false, A); gl.uniformMatrix3fv(u.uR0, false, B); gl.uniform1f(u.uGain, gain); gl.uniform1f(u.uSize, size); gl.uniform1f(u.uMaxL, maxL); gl.uniform1f(u.uKeep, keep); gl.bindVertexArray(I.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); };
    if (p.far > .001) draw(this.farI, this.farI.n, 0, p.far, 1.55, 90, 0, R, R0);
    if (p.near > .001) draw(this.nearI, this.nearI.n, 1, p.near, 1.55, 240, 0, Rn, Rn0);
    if (this.heroN) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.hero.a); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.heroS);
      gl.uniform1f(u.uAdapt, 1.5); gl.uniform1f(u.uTw, 0); draw(this.hero, this.heroN, 2, 1, 1.8, 0, 0, Rn, Rn0);
    }
    if (p.shoot) { const s = p.shoot, G2 = this.pSeg; gl.useProgram(G2.p); gl.bindVertexArray(this.vFull); gl.uniform2f(G2.u.uRes, pw, ph); gl.uniform2f(G2.u.uA, s.ax, s.ay); gl.uniform2f(G2.u.uB, s.bx, s.by); gl.uniform1f(G2.u.uW, s.w || .8); gl.uniform1f(G2.u.uI, s.i); gl.uniform1f(G2.u.uPx, px); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, pw, ph);
    const O = this.pOut, o = O.u; gl.useProgram(O.p); gl.bindVertexArray(this.vFull);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.hdr); gl.uniform1i(o.uHdr, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.wm ? this.wm.t : this.map); gl.uniform1i(o.uWm, 1);
    gl.uniform2f(o.uRes, pw, ph); gl.uniform1f(o.uPx, px); gl.uniform1f(o.uExp, p.exp * 1.25); gl.uniform1f(o.uWa, p.wa); gl.uniform1f(o.uSeed, (time * 60 | 0) % 61 * .017);
    const on = this.wm ? 1 : 0; gl.uniform4f(o.uWr, ...p.wr); gl.uniform1f(o.uOcc, p.occ * on); gl.uniform1f(o.uLx, p.lx); gl.uniform1f(o.uLit, p.lit * on); gl.uniform1f(o.uFill, p.fill * on);
    gl.uniform1f(o.uSpread, this.wm ? this.wm.spread : 1); gl.uniform1f(o.uNearD, this.wm ? this.wm.near : 1); gl.uniform1f(o.uVeil, p.veil || 0); gl.uniform1f(o.uVk, this.tall ? 1 : 0); gl.uniform1f(o.uVo, p.vo || 0); gl.uniform1f(o.uHa, p.holeA || 0); gl.uniform4f(o.uHo, ...(p.hole || [0, 0, 1, 1])); gl.uniform1f(o.uTexW, this.wm ? this.wm.w : 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /* list: [{x,y,flux}] in points; twinkle-free, always on top of the sky */
  setHeroes(list) { this.heroN = Math.min(32, list.length); for (let i = 0; i < this.heroN; i++) { this.heroS[i * 4] = list[i].x; this.heroS[i * 4 + 1] = list[i].y; this.heroS[i * 4 + 2] = 0; this.heroS[i * 4 + 3] = list[i].flux; } }
}
/* draws the svg path, then an exact distance transform, both into one texture */
function wordmarkTexture(paths, view, texW, spread) {
  const pad = Math.ceil(spread), k = (texW - pad * 2) / view.w, w = texW, h = Math.ceil(view.h * k) + pad * 2;
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d", { willReadFrequently: true });
  g.setTransform(k, 0, 0, k, pad + (view.tx - view.x) * k, pad + (view.ty - view.y) * k); g.fillStyle = "#fff"; paths.forEach(d => g.fill(new Path2D(d), "evenodd"));
  const a = g.getImageData(0, 0, w, h).data, n = w * h, INF = 1e12, out = new Float64Array(n), inn = new Float64Array(n);
  for (let i = 0; i < n; i++) { const v = a[i * 4 + 3] / 255; out[i] = v >= 1 ? 0 : v <= 0 ? INF : Math.max(0, .5 - v) ** 2; inn[i] = v >= 1 ? INF : v <= 0 ? 0 : Math.max(0, v - .5) ** 2; }
  const edt = grid => { const m = Math.max(w, h), f = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1);
    const one = (off, st, len) => { v[0] = 0; z[0] = -INF; z[1] = INF; f[0] = grid[off]; for (let q = 1, kk = 0, s = 0; q < len; q++) { f[q] = grid[off + q * st]; const q2 = q * q; do { const r = v[kk]; s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2; } while (s <= z[kk] && --kk > -1); kk++; v[kk] = q; z[kk] = s; z[kk + 1] = INF; } for (let q = 0, kk = 0; q < len; q++) { while (z[kk + 1] < q) kk++; const r = v[kk], qr = q - r; grid[off + q * st] = f[r] + qr * qr; } };
    for (let x = 0; x < w; x++) one(x, w, h); for (let y = 0; y < h; y++) one(y * w, 1, w); };
  edt(out); edt(inn);
  const data = new Uint8Array(n * 4), near = 14;           // r: shape, g: distance near the edge, b: distance far outside
  for (let i = 0; i < n; i++) { const d = Math.sqrt(inn[i]) - Math.sqrt(out[i]); data[i * 4] = a[i * 4 + 3]; data[i * 4 + 1] = Math.max(0, Math.min(255, Math.round((d / near * .5 + .5) * 255))); data[i * 4 + 2] = Math.max(0, Math.min(255, Math.round(Math.sqrt(Math.max(0, -d) / spread) * 255))); data[i * 4 + 3] = 255; }
  return { w, h, data, spread, near, pad, k };
}
window.Sky = Sky; window.SkyUtil = { mul, tr, rotX, rotY, rotZ, mulberry, wordmarkTexture };
})();
