/**
 * Valve television in a walnut cabinet. The screen is a bulged mesh with a CRT shader: barrel
 * distortion, scanlines, aperture grille, analog noise, rolling bar, glass reflection, power on/off
 * collapse and channel-change static. Its picture is a canvas (see ui/tvScreen.ts).
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clothTexture, knurl, woodTextures } from "./textures";

const crtVert = /* glsl */ `
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const crtFrag = /* glsl */ `
uniform sampler2D uTex;
uniform float uTime, uPower, uStatic, uRoll, uBright, uAspect;
uniform vec3 uLampDir;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vV;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  vec2 c = vUv * 2.0 - 1.0;
  // rounded tube face
  float d = rbox(c * vec2(uAspect, 1.0), vec2(uAspect, 1.0) * 0.985, 0.22);
  if (d > 0.0) discard;
  // barrel distortion
  vec2 bc = c * (1.0 + 0.07 * dot(c, c));
  vec2 uv = bc * 0.5 + 0.5;
  // power on/off: the picture collapses to a line, then a dot
  float pw = clamp(uPower, 0.0, 1.0);
  float sy = smoothstep(0.0, 0.55, pw), sx = smoothstep(0.0, 0.25, pw);
  vec2 pc = bc / vec2(max(sx, 0.002), max(sy * sy, 0.004));
  float inside = step(abs(pc.x), 1.0) * step(abs(pc.y), 1.0);
  uv = pc * 0.5 + 0.5;
  // analog line jitter
  float line = floor(uv.y * 240.0);
  float jit = (hash(vec2(line, floor(uTime * 30.0))) - 0.5) * 0.0025 * (1.0 + uStatic * 8.0);
  uv.x += jit + sin(uv.y * 40.0 + uTime * 3.0) * 0.0006;
  vec3 col;
  col.r = texture2D(uTex, uv + vec2(0.0012, 0.0)).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - vec2(0.0012, 0.0)).b;
  // static snow
  float n = hash(uv * vec2(640.0, 480.0) + fract(uTime * 13.7) * 100.0);
  float snow = mix(n, hash(vec2(line, uTime)), 0.3);
  col = mix(col, vec3(snow) * 0.9, clamp(uStatic, 0.0, 1.0));
  // scanlines + aperture grille
  float scan = 0.72 + 0.28 * sin(uv.y * 480.0 * 3.14159);
  float px = fract(vUv.x * 900.0 / 3.0);
  vec3 grille = vec3(step(px, 0.333), step(0.333, px) * step(px, 0.666), step(0.666, px)) * 0.5 + 0.62;
  col *= scan * grille;
  // rolling hum bar
  float bar = smoothstep(0.0, 0.12, abs(fract(uv.y * 0.5 - uTime * 0.07 + uRoll) - 0.5));
  col *= 0.88 + 0.12 * bar;
  // tube vignette and phosphor glow
  float vig = smoothstep(1.35, 0.2, length(c * vec2(0.9, 1.0)));
  col *= vig * inside * uBright;
  if (uPower > 0.0 && uPower < 0.6) col += vec3(0.9, 0.95, 1.0) * (1.0 - smoothstep(0.0, 0.02, abs(pc.y * sy * sy))) * smoothstep(0.6, 0.3, pw) * inside * 2.5;
  // curved glass: fresnel reflection of the warm room + a soft window streak
  float fr = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 3.0);
  vec3 refl = vec3(0.10, 0.07, 0.05) * (0.4 + fr * 2.0);
  float streak = smoothstep(0.08, 0.0, abs(c.x * 0.6 + c.y * 0.8 - 0.55)) * 0.06;
  float lampSpot = pow(max(dot(reflect(-normalize(vV), normalize(vN)), normalize(uLampDir)), 0.0), 60.0) * 0.5;
  col += refl + vec3(1.0, 0.85, 0.65) * (streak + lampSpot);
  col += vec3(0.02, 0.025, 0.03) * (1.0 - inside);   // dark grey glass when off
  gl_FragColor = vec4(col, 1.0);
}`;

export class TV {
  readonly group = new THREE.Group();
  readonly screenMat: THREE.ShaderMaterial;
  readonly screenSize = { w: 0.255, h: 0.192 };
  readonly light: THREE.PointLight;
  readonly screen: THREE.Mesh;
  readonly knobs: THREE.Object3D[] = [];
  private powerTarget = 0;
  private staticUntil = 0;

  constructor(picture: THREE.Texture) {
    const W = 0.43, H = 0.33, D = 0.3;
    const w = woodTextures({ seed: 17, dark: [34, 16, 8], light: [96, 50, 26], rings: 8, w: 512, h: 256 });
    const wood = new THREE.MeshPhysicalMaterial({ map: w.map, roughnessMap: w.roughnessMap, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.25 });
    const bakelite = new THREE.MeshPhysicalMaterial({ color: 0x1a1512, roughness: 0.35, clearcoat: 0.5 });
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xc09658, metalness: 1, roughness: 0.28 });
    const cab = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.022), wood);
    cab.position.y = H / 2 + 0.05; cab.castShadow = cab.receiveShadow = true;
    this.group.add(cab);
    // front: recessed bezel for the tube on the left, control panel on the right
    const sx = -0.055, sy = H / 2 + 0.05 + 0.01;
    const bezel = new THREE.Mesh(new RoundedBoxGeometry(this.screenSize.w + 0.035, this.screenSize.h + 0.035, 0.02, 4, 0.02), bakelite);
    bezel.position.set(sx, sy, D / 2 + 0.002);
    this.group.add(bezel);
    const seg = 40;
    const sg = new THREE.PlaneGeometry(this.screenSize.w, this.screenSize.h, seg, seg);
    const pa = sg.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i) / (this.screenSize.w / 2), y = pa.getY(i) / (this.screenSize.h / 2);
      pa.setZ(i, 0.014 * (1 - x * x * 0.6) * (1 - y * y * 0.6));
    }
    sg.computeVertexNormals();
    this.screenMat = new THREE.ShaderMaterial({
      vertexShader: crtVert, fragmentShader: crtFrag,
      uniforms: {
        uTex: { value: picture }, uTime: { value: 0 }, uPower: { value: 0 }, uStatic: { value: 0 },
        uRoll: { value: 0 }, uBright: { value: 1.6 }, uAspect: { value: this.screenSize.w / this.screenSize.h },
        uLampDir: { value: new THREE.Vector3(0.6, 0.6, 0.5) },
      },
    });
    this.screen = new THREE.Mesh(sg, this.screenMat);
    this.screen.position.set(sx, sy, D / 2 + 0.006);
    this.group.add(this.screen);
    // control panel: channel + volume knobs (knurled brass on bakelite skirts) and speaker cloth
    const kn = knurl(); kn.repeat.set(5, 1);
    for (const [ky, r] of [[0.09, 0.022], [0.035, 0.018]] as const) {
      const k = new THREE.Group();
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.25, r * 1.3, 0.006, 40), bakelite);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.018, 40), new THREE.MeshPhysicalMaterial({ color: 0xc09658, metalness: 1, roughness: 0.3, bumpMap: kn, bumpScale: 1.2 }));
      body.position.y = 0.012;
      const mark = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.002, r * 0.9), new THREE.MeshBasicMaterial({ color: 0xf0e0c0 }));
      mark.position.set(0, 0.0215, r * 0.45);
      k.add(skirt, body, mark);
      k.rotation.x = Math.PI / 2;
      k.position.set(W / 2 - 0.068, H / 2 + 0.05 + ky - 0.02, D / 2 + 0.003);
      this.group.add(k); this.knobs.push(k);
    }
    const cloth = clothTexture(); cloth.repeat.set(2, 3);
    const grille = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.11, 0.006, 2, 0.006), new THREE.MeshStandardMaterial({ map: cloth, roughness: 0.95 }));
    grille.position.set(W / 2 - 0.068, H / 2 + 0.05 - 0.085, D / 2 + 0.001);
    this.group.add(grille);
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.003, 0.004), brass);
      slat.position.set(W / 2 - 0.068, H / 2 + 0.05 - 0.13 + i * 0.018, D / 2 + 0.006);
      this.group.add(slat);
    }
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.008, 0.002), brass);
    plate.position.set(sx, 0.05 + 0.022, D / 2 + 0.002);
    this.group.add(plate);
    // splayed legs and rabbit-ear antenna
    for (const lx of [-1, 1]) for (const lz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.005, 0.06, 12), wood);
      leg.position.set(lx * (W / 2 - 0.05), 0.028, lz * (D / 2 - 0.05));
      leg.rotation.z = -lx * 0.18; leg.rotation.x = lz * 0.12; leg.castShadow = true;
      this.group.add(leg);
    }
    const ant = new THREE.Group();
    const hub = new THREE.Mesh(new THREE.SphereGeometry(0.018, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), bakelite);
    ant.add(hub);
    for (const s of [-1, 1]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0025, 0.32, 8), new THREE.MeshPhysicalMaterial({ color: 0xcfcfd4, metalness: 1, roughness: 0.15 }));
      rod.position.set(s * 0.085, 0.14, 0); rod.rotation.z = -s * 0.55; rod.castShadow = true;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.004, 10, 8), brass);
      tip.position.set(s * 0.17, 0.27, 0);
      ant.add(rod, tip);
    }
    ant.position.set(0.02, H + 0.05, -0.03); ant.rotation.y = 0.3;
    this.group.add(ant);
    this.light = new THREE.PointLight(0x9bb8ff, 0, 1.6, 2);
    this.light.position.set(sx, sy, D / 2 + 0.15);
    this.group.add(this.light);
  }

  /** Screen centre in world space (for overlay hit-testing and reading mode). */
  screenWorld(out = new THREE.Vector3()) { return this.screen.getWorldPosition(out); }

  power(on: boolean) { this.powerTarget = on ? 1 : 0; }
  channelChange(now: number, dur = 0.7) { this.staticUntil = now + dur; this.knobs[0].rotation.y += Math.PI / 6; }

  update(t: number, dt: number, picBrightness: number) {
    const u = this.screenMat.uniforms;
    const p = u.uPower.value as number;
    u.uPower.value = p + (this.powerTarget - p) * Math.min(1, dt * (this.powerTarget ? 1.4 : 3.5));
    u.uTime.value = t;
    const st = t < this.staticUntil ? 1 : 0;
    u.uStatic.value += (Math.max(st, 0.035) - u.uStatic.value) * Math.min(1, dt * 12);
    this.light.intensity = (u.uPower.value as number) * (0.12 + picBrightness * 0.25 + (u.uStatic.value as number) * 0.25);
  }
}
