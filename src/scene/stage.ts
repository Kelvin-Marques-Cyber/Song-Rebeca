/**
 * Every song has its own stage: the things that live in, on and above the little sea for that one
 * song — a boat in the storm, a whale, bones that stand up, a fig tree, doors, chains, a lamb. The
 * director reads them from the composition; they rise out of the water when the song comes and
 * sink back when it goes (their meshes are freed then), and their story beats are tied to lyric
 * lines by the build ("act" events). Coordinates here are local to the record: y = 0 is the vinyl,
 * the water surface is at k.y, the island (the label) has radius OCEAN.islandR.
 */
import * as THREE from "three";
import type { Bands } from "../audio/player";
import type { FX } from "./fx";
import { OCEAN } from "./ocean";

export const RR = OCEAN.R;          // pool radius
export const IR = OCEAN.islandR;    // island radius
export const MID = (OCEAN.R + OCEAN.islandR) / 2;  // middle of the water ring

export interface StageCtx {
  t: number; dt: number; songT: number; dur: number; prog: number;
  y: number;              // water surface above the record
  rise: number;           // 0..1 water presence
  amp: number;            // wave amplitude now
  flash: number;          // lightning now
  bands: Bands;
  swim: THREE.Vector3 | null;   // where the swimmer is (local), when she is in this song
  hold: boolean;                // the dedication is playing: the stage waits below the water
  height(x: number, z: number): number;   // the real water surface (local), as the shader draws it
  accent: THREE.Color; bio: THREE.Color; foam: THREE.Color; lamp: THREE.Color; shallow: THREE.Color;
  ripple(x: number, z: number, amp?: number): void;
  emit(type: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, col: THREE.Color): void;
}

export interface Actor {
  group: THREE.Group;
  glow?: THREE.Group;     // additive light (beams, halos): drawn after the water so it is never refracted
  h: number;              // height used by the shared entrance (rising out of the water)
  own?: boolean;          // the actor animates its own entrance instead
  s?: number;             // centrepieces on the island are drawn larger, scaled about the water line
  update(k: StageCtx, a: number, beats: number): void;
}
export type Opts = Record<string, number | string>;
export type Factory = (o: Opts, rnd: () => number, kit: GlowKit) => Actor;

// ---------------------------------------------------------------- helpers shared by the actors
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Ease a value toward a target at a rate (per second), frame-rate independent. */
export const follow = (v: number, to: number, rate: number, dt: number) => v + (to - v) * (1 - Math.exp(-rate * dt));

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Height of the moving surface at a local point (a cheap echo of the shader's waves). */
export function surf(k: StageCtx, x: number, z: number) {
  return k.height(x, z);
}

/**
 * Float an object on the surface. It rides the real waves under its own footprint (bow, stern and
 * both sides, `span` apart), so a hull lifts its bow on a crest and settles in a trough, and it has
 * a little mass: it follows the water a moment late instead of shaking with every ripple.
 */
export function floatOn(o: THREE.Object3D, k: StageCtx, x: number, z: number, draft: number, yaw: number, tilt = 1, span = 0.024) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw);          // the object's local +Z on the water
  const s = span * 0.5;
  const hf = k.height(x + fx * s, z + fz * s), hb = k.height(x - fx * s, z - fz * s);
  const hr = k.height(x + fz * s, z - fx * s), hl = k.height(x - fz * s, z + fx * s);
  const h = (hf + hb + hr + hl) * 0.25;
  const lim = 0.21;                                       // never more than ~12° from level
  const pitch = Math.max(-lim, Math.min(lim, -Math.atan2(hf - hb, span) * tilt));
  const roll = Math.max(-lim, Math.min(lim, Math.atan2(hr - hl, span) * tilt));
  const m = o.userData as { fh?: number; fp?: number; fr?: number };
  if (m.fh === undefined || Math.abs(m.fh - h) > 0.02) { m.fh = h; m.fp = pitch; m.fr = roll; }
  const q = Math.min(1, k.dt * 4), r = Math.min(1, k.dt * 1.8);   // heavier things settle slower
  m.fh += (h - m.fh) * q; m.fp! += (pitch - m.fp!) * r; m.fr! += (roll - m.fr!) * r;
  o.position.set(x, m.fh - draft, z);
  o.rotation.set(m.fp!, yaw, m.fr!, "YXZ");
}

export const std = (color: THREE.ColorRepresentation, rough = 0.6, metal = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
export const lit = (color: THREE.ColorRepresentation, intensity = 2) =>
  new THREE.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: intensity, roughness: 1 });

export function mesh(g: THREE.BufferGeometry, m: THREE.Material, shadow = true) {
  const o = new THREE.Mesh(g, m);
  o.castShadow = shadow;
  return o;
}

const glowVert = /* glsl */ `
varying vec2 vUv; varying float vViewZ; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewZ = -mv.z; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const glowFrag = /* glsl */ `
uniform vec3 uColor; uniform float uOpacity; uniform float uMode;
uniform sampler2D uDepth; uniform vec2 uRes; uniform mat4 uInvProj;
varying vec2 vUv; varying float vViewZ; varying vec3 vN; varying vec3 vV;
void main() {
  vec2 suv = gl_FragCoord.xy / uRes;
  float z = texture2D(uDepth, suv).x;
  vec4 vp = uInvProj * vec4(suv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float sceneZ = z >= 0.99999 ? 1e6 : -vp.z / vp.w;
  float soft = clamp((sceneZ - vViewZ) / 0.006, 0.0, 1.0);
  if (soft <= 0.0) discard;
  float a;
  if (uMode < 0.5) {            // beam: bright core seen side-on, fading at both ends
    float face = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
    a = face * smoothstep(0.0, 0.35, vUv.y) * (0.35 + 0.65 * smoothstep(1.0, 0.75, vUv.y));
  } else if (uMode < 1.5) {     // halo: a soft disc on a plane
    float d = length(vUv - 0.5) * 2.0;
    a = pow(max(0.0, 1.0 - d), 2.2);
  } else {                      // flat
    a = 1.0;
  }
  gl_FragColor = vec4(uColor * (uOpacity * a * soft), 1.0);
}`;

/** Additive light materials that respect the scene depth (soft against what stands in front). */
export class GlowKit {
  constructor(private shared: { uDepth: THREE.IUniform; uRes: THREE.IUniform; uInvProj: THREE.IUniform }) {}
  mat(color: THREE.ColorRepresentation, opacity = 0.5, mode: "beam" | "halo" | "flat" = "beam") {
    return new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity }, uMode: { value: mode === "beam" ? 0 : mode === "halo" ? 1 : 2 }, ...this.shared },
      vertexShader: glowVert, fragmentShader: glowFrag,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
  }
  /** A camera-facing halo sprite-like plane (kept facing by the stage). */
  halo(color: THREE.ColorRepresentation, size: number, opacity = 1) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), this.mat(color, opacity, "halo"));
    m.userData.billboard = true;
    return m;
  }
}

export function disposeTree(o: THREE.Object3D) {
  o.traverse((c) => {
    const m = c as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
    for (const mat of mats) {
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
      mat.dispose();
    }
  });
}

interface Live { actor: Actor; a: number; leaving: boolean; slot: number; beats: number }

export class Stage {
  readonly root = new THREE.Group();
  readonly glowRoot = new THREE.Group();
  readonly kit: GlowKit;
  /** How many of each actor's beats have come (set by the director every frame, seeks included). */
  beats: number[] = [];
  private live: Live[] = [];
  private tmpQ = new THREE.Quaternion();

  constructor(fx: FX, private factories: Record<string, Factory>) {
    const u = fx.material.uniforms;
    this.kit = new GlowKit({ uDepth: u.uDepth, uRes: u.uRes, uInvProj: u.uInvProj });
    this.root.name = "stage"; this.glowRoot.name = "stage-glow";
  }

  place(center: THREE.Vector3) { this.root.position.copy(center); this.glowRoot.position.copy(center); }

  /** A new song: the old actors start to leave, the new ones are built and start to rise. */
  set(spec: [string, Opts?][], seed: number) {
    for (const l of this.live) l.leaving = true;
    const rnd = rng(seed);
    this.beats = spec.map(() => 0);
    spec.forEach(([kind, opts], slot) => {
      const f = this.factories[kind];
      if (!f) { console.warn(`stage: no actor "${kind}"`); return; }
      const actor = f(opts ?? {}, rnd, this.kit);
      actor.group.visible = false;
      this.root.add(actor.group);
      if (actor.glow) { actor.glow.visible = false; this.glowRoot.add(actor.glow); }
      this.live.push({ actor, a: 0, leaving: false, slot, beats: 0 });
    });
  }

  get kinds() { return this.live.filter((l) => !l.leaving).length; }

  update(k: StageCtx, camera: THREE.Camera) {
    camera.getWorldQuaternion(this.tmpQ);
    for (let i = this.live.length - 1; i >= 0; i--) {
      const l = this.live[i];
      const want = l.leaving ? 0 : k.rise > 0.6 && !k.hold ? 1 : 0;
      // entrances take ~3.5 s (a tide), exits ~2.2 s
      l.a = want > l.a ? Math.min(want, l.a + k.dt / 3.5) : Math.max(want, l.a - k.dt / 2.2);
      if (!l.leaving) l.beats = this.beats[l.slot] ?? 0;
      const g = l.actor.group, gl = l.actor.glow;
      if (l.leaving && l.a <= 0) {
        this.root.remove(g); disposeTree(g);
        if (gl) { this.glowRoot.remove(gl); disposeTree(gl); }
        this.live.splice(i, 1);
        continue;
      }
      const on = l.a > 0.001;
      g.visible = on; if (gl) gl.visible = on;
      if (!on) continue;
      const e = smooth(l.a);
      const s = l.actor.s ?? 1;
      g.scale.setScalar(s);
      g.position.y = (l.actor.own ? 0 : -(1 - e) * (l.actor.h * s + 0.015)) + k.y * (1 - s);
      if (gl) { gl.scale.setScalar(s); gl.position.y = g.position.y; }
      l.actor.update(k, e, l.beats);
      if (gl) gl.traverse((c) => { if (c.userData.billboard) { c.quaternion.copy(this.tmpQ); if (c.parent) c.quaternion.premultiply(c.parent.getWorldQuaternion(new THREE.Quaternion()).invert()); } });
    }
  }

  clear() {
    for (const l of this.live) { this.root.remove(l.actor.group); disposeTree(l.actor.group); if (l.actor.glow) { this.glowRoot.remove(l.actor.glow); disposeTree(l.actor.glow); } }
    this.live = [];
  }
}
