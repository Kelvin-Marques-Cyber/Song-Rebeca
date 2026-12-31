/**
 * The ocean column on the record: owns the ray-marched water material (shaders/ocean.frag.glsl),
 * its bounding mesh, the label island that rises with the water, splash ripples, and the
 * per-track sky / deep-layer textures drawn on canvases.
 */
import * as THREE from "three";
import frag from "../shaders/ocean.frag.glsl?raw";
import type { Quality } from "../quality";

const vert = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

export const OCEAN = { R: 0.146, H: 0.072, islandR: 0.05 };

export class Ocean {
  readonly scene = new THREE.Scene();       // drawn after the opaque copy
  readonly material: THREE.ShaderMaterial;
  readonly mesh: THREE.Mesh;
  readonly island: THREE.Mesh;
  readonly skyCanvas = document.createElement("canvas");
  readonly deepCanvas = document.createElement("canvas");
  readonly skyTex: THREE.CanvasTexture;
  readonly deepTex: THREE.CanvasTexture;
  private ripples: THREE.Vector4[] = [];
  private rippleIdx = 0;
  /** world position of the record centre (top of the vinyl). */
  readonly center = new THREE.Vector3();

  constructor(q: Quality) {
    this.skyCanvas.width = 1024; this.skyCanvas.height = 256;
    this.deepCanvas.width = 1024; this.deepCanvas.height = 1024;
    this.skyTex = new THREE.CanvasTexture(this.skyCanvas);
    this.skyTex.colorSpace = THREE.SRGBColorSpace; this.skyTex.wrapS = THREE.RepeatWrapping;
    this.deepTex = new THREE.CanvasTexture(this.deepCanvas);
    this.deepTex.colorSpace = THREE.SRGBColorSpace;
    for (let i = 0; i < 16; i++) this.ripples.push(new THREE.Vector4(0, 0, -100, 0));
    const c = (h: string) => new THREE.Color(h);
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: import.meta.env.DEV && /[?&]metalpow\b/.test(location.search) ? metalPow(frag) : frag,
      defines: { WATER_STEPS: q.waterSteps, SHAFT_STEPS: q.shafts },
      depthTest: false, depthWrite: false, transparent: false,
      uniforms: {
        uSceneColor: { value: null }, uSceneDepth: { value: null }, uSkyTex: { value: this.skyTex }, uDeepTex: { value: this.deepTex },
        uRes: { value: new THREE.Vector2(1, 1) }, uInvProj: { value: new THREE.Matrix4() }, uViewProj: { value: new THREE.Matrix4() },
        uCamPos: { value: new THREE.Vector3() }, uCenter: { value: this.center },
        uR: { value: OCEAN.R }, uLevel: { value: 0 }, uRise: { value: 0 }, uPortal: { value: 0 }, uTime: { value: 0 }, uIslandR: { value: OCEAN.islandR },
        uWaveAmp: { value: 0.0035 }, uWaveFreq: { value: 26 }, uChop: { value: 3.2 }, uWaveSpeed: { value: 0.55 }, uSwirl: { value: 0.12 }, uMirror: { value: 0 },
        uRain: { value: 0 }, uBio: { value: 0 }, uFoamAmt: { value: 0.6 }, uCaustics: { value: 1 }, uShafts: { value: 1 }, uSkyMix: { value: 0.55 }, uFlash: { value: 0 }, uScarlet: { value: 0 },
        uSwimA: { value: new THREE.Vector4() }, uSwimB: { value: new THREE.Vector4(0, 0.098, 0, 0) },
        uRipples: { value: this.ripples },
        uLampPos: { value: new THREE.Vector3() }, uLampCol: { value: c("#ffb36b").multiplyScalar(1.2) },
        uTvPos: { value: new THREE.Vector3() }, uTvCol: { value: c("#7fa0ff").multiplyScalar(0.3) },
        uDeep: { value: c("#05303a") }, uShallow: { value: c("#1b6a70") }, uFoam: { value: c("#e9f1ee") }, uAbyss: { value: c("#020a12") },
        uScatter: { value: c("#3fa3a0") }, uBioCol: { value: c("#5ff2e0") }, uAbsorb: { value: new THREE.Vector3(22, 7.5, 5) },
        uLayers: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
        uLayerTint: { value: [c("#ffffff"), c("#ffffff"), c("#ffffff"), c("#ffffff")] },
        uBass: { value: 0 }, uHigh: { value: 0 }, uEnergy: { value: 0 },
      },
    });
    const g = new THREE.CylinderGeometry(OCEAN.R * 1.03, OCEAN.R * 1.03, 1, 96, 1, false);
    g.translate(0, 0.5, 0);
    this.mesh = new THREE.Mesh(g, this.material);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
    // the label island: a short column whose top is the record label (it rides the spinner)
    const islandMat = new THREE.MeshPhysicalMaterial({ color: 0x07090a, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 });
    this.island = new THREE.Mesh(new THREE.CylinderGeometry(OCEAN.islandR, OCEAN.islandR * 1.02, 1, 96, 1, true), islandMat);
    this.island.castShadow = true;
  }

  setQuality(q: Quality) {
    this.material.defines.WATER_STEPS = q.waterSteps;
    this.material.defines.SHAFT_STEPS = q.shafts;
    this.material.needsUpdate = true;
  }

  /** Place the column on the record (world centre of the vinyl top). */
  place(center: THREE.Vector3) {
    this.center.copy(center);
    this.mesh.position.copy(center);
  }

  /** Splash ripple at column-local xz. */
  /**
   * The water's own height at a column-local point, the same sea the shader draws (its first two
   * octaves: what a floating thing feels; the finest chop is too small to move it).
   */
  heightAt(x: number, z: number, oct = 2): number {
    const u = this.material.uniforms;
    const amp0 = u.uWaveAmp.value as number, level = u.uLevel.value as number;
    const amp = amp0 * (1 - (u.uMirror.value as number) * 0.92) * Math.min(1, Math.max(0, level / (amp0 * 1.6 + 0.0001)));
    return level + amp * seaWaves(x, z, u.uTime.value as number, u.uWaveFreq.value as number, u.uChop.value as number,
      u.uWaveSpeed.value as number, u.uSwirl.value as number, oct);
  }

  ripple(x: number, z: number, t: number, amp = 0.0012) {
    const r = this.ripples[this.rippleIdx];
    r.set(x, z, t, amp);
    this.rippleIdx = (this.rippleIdx + 1) % this.ripples.length;
  }

  /** Called every frame before rendering the water pass. */
  frame(camera: THREE.PerspectiveCamera, sceneColor: THREE.Texture, sceneDepth: THREE.Texture, w: number, h: number, t: number) {
    const u = this.material.uniforms;
    u.uSceneColor.value = sceneColor;
    u.uSceneDepth.value = sceneDepth;
    u.uRes.value.set(w, h);
    u.uInvProj.value.copy(camera.projectionMatrixInverse);
    u.uViewProj.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    u.uCamPos.value.setFromMatrixPosition(camera.matrixWorld);
    u.uTime.value = t;
    const level = u.uLevel.value as number;
    this.mesh.scale.set(1, Math.max(0.002, level + (u.uWaveAmp.value as number) * 1.4 + 0.006), 1);
    this.mesh.visible = (u.uRise.value as number) > 0.0005;
  }

  get uniforms() { return this.material.uniforms; }
}

// ---------------------------------------------------------------- the shader's waves, on the cpu
// A line-for-line port of waves() in ocean.frag.glsl (GLSL mat2 is column-major).
const fract = (v: number) => v - Math.floor(v);
function hash12(px: number, py: number) {
  let x = fract(px * 0.1031), y = fract(py * 0.1031), z = x;
  const d = x * (y + 33.33) + y * (z + 33.33) + z * (x + 33.33);
  x += d; y += d; z += d;
  return fract((x + y) * z);
}
function vnoise(px: number, py: number) {
  const ix = Math.floor(px), iy = Math.floor(py), fx = px - ix, fy = py - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash12(ix, iy), b = hash12(ix + 1, iy), c = hash12(ix, iy + 1), d = hash12(ix + 1, iy + 1);
  return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uy;
}
function seaOctave(ux: number, uy: number, choppy: number) {
  const n = vnoise(ux, uy); ux += n; uy += n;
  let wx = 1 - Math.abs(Math.sin(ux)), wy = 1 - Math.abs(Math.sin(uy));
  const sx = Math.abs(Math.cos(ux)), sy = Math.abs(Math.cos(uy));
  wx += (sx - wx) * wx; wy += (sy - wy) * wy;
  return Math.pow(1 - Math.pow(wx * wy, 0.65), choppy);
}
export function seaWaves(px: number, pz: number, time: number, freq: number, chop: number, speed: number, swirl: number, oct: number) {
  const a = time * swirl, ca = Math.cos(a), sa = Math.sin(a);
  let ux = (ca * px + sa * pz) * freq * 0.75, uy = (-sa * px + ca * pz) * freq;
  let amp = 1, ch = chop, h = 0, w = 0;
  const t = time * speed;
  for (let i = 0; i < oct; i++) {
    const d = seaOctave(ux + t, uy + t, ch) + seaOctave(ux - t, uy - t, ch);
    h += d * amp; w += amp * 2;
    const nx = 1.6 * ux - 1.2 * uy, ny = 1.2 * ux + 1.6 * uy; ux = nx; uy = ny;
    amp *= 0.24; ch += (1 - ch) * 0.2;
  }
  return (h / w) * 2 - 1;
}

/**
 * Dev-only check (?metalpow): pow() behaves as on Apple GPUs (NaN for a negative base), and any NaN
 * that reaches the water's output is painted magenta instead of hidden, so it shows on a desktop.
 */
function metalPow(src: string): string {
  const head = `
float _mpow(float a, float b) { return a < 0.0 ? intBitsToFloat(0x7fc00000) : pow(a, b); }
vec2 _mpow(vec2 a, vec2 b) { return vec2(_mpow(a.x, b.x), _mpow(a.y, b.y)); }
vec3 _mpow(vec3 a, vec3 b) { return vec3(_mpow(a.x, b.x), _mpow(a.y, b.y), _mpow(a.z, b.z)); }
#define pow(a, b) _mpow(a, b)
`;
  const guard = "if (any(isnan(col))) col = base;";
  if (!src.includes(guard)) throw new Error("metalpow: NaN guard not found in ocean.frag.glsl");
  return head + src.replace(guard, "if (any(isnan(col))) col = vec3(24.0, 0.0, 24.0);");
}
