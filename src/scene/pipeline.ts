/**
 * Render pipeline:
 *  1. opaque scene  -> rtScene (HDR colour + depth texture, MSAA when the GPU affords it)
 *  2. copy          -> rtMain, then the water volume (reads rtScene colour/depth for refraction)
 *     and soft particles (manual depth test against rtScene depth) are drawn into rtMain
 *  3. bloom chain (dual-filter down/up) from rtMain
 *  4. composite to the canvas: ACES tone map, per-track grade, vignette, grain, chromatic fringe,
 *     and the ASCII veil used by the intro and by track transitions.
 */
import * as THREE from "three";
import type { Quality } from "../quality";

const fsVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const copyFrag = /* glsl */ `uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }`;

const prefilterFrag = /* glsl */ `
uniform sampler2D tDiffuse; uniform float uThreshold; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,-1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0,-1.0)).rgb
         + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - uThreshold, 0.0) / max(l, 1e-4);
  gl_FragColor = vec4(clamp(c * k, 0.0, 40.0), 1.0);
}`;

const downFrag = /* glsl */ `
uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tDiffuse, vUv).rgb * 4.0;
  s += texture2D(tDiffuse, vUv - uTexel).rgb; s += texture2D(tDiffuse, vUv + uTexel).rgb;
  s += texture2D(tDiffuse, vUv + vec2(uTexel.x, -uTexel.y)).rgb; s += texture2D(tDiffuse, vUv - vec2(uTexel.x, -uTexel.y)).rgb;
  gl_FragColor = vec4(s / 8.0, 1.0);
}`;

const upFrag = /* glsl */ `
uniform sampler2D tDiffuse; uniform sampler2D tPrev; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tDiffuse, vUv + vec2(-uTexel.x * 2.0, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(uTexel.x * 2.0, 0.0)).rgb
         + texture2D(tDiffuse, vUv + vec2(0.0, -uTexel.y * 2.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y * 2.0)).rgb;
  s += (texture2D(tDiffuse, vUv + uTexel).rgb + texture2D(tDiffuse, vUv - uTexel).rgb
      + texture2D(tDiffuse, vUv + vec2(uTexel.x, -uTexel.y)).rgb + texture2D(tDiffuse, vUv - vec2(uTexel.x, -uTexel.y)).rgb) * 2.0;
  gl_FragColor = vec4(s / 12.0 + texture2D(tPrev, vUv).rgb * uMix, 1.0);
}`;

const compositeFrag = /* glsl */ `
uniform sampler2D tMain, tBloom, tGlyphs;
uniform vec2 uRes;
uniform float uTime, uExposure, uBloom, uGrain, uVignette, uFringe, uAscii, uAsciiCell, uFade, uSat, uContrast;
uniform vec3 uLift, uGain;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
vec3 grade(vec3 hdr){
  vec3 c = aces(hdr * uExposure);
  c = pow(c, vec3(1.0 / 2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  c = (c - 0.5) * uContrast + 0.5;
  c = c * uGain + uLift * (1.0 - c);
  return c;
}
vec3 sampleHDR(vec2 uv){
  vec2 d = (uv - 0.5);
  float f = uFringe * dot(d, d);
  vec3 c;
  c.r = texture2D(tMain, uv - d * f).r;
  c.g = texture2D(tMain, uv).g;
  c.b = texture2D(tMain, uv + d * f).b;
  return c + texture2D(tBloom, uv).rgb * uBloom;
}
void main(){
  vec3 hdr = sampleHDR(vUv);
  vec3 col = grade(hdr);
  // ASCII veil: the image re-drawn as glyphs inside a noisy, moving mask
  if (uAscii > 0.001) {
    vec2 cell = vec2(uAsciiCell, uAsciiCell * 1.6);
    vec2 cid = floor(vUv * uRes / cell);
    vec2 cuv = fract(vUv * uRes / cell);
    vec2 cc = (cid + 0.5) * cell / uRes;
    vec3 cellCol = grade(sampleHDR(cc));
    float lum = dot(cellCol, vec3(0.3, 0.59, 0.11));
    float gi = floor(clamp(lum * 1.35, 0.0, 0.999) * 16.0);
    float g = texture2D(tGlyphs, vec2((gi + cuv.x) / 16.0, cuv.y)).r;
    vec3 asciiCol = cellCol * g * 1.6 + cellCol * 0.08;
    float m = noise(cid * 0.09 + vec2(uTime * 0.12, -uTime * 0.07));
    float mask = smoothstep(1.0 - uAscii - 0.15, 1.0 - uAscii + 0.15, m * 0.8 + 0.2 * uAscii);
    col = mix(col, asciiCol, clamp(mask * 1.2 * uAscii + step(0.98, uAscii), 0.0, 1.0));
  }
  // vignette, grain, fade to black
  vec2 v = vUv - 0.5; v.x *= uRes.x / uRes.y;
  col *= mix(1.0, smoothstep(1.05, 0.25, length(v)), uVignette);
  col += (hash(vUv * uRes + fract(uTime * 37.0) * 61.0) - 0.5) * uGrain;
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`;

function fsQuad(mat: THREE.ShaderMaterial) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  m.frustumCulled = false;
  const s = new THREE.Scene(); s.add(m);
  return s;
}

export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  rtScene!: THREE.WebGLRenderTarget;
  rtMain!: THREE.WebGLRenderTarget;
  private bloomRT: THREE.WebGLRenderTarget[] = [];
  private bloomUp: THREE.WebGLRenderTarget[] = [];
  private copyMat = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: copyFrag, uniforms: { tDiffuse: { value: null } }, depthTest: false, depthWrite: false });
  private preMat = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: prefilterFrag, uniforms: { tDiffuse: { value: null }, uThreshold: { value: 1.1 }, uTexel: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false });
  private downMat = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: downFrag, uniforms: { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false });
  private upMat = new THREE.ShaderMaterial({ vertexShader: fsVert, fragmentShader: upFrag, uniforms: { tDiffuse: { value: null }, tPrev: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: 1 } }, depthTest: false, depthWrite: false });
  readonly compMat: THREE.ShaderMaterial;
  private copyScene: THREE.Scene; private preScene: THREE.Scene; private downScene: THREE.Scene; private upScene: THREE.Scene; private compScene: THREE.Scene;
  private ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  width = 1; height = 1; scale = 1;

  constructor(canvas: HTMLCanvasElement, private q: Quality, glyphs: THREE.Texture) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance", stencil: false, depth: true });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the composite does its own tone map + gamma
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = q.shadow > 0;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.autoClear = false;
    this.black.needsUpdate = true;
    this.compMat = new THREE.ShaderMaterial({
      vertexShader: fsVert, fragmentShader: compositeFrag, depthTest: false, depthWrite: false,
      uniforms: {
        tMain: { value: null }, tBloom: { value: this.black }, tGlyphs: { value: glyphs },
        uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uExposure: { value: 1 }, uBloom: { value: 0.6 },
        uGrain: { value: 0.035 }, uVignette: { value: 0.85 }, uFringe: { value: 0.006 }, uAscii: { value: 0 }, uAsciiCell: { value: 8 },
        uFade: { value: 0 }, uSat: { value: 1 }, uContrast: { value: 1.04 },
        uLift: { value: new THREE.Vector3(0.02, 0.015, 0.012) }, uGain: { value: new THREE.Vector3(1, 0.98, 0.95) },
      },
    });
    this.copyScene = fsQuad(this.copyMat); this.preScene = fsQuad(this.preMat);
    this.downScene = fsQuad(this.downMat); this.upScene = fsQuad(this.upMat); this.compScene = fsQuad(this.compMat);
  }

  /** HDR buffers only where the browser can render to them; elsewhere 8-bit, which still shows the scene. */
  get floatType() {
    const ext = this.renderer.extensions;
    const canRender = this.renderer.capabilities.isWebGL2
      ? ext.has("EXT_color_buffer_float") || ext.has("EXT_color_buffer_half_float")
      : ext.has("EXT_color_buffer_half_float") && ext.has("OES_texture_half_float");
    return canRender ? THREE.HalfFloatType : THREE.UnsignedByteType;
  }

  setQuality(q: Quality) { this.q = q; this.renderer.shadowMap.enabled = q.shadow > 0; this.resize(this.width, this.height, this.scale, true); }

  resize(w: number, h: number, scale: number, force = false) {
    if (!force && w === this.width && h === this.height && scale === this.scale) return;
    this.width = w; this.height = h; this.scale = scale;
    // The canvas keeps the full device resolution: resizing it clears what is on screen (a black
    // frame). Only the internal buffers follow the adaptive render scale.
    const dpr = Math.min(window.devicePixelRatio || 1, this.q.dprMax);
    if (this.renderer.getPixelRatio() !== dpr) this.renderer.setPixelRatio(dpr);
    const size = this.renderer.getSize(new THREE.Vector2());
    if (size.x !== w || size.y !== h) this.renderer.setSize(w, h, false);
    // the memory budget scales the buffers down, never the canvas (it stays at device resolution)
    const fit = Math.min(1, Math.sqrt(this.q.pixels / Math.max(1, w * dpr * scale * h * dpr * scale)));
    const W = Math.max(2, Math.round(w * dpr * scale * fit)), H = Math.max(2, Math.round(h * dpr * scale * fit));
    this.rtScene?.dispose(); this.rtMain?.dispose();
    this.bloomRT.forEach((r) => r.dispose()); this.bloomUp.forEach((r) => r.dispose());
    const type = this.floatType;
    const depthTexture = new THREE.DepthTexture(W, H);
    depthTexture.type = THREE.UnsignedIntType;
    this.rtScene = new THREE.WebGLRenderTarget(W, H, { type, samples: this.q.msaa, depthTexture, depthBuffer: true });
    this.rtMain = new THREE.WebGLRenderTarget(W, H, { type, depthBuffer: false });
    this.bloomRT = []; this.bloomUp = [];
    if (this.q.bloom) {
      let bw = Math.max(2, W >> 1), bh = Math.max(2, H >> 1);
      for (let i = 0; i < 5; i++) {
        this.bloomRT.push(new THREE.WebGLRenderTarget(bw, bh, { type, depthBuffer: false }));
        this.bloomUp.push(new THREE.WebGLRenderTarget(bw, bh, { type, depthBuffer: false }));
        bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1);
      }
    }
    this.compMat.uniforms.uRes.value.set(W, H);
  }

  /** Pixel size of the internal buffers. */
  get bufferSize() { return { w: this.rtScene.width, h: this.rtScene.height }; }

  render(opaque: THREE.Scene, water: THREE.Scene, fx: THREE.Scene, camera: THREE.Camera, time: number) {
    const r = this.renderer;
    r.setRenderTarget(this.rtScene);
    r.setClearColor(0x000000, 1); r.clear(true, true, false);
    r.render(opaque, camera);
    r.setRenderTarget(this.rtMain);
    this.copyMat.uniforms.tDiffuse.value = this.rtScene.texture;
    r.render(this.copyScene, this.ortho);
    r.render(water, camera);
    r.render(fx, camera);
    let bloomTex: THREE.Texture = this.black;
    if (this.bloomRT.length) {
      const b = this.bloomRT;
      this.preMat.uniforms.tDiffuse.value = this.rtMain.texture;
      this.preMat.uniforms.uTexel.value.set(1 / this.rtMain.width, 1 / this.rtMain.height);
      r.setRenderTarget(b[0]); r.render(this.preScene, this.ortho);
      for (let i = 1; i < b.length; i++) {
        this.downMat.uniforms.tDiffuse.value = b[i - 1].texture;
        this.downMat.uniforms.uTexel.value.set(1 / b[i - 1].width, 1 / b[i - 1].height);
        r.setRenderTarget(b[i]); r.render(this.downScene, this.ortho);
      }
      let prev: THREE.Texture = this.black;
      for (let i = b.length - 1; i >= 0; i--) {
        this.upMat.uniforms.tDiffuse.value = b[i].texture;
        this.upMat.uniforms.tPrev.value = prev;
        this.upMat.uniforms.uMix.value = i === b.length - 1 ? 0 : 1;
        this.upMat.uniforms.uTexel.value.set(1 / b[i].width, 1 / b[i].height);
        r.setRenderTarget(this.bloomUp[i]); r.render(this.upScene, this.ortho);
        prev = this.bloomUp[i].texture;
      }
      bloomTex = this.bloomUp[0].texture;
    }
    this.compMat.uniforms.tMain.value = this.rtMain.texture;
    this.compMat.uniforms.tBloom.value = bloomTex;
    this.compMat.uniforms.uTime.value = time;
    r.setRenderTarget(null);
    r.render(this.compScene, this.ortho);
  }
}
