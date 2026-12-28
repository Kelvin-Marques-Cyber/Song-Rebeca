/**
 * The turntable from the reference image: walnut plinth with lacquer, thick brass platter rim,
 * black vinyl with grooves and anisotropic sheen, teal label, brass spindle, knurled brass knobs,
 * amber LED, chrome lever, and a brass tonearm that tracks the playback position.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RecordLabel, knurl, woodTextures } from "./textures";

export const TT = {
  plinthW: 0.5, plinthD: 0.42, plinthH: 0.075,
  platterR: 0.156, platterH: 0.022,
  vinylR: 0.150, vinylH: 0.0018,
  labelR: 0.052,
  get top() { return this.plinthH; },
  get platterTop() { return this.plinthH + this.platterH; },
  get vinylTop() { return this.plinthH + this.platterH + this.vinylH; },
};

/** Uniforms shared with the vinyl shader (the record turning into water). */
export const vinylUniforms = {
  uTime: { value: 0 },
  uGlint: { value: 0 },      // 0..1 light particles between the grooves
  uLiquid: { value: 0 },     // 0..1 the surface becomes liquid
  uDeep: { value: new THREE.Color("#0b3a44") },
  uSpin: { value: 0 },       // current platter angle (rad), keeps sparkles fixed to the grooves
  uLevel: { value: 0 },      // audio level 0..1
  uCenter: { value: new THREE.Vector2(0, 0) }, // world xz of the record centre
};

function anisotropyField(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const u = (i + 0.5) / size - 0.5, v = (j + 0.5) / size - 0.5;
    const r = Math.hypot(u, v) || 1e-4;
    const tx = -v / r, ty = u / r;          // tangent of the groove circle in UV space
    const p = (j * size + i) * 4;
    data[p] = (tx * 0.5 + 0.5) * 255; data[p + 1] = (ty * 0.5 + 0.5) * 255;
    data[p + 2] = r > 0.17 && r < 0.5 ? 255 : 0; data[p + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.needsUpdate = true; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true;
  return t;
}

function vinylMaterial() {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x070708, roughness: 0.34, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12,
    anisotropy: 0.92, anisotropyMap: anisotropyField(), envMapIntensity: 1.2,
  });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, vinylUniforms);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vDisc;\nvarying vec3 vWP;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvDisc = uv - 0.5;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec2 vDisc;
varying vec3 vWP;
uniform vec2 uCenter;
uniform float uTime, uGlint, uLiquid, uSpin, uLevel;
uniform vec3 uDeep;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
{
  vec2 dw = vWP.xz - uCenter;                    // world radial direction (the disc spins)
  float r = length(dw) / ${TT.vinylR.toFixed(4)};  // 0 centre .. 1 edge of the vinyl
  vec2 dir = dw / max(length(dw), 1e-5);
  // fine grooves (faded by their screen frequency so they never moire), track gaps, run-out
  float f = r * 760.0;
  float aa = clamp(1.0 - fwidth(f) * 1.6, 0.0, 1.0);
  float g = sin(f * 6.2831) * aa * 0.22;
  float band = r > 0.347 && r < 0.985 ? 1.0 : 0.0;
  float gaps = 0.0;
  for (int k = 0; k < 5; k++) { float gr = 0.47 + float(k) * 0.105; gaps += smoothstep(0.006, 0.0, abs(r - gr)); }
  g *= band * (1.0 - gaps);
  // the record becoming liquid: slow concentric swell plus small chaotic ripples
  float t = uTime;
  float sw = sin(r * 48.0 - t * 2.4) * 0.5 + sin(r * 121.0 + t * 3.7 + atan(dir.y, dir.x) * 3.0) * 0.25;
  vec2 rip = dir * (g + sw * uLiquid * 0.55);
  vec3 pert = (viewMatrix * vec4(rip.x, 0.0, rip.y, 0.0)).xyz;
  normal = normalize(normal + pert);
}`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
{
  float r = length(vDisc) * 2.0;
  float ang = atan(vDisc.y, vDisc.x);            // local: the sparkles turn with the record
  // light particles nested in the grooves: one candidate per groove ring and angular cell
  float ring = floor(r * 260.0);
  float cells = 90.0 + ring * 0.6;
  float cell = floor((ang / 6.2831 + 0.5) * cells);
  float h = h21(vec2(ring, cell));
  float tw = sin(uTime * (1.5 + h * 3.0) + h * 40.0) * 0.5 + 0.5;
  float inBand = step(0.36, r) * step(r, 0.98);
  float spark = step(1.0 - 0.06 * uGlint, h) * pow(tw, 6.0) * inBand;
  vec2 cellUv = vec2(fract(r * 260.0), fract((ang / 6.2831 + 0.5) * cells));
  spark *= smoothstep(0.5, 0.0, length(cellUv - 0.5));
  totalEmissiveRadiance += vec3(1.0, 0.82, 0.5) * spark * uGlint * (3.5 + uLevel * 4.0);
  totalEmissiveRadiance += uDeep * uLiquid * (0.35 + 0.25 * sin(r * 30.0 - uTime));
}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, uDeep * 0.6, uLiquid * 0.85);`);
  };
  return m;
}

export class Turntable {
  readonly group = new THREE.Group();
  readonly spinner = new THREE.Group();   // platter + vinyl + label rotate together
  readonly label = new RecordLabel(512);
  readonly arm = new THREE.Group();       // yaw around the pivot
  readonly armLift = new THREE.Group();   // pitch (cueing)
  readonly led: THREE.Mesh;
  readonly vinyl: THREE.Mesh;
  readonly labelMesh: THREE.Mesh;
  private spindleParts: THREE.Mesh[] = [];
  /** world-independent local height of the record surface */
  readonly recordY = TT.vinylTop + 0.002;
  private ledMat: THREE.MeshStandardMaterial;
  /** stylus geometry */
  readonly pivot = new THREE.Vector2(0.205, -0.138);
  readonly armLen = 0.236;
  private yaw = 0; private lift = 1; private spinSpeed = 0; private angle = 0;
  /** 0..1 tonearm target: 0 = rest, 1 = over the record. */
  armEngaged = 0;
  /** groove radius the stylus should sit on (m). */
  grooveR = 0.146;
  motorOn = false;

  constructor(envIntensity = 1) {
    const { map, roughnessMap } = woodTextures({ seed: 3, dark: [38, 15, 8], light: [104, 52, 28], rings: 7 });
    const walnut = new THREE.MeshPhysicalMaterial({
      map, roughnessMap, roughness: 0.55, clearcoat: 0.8, clearcoatRoughness: 0.16, envMapIntensity: envIntensity,
    });
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xc49a5c, metalness: 1, roughness: 0.22, envMapIntensity: 1.4 });
    const brushed = new THREE.MeshPhysicalMaterial({
      color: 0xc9a062, metalness: 1, roughness: 0.3, anisotropy: 0.7, envMapIntensity: 1.5,
    });
    const knurlMap = knurl(); knurlMap.repeat.set(6, 1);
    const knobMat = new THREE.MeshPhysicalMaterial({ color: 0xc9a062, metalness: 1, roughness: 0.3, bumpMap: knurlMap, bumpScale: 1.5 });
    const chrome = new THREE.MeshPhysicalMaterial({ color: 0xd8d8dc, metalness: 1, roughness: 0.12 });
    const black = new THREE.MeshPhysicalMaterial({ color: 0x0a0909, roughness: 0.6 });

    // plinth: body + raised top frame that catches a highlight on its chamfer
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(TT.plinthW, TT.plinthH, TT.plinthD, 4, 0.007), walnut);
    plinth.position.y = TT.plinthH / 2;
    plinth.castShadow = plinth.receiveShadow = true;
    this.group.add(plinth);
    const frameMat = walnut.clone(); frameMat.clearcoat = 1;
    const frame = new THREE.Mesh(new RoundedBoxGeometry(TT.plinthW - 0.012, 0.004, TT.plinthD - 0.012, 2, 0.0018), frameMat);
    frame.position.y = TT.plinthH + 0.0005; frame.receiveShadow = true;
    this.group.add(frame);
    // brass feet
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.012, 32), brass);
      f.position.set(sx * (TT.plinthW / 2 - 0.05), -0.004, sz * (TT.plinthD / 2 - 0.05));
      f.castShadow = true; this.group.add(f);
    }
    // platter (thick brushed brass rim with a bevel) + rubber mat
    const platter = new THREE.Mesh(new THREE.CylinderGeometry(TT.platterR, TT.platterR - 0.002, TT.platterH, 160, 1), brushed);
    platter.position.y = TT.plinthH + TT.platterH / 2 + 0.002;
    platter.castShadow = platter.receiveShadow = true;
    this.spinner.add(platter);
    const bevel = new THREE.Mesh(new THREE.TorusGeometry(TT.platterR - 0.001, 0.0016, 10, 160), brass);
    bevel.rotation.x = Math.PI / 2; bevel.position.y = TT.platterTop + 0.0015;
    this.spinner.add(bevel);
    // vinyl: edge + grooved top
    const edge = new THREE.Mesh(new THREE.CylinderGeometry(TT.vinylR, TT.vinylR, TT.vinylH, 160, 1, true),
      new THREE.MeshPhysicalMaterial({ color: 0x050505, roughness: 0.25, clearcoat: 1 }));
    edge.position.y = TT.platterTop + 0.002 + TT.vinylH / 2;
    this.spinner.add(edge);
    this.vinyl = new THREE.Mesh(new THREE.CircleGeometry(TT.vinylR, 200), vinylMaterial());
    this.vinyl.rotation.x = -Math.PI / 2;
    this.vinyl.position.y = TT.vinylTop + 0.002;
    this.vinyl.receiveShadow = true;
    this.spinner.add(this.vinyl);
    // label
    this.label.draw("Entre Mares", 1);
    const labelMesh = new THREE.Mesh(new THREE.CircleGeometry(TT.labelR, 96),
      new THREE.MeshPhysicalMaterial({ map: this.label.texture, roughness: 0.65, clearcoat: 0.2 }));
    labelMesh.rotation.x = -Math.PI / 2; labelMesh.position.y = TT.vinylTop + 0.0024;
    labelMesh.receiveShadow = true;
    this.labelMesh = labelMesh;
    this.spinner.add(labelMesh);
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.0034, 0.0036, 0.014, 24), brass);
    spindle.position.y = TT.vinylTop + 0.009; spindle.castShadow = true;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass);
    cap.position.y = TT.vinylTop + 0.016;
    this.spinner.add(spindle, cap);
    this.spindleParts = [spindle, cap];
    this.group.add(this.spinner);

    // knurled knobs front left/right and the amber LED, as in the reference
    for (const sx of [-1, 1]) {
      const k = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.022, 0.024, 48), knobMat);
      body.position.y = 0.012;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.021, 0.003, 48), brass);
      top.position.y = 0.0255;
      k.add(body, top); k.position.set(sx * 0.208, TT.plinthH, 0.165);
      body.castShadow = true;
      this.group.add(k);
    }
    this.ledMat = new THREE.MeshStandardMaterial({ color: 0x331a00, emissive: 0xff9a2a, emissiveIntensity: 2.4 });
    this.led = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 16, 8), this.ledMat);
    this.led.position.set(0.172, TT.plinthH + 0.001, 0.17);
    this.group.add(this.led);
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0065, 0.02, 24), chrome);
    lever.position.set(0.215, TT.plinthH + 0.01, -0.175); lever.castShadow = true;
    const leverTop = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 16, 12), chrome);
    leverTop.position.set(0.215, TT.plinthH + 0.021, -0.175);
    this.group.add(lever, leverTop);

    // tonearm: pedestal, gimbal, straight arm, headshell with cartridge, counterweight, rest post
    const base = new THREE.Group();
    base.position.set(this.pivot.x, TT.plinthH, this.pivot.y);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.027, 0.012, 48), brushed);
    ped.position.y = 0.006; ped.castShadow = true;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.01, 0.03, 24), brass);
    col.position.y = 0.026; col.castShadow = true;
    base.add(ped, col);
    this.group.add(base);
    this.arm.position.set(this.pivot.x, TT.plinthH + 0.041, this.pivot.y);
    this.arm.add(this.armLift);
    const gimbal = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.002, 12, 32), brass);
    gimbal.rotation.y = Math.PI / 2;
    this.armLift.add(gimbal);
    const tubeLen = this.armLen - 0.03;
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.0032, 0.0034, tubeLen, 20), chrome);
    tube.rotation.z = Math.PI / 2; tube.position.x = tubeLen / 2; tube.castShadow = true;
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.028, 32), brushed);
    weight.rotation.z = Math.PI / 2; weight.position.x = -0.03; weight.castShadow = true;
    const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.03, 12), chrome);
    stub.rotation.z = Math.PI / 2; stub.position.x = -0.012;
    // headshell angled ~22° (offset) with cartridge and stylus pointing down
    const head = new THREE.Group();
    head.position.x = tubeLen; head.rotation.y = 0.38;
    const shell = new THREE.Mesh(new RoundedBoxGeometry(0.036, 0.004, 0.017, 2, 0.0015), brushed);
    shell.position.set(0.016, -0.002, 0);
    const cart = new THREE.Mesh(new RoundedBoxGeometry(0.018, 0.011, 0.013, 2, 0.002), black);
    cart.position.set(0.02, -0.0095, 0);
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.014, 8), brass);
    finger.rotation.x = Math.PI / 2; finger.position.set(0.006, -0.001, 0.012);
    shell.castShadow = cart.castShadow = true;
    head.add(shell, cart, finger);
    this.armLift.add(tube, weight, stub, head);
    this.group.add(this.arm);
    const rest = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.004, 0.032, 16), brass);
    rest.position.set(0.218, TT.plinthH + 0.016, 0.095); rest.castShadow = true;
    const cradle = new THREE.Mesh(new THREE.TorusGeometry(0.005, 0.0013, 8, 16, Math.PI), black);
    cradle.position.set(0.218, TT.plinthH + 0.034, 0.095); cradle.rotation.y = Math.PI / 2;
    this.group.add(rest, cradle);
    this.yaw = this.restYaw();
    this.applyArm();
  }

  /** Arm yaw (rad, around +y) whose stylus sits on groove radius r. */
  private yawForRadius(r: number) {
    const { x: px, y: pz } = this.pivot;
    const d = Math.hypot(px, pz), L = this.armLen;
    const K = (r * r - d * d - L * L) / (2 * L);
    const phi = Math.atan2(pz, px);
    const a = phi - Math.acos(Math.max(-1, Math.min(1, K / d)));   // the root that swings in from the right
    return -a;
  }
  private restYaw() { return -Math.atan2(0.095 - this.pivot.y, 0.218 - this.pivot.x) - 0.02; }

  private applyArm() {
    this.arm.rotation.y = this.yaw;
    this.armLift.rotation.z = 0.055 * this.lift; // positive = stylus up
  }

  /** Stylus tip position in turntable local space. */
  stylus(out = new THREE.Vector3()) {
    const a = -this.yaw;
    return out.set(this.pivot.x + Math.cos(a) * this.armLen, TT.vinylTop, this.pivot.y + Math.sin(a) * this.armLen);
  }

  get spinning() { return this.spinSpeed; }
  get platterAngle() { return this.angle; }

  update(dt: number, time: number) {
    // motor: 33⅓ rpm, spins up/down like a heavy platter
    const target = this.motorOn ? (33.333 / 60) * Math.PI * 2 : 0;
    this.spinSpeed += (target - this.spinSpeed) * Math.min(1, dt * (this.motorOn ? 1.6 : 0.9));
    this.angle -= this.spinSpeed * dt;          // clockwise seen from above
    this.spinner.rotation.y = this.angle;
    vinylUniforms.uSpin.value = -this.angle;
    vinylUniforms.uTime.value = time;
    // tonearm: swing first, lower after it arrives; lift before returning
    const engaged = this.armEngaged > 0.5;
    const targetYaw = engaged ? this.yawForRadius(this.grooveR) : this.restYaw();
    const yawErr = targetYaw - this.yaw;
    const lifted = !engaged || Math.abs(yawErr) > 0.01;
    this.lift += ((lifted ? 1 : 0) - this.lift) * Math.min(1, dt * (lifted ? 6 : 2.2));
    if (this.lift > 0.85 || !engaged) this.yaw += yawErr * Math.min(1, dt * 1.8);
    else this.yaw += yawErr * Math.min(1, dt * 4); // tracking the groove
    this.applyArm();
    this.ledMat.emissiveIntensity = this.motorOn ? 2.6 : 0.5;
  }

  /** Raise the label (and the spindle with it) as the island in the middle of the sea. */
  setIsland(h: number) {
    this.labelMesh.position.y = TT.vinylTop + 0.0024 + h;
    this.spindleParts[0].position.y = TT.vinylTop + 0.009 + h;
    this.spindleParts[1].position.y = TT.vinylTop + 0.016 + h;
  }

  /** True while the stylus is resting in the groove (sound may play). */
  get stylusDown() { return this.armEngaged > 0.5 && this.lift < 0.08; }
}
