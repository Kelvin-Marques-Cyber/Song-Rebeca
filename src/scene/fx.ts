/**
 * GPU particles (instanced billboards, analytic motion per type, soft depth test against the
 * opaque scene) and the volumetric beam of the filament lamp.
 *
 * Types: 0 droplet · 1 foam · 2 bubble · 3 dust · 4 glyph · 5 rain · 6 snow · 7 ember · 8 petal · 9 spark
 */
import * as THREE from "three";

export const P = { droplet: 0, foam: 1, bubble: 2, dust: 3, glyph: 4, rain: 5, snow: 6, ember: 7, petal: 8, spark: 9 } as const;

const vert = /* glsl */ `
attribute vec3 aP0;
attribute vec3 aV;
attribute vec4 aT;      // birth, life, size, type
attribute vec4 aC;      // rgb tint, seed
uniform float uTime, uWaterY, uLevel, uGravity;
uniform vec3 uColC;
uniform float uColR;
varying vec2 vUv;
varying vec4 vCol;
varying float vType, vAlpha, vViewZ, vGlyph;
float h(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  float age = uTime - aT.x;
  float life = aT.y;
  float type = aT.w;
  vType = type;
  float k = clamp(age / life, 0.0, 1.0);
  vec3 p = aP0;
  vec3 v = aV;
  float size = aT.z;
  float alpha = 1.0;
  float seed = aC.w;
  vec2 stretch = vec2(1.0);
  if (type < 0.5) {                       // droplet: ballistic, gone when it meets the water
    p += v * age + vec3(0.0, -0.5 * uGravity, 0.0) * age * age;
    alpha = step(uWaterY - 0.001, p.y) * (1.0 - k);
    size *= 1.0 - 0.5 * k;
  } else if (type < 1.5) {                // foam: spreads and fades on the surface
    p += v * age; p.y = uWaterY + 0.0006;
    size *= 1.0 + k * 2.0; alpha = (1.0 - k) * 0.8;
  } else if (type < 2.5) {                // bubble: buoyant, wobbling, pops at the surface
    p += v * age + vec3(sin(age * 9.0 + seed * 30.0) * 0.0012, 0.012 * age + 0.003 * age * age, cos(age * 7.0 + seed * 20.0) * 0.0012);
    alpha = step(p.y, uWaterY) * (1.0 - k * 0.5);
    size *= 0.7 + 0.6 * k;
  } else if (type < 3.5 || (type > 3.5 && type < 4.5)) {  // dust & glyphs: slow drift in the lamp beam (looping)
    float tt = uTime * (0.006 + seed * 0.01);
    p += vec3(sin(tt * 3.1 + seed * 11.0), sin(tt * 2.3 + seed * 7.0) * 0.6 + fract(tt * 0.5 + seed) * 0.02, cos(tt * 2.7 + seed * 5.0)) * 0.03;
    alpha = 0.55 + 0.45 * sin(uTime * (0.5 + seed) + seed * 40.0);
    if (life < 1e4) alpha *= smoothstep(0.0, 0.15, k) * (1.0 - smoothstep(0.75, 1.0, k));
  } else if (type < 5.5) {                // rain: fast streaks
    p += v * age;
    alpha = step(uWaterY, p.y) * 0.55;
    stretch = vec2(0.25, 7.0);
  } else if (type < 6.5) {                // snow: slow fall with sway, melts into the sea
    p += v * age + vec3(sin(age * 1.3 + seed * 9.0), 0.0, cos(age * 1.1 + seed * 7.0)) * 0.006;
    alpha = step(uWaterY, p.y) * (1.0 - k);
  } else if (type < 7.5) {                // ember: rises, flickers
    p += v * age + vec3(sin(age * 3.0 + seed * 20.0), 0.0, cos(age * 2.5 + seed * 13.0)) * 0.004;
    alpha = (1.0 - k) * (0.6 + 0.4 * sin(age * 20.0 + seed * 50.0));
  } else if (type < 8.5) {                // petal: falls, then floats on the water drifting with the swirl
    p += v * min(age, 1.0);
    p.y = max(p.y - age * 0.02, uWaterY + 0.0008);
    float a = age * 0.08;
    vec2 d = p.xz - uColC.xz;
    p.xz = uColC.xz + mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
    alpha = 1.0 - smoothstep(0.8, 1.0, k);
  } else {                                // spark: twinkling point of light
    p += v * age;
    alpha = (1.0 - k) * (0.5 + 0.5 * sin(age * 12.0 + seed * 60.0));
  }
  if (age < 0.0 || age > life) alpha = 0.0;
  vAlpha = alpha;
  vCol = vec4(aC.rgb, 1.0);
  vGlyph = floor(mod(seed * 97.0 + floor(uTime * (0.5 + seed)), 16.0));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vViewZ = -mv.z;
  vec2 corner = position.xy;
  // rain stretches along its fall direction in view space
  if (type > 4.5 && type < 5.5) {
    vec3 vd = normalize((modelViewMatrix * vec4(v, 0.0)).xyz);
    vec2 dir = normalize(vd.xy + 1e-4);
    vec2 side = vec2(-dir.y, dir.x);
    mv.xy += (side * corner.x * stretch.x + dir * corner.y * stretch.y) * size;
  } else {
    mv.xy += corner * size * (alpha > 0.0 ? 1.0 : 0.0);
  }
  vUv = position.xy + 0.5;
  gl_Position = projectionMatrix * mv;
}`;

const frag = /* glsl */ `
uniform sampler2D uDot, uGlyphs, uDepth, uPetal;
uniform vec2 uRes;
uniform mat4 uInvProj;
uniform vec3 uLampCol;
varying vec2 vUv;
varying vec4 vCol;
varying float vType, vAlpha, vViewZ, vGlyph;
void main() {
  if (vAlpha <= 0.001) discard;
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float soft = clamp((sceneZ - vViewZ) / 0.004, 0.0, 1.0);
  if (soft <= 0.0) discard;
  float m;
  vec3 col = vCol.rgb;
  if (vType > 3.5 && vType < 4.5) {
    m = texture2D(uGlyphs, vec2((vGlyph + vUv.x) / 16.0, vUv.y)).r;
  } else if (vType > 7.5 && vType < 8.5) {
    vec4 pt = texture2D(uPetal, vUv);
    m = pt.a; col *= pt.rgb;
  } else if (vType > 1.5 && vType < 2.5) {
    float r = length(vUv - 0.5) * 2.0;
    m = smoothstep(1.0, 0.85, r) * (0.25 + 0.75 * smoothstep(0.55, 0.95, r)) + smoothstep(0.35, 0.0, length(vUv - vec2(0.36, 0.64))) * 0.8;
  } else {
    m = texture2D(uDot, vUv).r;
  }
  float a = m * vAlpha * soft;
  if (a < 0.003) discard;
  gl_FragColor = vec4(col * a, a);
}`;

/** Lamp beam: a soft additive cone with drifting dust streaks. */
const beamVert = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = uv.y; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * mv; }`;
const beamFrag = /* glsl */ `
uniform float uTime, uI; uniform vec3 uCol; uniform sampler2D uDepth; uniform vec2 uRes; uniform mat4 uInvProj;
varying vec3 vN; varying vec3 vV; varying float vY; varying vec3 vW;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
  float along = smoothstep(0.0, 0.25, 1.0 - vY) * smoothstep(1.0, 0.6, 1.0 - vY);
  float n = noise(vW.xz * 18.0 + vec2(uTime * 0.05, -uTime * 0.03)) * 0.6 + noise(vW.xy * 40.0 + uTime * 0.04) * 0.4;
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float myZ = 1.0 / gl_FragCoord.w;
  float soft = clamp((sceneZ - myZ) / 0.08, 0.0, 1.0);
  float a = edge * (0.35 + 0.65 * vY) * (0.55 + 0.45 * n) * uI * soft;
  gl_FragColor = vec4(uCol * a, a);
}`;

export class FX {
  readonly scene = new THREE.Scene();
  readonly material: THREE.ShaderMaterial;
  private geo: THREE.InstancedBufferGeometry;
  private aP0: THREE.InstancedBufferAttribute; private aV: THREE.InstancedBufferAttribute;
  private aT: THREE.InstancedBufferAttribute; private aC: THREE.InstancedBufferAttribute;
  private head = 0; private dirtyFrom = Infinity; private dirtyTo = -1;
  readonly cap: number;
  readonly beam: THREE.Mesh;
  readonly beamMat: THREE.ShaderMaterial;
  private dust: THREE.Mesh;

  constructor(cap: number, dustCount: number, tex: { dot: THREE.Texture; glyphs: THREE.Texture; petal: THREE.Texture }) {
    this.cap = cap;
    const quad = new THREE.PlaneGeometry(1, 1);
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.index = quad.index; this.geo.setAttribute("position", quad.getAttribute("position"));
    this.aP0 = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.aV = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.aT = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4).fill(-1e5), 4);
    this.aC = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
    for (const a of [this.aP0, this.aV, this.aT, this.aC]) a.setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute("aP0", this.aP0); this.geo.setAttribute("aV", this.aV);
    this.geo.setAttribute("aT", this.aT); this.geo.setAttribute("aC", this.aC);
    this.geo.instanceCount = cap;
    const uniforms = {
      uTime: { value: 0 }, uWaterY: { value: -10 }, uLevel: { value: 0 }, uGravity: { value: 0.4 }, uColC: { value: new THREE.Vector3() }, uColR: { value: 0.146 },
      uDot: { value: tex.dot }, uGlyphs: { value: tex.glyphs }, uPetal: { value: tex.petal }, uDepth: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) }, uInvProj: { value: new THREE.Matrix4() }, uLampCol: { value: new THREE.Color("#ffb36b") },
    };
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, uniforms,
      transparent: true, depthTest: false, depthWrite: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    });
    const mesh = new THREE.Mesh(this.geo, this.material);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    // dust & glyph motes: a static instanced set sharing the particle shader
    const dg = new THREE.InstancedBufferGeometry();
    dg.index = quad.index; dg.setAttribute("position", quad.getAttribute("position"));
    const n = dustCount;
    const p0 = new Float32Array(n * 3), v0 = new Float32Array(n * 3), t0 = new Float32Array(n * 4), c0 = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      // inside the region lit by the lamp and above the desk
      p0[i * 3] = -0.6 + Math.random() * 1.3; p0[i * 3 + 1] = 0.05 + Math.random() * 0.6; p0[i * 3 + 2] = -0.5 + Math.random() * 0.75;
      const glyph = Math.random() < 0.18;
      t0[i * 4] = -Math.random() * 100; t0[i * 4 + 1] = 1e6; t0[i * 4 + 2] = glyph ? 0.006 + Math.random() * 0.004 : 0.0014 + Math.random() * 0.002; t0[i * 4 + 3] = glyph ? 4 : 3;
      const warm = 0.7 + Math.random() * 0.3;
      c0[i * 4] = 1.0 * warm; c0[i * 4 + 1] = 0.78 * warm; c0[i * 4 + 2] = 0.52 * warm; c0[i * 4 + 3] = Math.random();
    }
    dg.setAttribute("aP0", new THREE.InstancedBufferAttribute(p0, 3));
    dg.setAttribute("aV", new THREE.InstancedBufferAttribute(v0, 3));
    dg.setAttribute("aT", new THREE.InstancedBufferAttribute(t0, 4));
    dg.setAttribute("aC", new THREE.InstancedBufferAttribute(c0, 4));
    dg.instanceCount = n;
    this.dust = new THREE.Mesh(dg, this.material);
    this.dust.frustumCulled = false;
    this.scene.add(this.dust);
    // lamp beam
    this.beamMat = new THREE.ShaderMaterial({
      vertexShader: beamVert, fragmentShader: beamFrag, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uI: { value: 0.0 }, uCol: { value: new THREE.Color("#ffb066") }, uDepth: { value: null }, uRes: uniforms.uRes, uInvProj: uniforms.uInvProj },
    });
    const cone = new THREE.CylinderGeometry(0.03, 0.42, 1, 48, 1, true);
    cone.translate(0, -0.5, 0);
    this.beam = new THREE.Mesh(cone, this.beamMat);
    this.beam.frustumCulled = false;
    this.scene.add(this.beam);
  }

  /** Aim the beam from the bulb toward a target point. */
  aimBeam(from: THREE.Vector3, to: THREE.Vector3) {
    const d = to.clone().sub(from);
    this.beam.position.copy(from);
    this.beam.scale.set(1, d.length(), 1);
    this.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize());
  }

  emit(type: number, p: THREE.Vector3, v: THREE.Vector3, now: number, life: number, size: number, col: THREE.Color, seed = Math.random()) {
    const i = this.head;
    this.head = (this.head + 1) % this.cap;
    this.aP0.setXYZ(i, p.x, p.y, p.z);
    this.aV.setXYZ(i, v.x, v.y, v.z);
    this.aT.setXYZW(i, now, life, size, type);
    this.aC.setXYZW(i, col.r, col.g, col.b, seed);
    this.dirtyFrom = Math.min(this.dirtyFrom, i); this.dirtyTo = Math.max(this.dirtyTo, i);
  }

  frame(camera: THREE.PerspectiveCamera, depth: THREE.Texture, w: number, h: number, t: number, waterY: number, center: THREE.Vector3) {
    const u = this.material.uniforms;
    u.uTime.value = t; u.uDepth.value = depth; u.uRes.value.set(w, h);
    u.uInvProj.value.copy(camera.projectionMatrixInverse);
    u.uWaterY.value = waterY; u.uColC.value.copy(center);
    this.beamMat.uniforms.uTime.value = t; this.beamMat.uniforms.uDepth.value = depth;
    if (this.dirtyTo >= 0) {
      for (const a of [this.aP0, this.aV, this.aT, this.aC]) {
        a.clearUpdateRanges();
        a.addUpdateRange(this.dirtyFrom * a.itemSize, (this.dirtyTo - this.dirtyFrom + 1) * a.itemSize);
        a.needsUpdate = true;
      }
      this.dirtyFrom = Infinity; this.dirtyTo = -1;
    }
  }

  setDust(visible: boolean) { this.dust.visible = visible; }
}
