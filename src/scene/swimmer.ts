/**
 * The swimmer: an articulated, skinned figure (adult woman, tan skin, athletic swimmer build,
 * red racing suit with dark side panels, navy cap, goggles) swimming front crawl.
 *
 * Arms are driven by a two-bone IK solver following the hand path of a real crawl stroke
 * (entry, extension, high-elbow catch, S-pull, push past the hip, exit, high-elbow recovery),
 * with the elbow pole changing through the cycle. The body rolls toward the pulling arm, the
 * head turns to breathe every third stroke (bilateral), legs do a six-beat flutter kick.
 * Units: body metres (1.70 m woman); the figure is scaled into the turntable world.
 */
import * as THREE from "three";

type W = [number, number][]; // [bone index, weight]

const B = { root: 0, spine: 1, chest: 2, neck: 3, head: 4, uaR: 5, faR: 6, hR: 7, uaL: 8, faL: 9, hL: 10, thR: 11, shR: 12, ftR: 13, thL: 14, shL: 15, ftL: 16 };
const L1 = 0.29, L2 = 0.25;   // upper arm, forearm
const SHOULDER = new THREE.Vector3(0.19, 0.012, 0.44); // chest-local (x mirrored per side), relative to the chest bone origin at z=0.30

const SKIN = new THREE.Color("#a36d49");
const SUIT = new THREE.Color("#e0101c");   // racing red: stays red under the amber lamp and through the water
const PANEL = new THREE.Color("#17161d");
const CAP = new THREE.Color("#18233f");

interface Builder { pos: number[]; nor: number[]; col: number[]; idx: number[]; si: number[]; sw: number[] }

function pushVert(b: Builder, p: THREE.Vector3, c: THREE.Color, w: W) {
  b.pos.push(p.x, p.y, p.z); b.nor.push(0, 0, 0); b.col.push(c.r, c.g, c.b);
  const ws = [...w].sort((a, c2) => c2[1] - a[1]).slice(0, 4);
  while (ws.length < 4) ws.push([0, 0]);
  const tot = ws.reduce((s, x) => s + x[1], 0) || 1;
  for (const [i, v] of ws) { b.si.push(i); b.sw.push(v / tot); }
}

/**
 * Loft a tube along the segment a->b. Sections: t (0..1), rx (side), ry (up), weights, colour fn.
 * The cross-section frame: dir = b-a, up = upHint orthogonalised, side = up x dir.
 */
function loft(b: Builder, a: THREE.Vector3, bb: THREE.Vector3, upHint: THREE.Vector3, secs: { t: number; rx: number; ry: number; w: W; dy?: number }[],
  color: (p: THREE.Vector3, ang: number, t: number) => THREE.Color, seg = 18, capStart = true, capEnd = true) {
  const dir = bb.clone().sub(a); const len = dir.length(); dir.normalize();
  const up = upHint.clone().sub(dir.clone().multiplyScalar(upHint.dot(dir))).normalize();
  const side = up.clone().cross(dir).normalize();
  const base = b.pos.length / 3;
  for (const s of secs) {
    const c = a.clone().addScaledVector(dir, s.t * len).addScaledVector(up, s.dy ?? 0);
    for (let k = 0; k < seg; k++) {
      const ang = (k / seg) * Math.PI * 2;
      const p = c.clone().addScaledVector(side, Math.cos(ang) * s.rx).addScaledVector(up, Math.sin(ang) * s.ry);
      pushVert(b, p, color(p, ang, s.t), s.w);
    }
  }
  for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < seg; k++) {
    const a0 = base + i * seg + k, a1 = base + i * seg + ((k + 1) % seg);
    const b0 = a0 + seg, b1 = a1 + seg;
    b.idx.push(a0, b0, a1, a1, b0, b1);
  }
  const capAt = (si: number, flip: boolean) => {
    const s = secs[si];
    const c = a.clone().addScaledVector(dir, s.t * len + (flip ? 1 : -1) * Math.min(s.rx, s.ry) * 0.6).addScaledVector(up, s.dy ?? 0);
    const ci = b.pos.length / 3;
    pushVert(b, c, color(c, 0, s.t), s.w);
    for (let k = 0; k < seg; k++) {
      const v0 = base + si * seg + k, v1 = base + si * seg + ((k + 1) % seg);
      if (flip) b.idx.push(v0, v1, ci); else b.idx.push(v1, v0, ci);
    }
  };
  if (capStart) capAt(0, false);
  if (capEnd) capAt(secs.length - 1, true);
}

/** Ellipsoid skinned to one bone. */
function ellipsoid(b: Builder, c: THREE.Vector3, r: THREE.Vector3, w: W, color: (p: THREE.Vector3, n: THREE.Vector3) => THREE.Color, ws = 20, hs = 14) {
  const base = b.pos.length / 3;
  for (let j = 0; j <= hs; j++) {
    const v = j / hs, phi = v * Math.PI;
    for (let i = 0; i <= ws; i++) {
      const u = i / ws, th = u * Math.PI * 2;
      const n = new THREE.Vector3(Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi));
      const p = new THREE.Vector3(c.x + n.x * r.x, c.y + n.y * r.y, c.z + n.z * r.z);
      pushVert(b, p, color(p, n), w);
    }
  }
  for (let j = 0; j < hs; j++) for (let i = 0; i < ws; i++) {
    const a0 = base + j * (ws + 1) + i, a1 = a0 + 1, b0 = a0 + ws + 1, b1 = b0 + 1;
    b.idx.push(a0, b0, a1, a1, b0, b1);
  }
}

function buildGeometry() {
  const b: Builder = { pos: [], nor: [], col: [], idx: [], si: [], sw: [] };
  const Y = new THREE.Vector3(0, 1, 0);
  // torso: hips -> neck, suit with dark side panels, scoop back, straps
  const torsoSecs: { z: number; rx: number; ry: number; w: W; dy?: number }[] = [
    { z: -0.13, rx: 0.12, ry: 0.085, w: [[B.root, 1]] },
    { z: -0.07, rx: 0.165, ry: 0.105, w: [[B.root, 1]], dy: 0.005 },
    { z: 0.02, rx: 0.172, ry: 0.1, w: [[B.root, 1]] },
    { z: 0.11, rx: 0.148, ry: 0.092, w: [[B.root, 0.6], [B.spine, 0.4]] },
    { z: 0.2, rx: 0.13, ry: 0.088, w: [[B.spine, 1]] },
    { z: 0.28, rx: 0.142, ry: 0.098, w: [[B.spine, 0.5], [B.chest, 0.5]] },
    { z: 0.35, rx: 0.158, ry: 0.108, w: [[B.chest, 1]], dy: -0.006 },
    { z: 0.42, rx: 0.175, ry: 0.1, w: [[B.chest, 1]] },
    { z: 0.47, rx: 0.16, ry: 0.085, w: [[B.chest, 1]] },
    { z: 0.51, rx: 0.09, ry: 0.06, w: [[B.chest, 0.5], [B.neck, 0.5]] },
    { z: 0.56, rx: 0.052, ry: 0.052, w: [[B.neck, 1]] },
  ];
  const zs = torsoSecs.map((s) => s.z), z0 = zs[0], z1 = zs[zs.length - 1];
  loft(b, new THREE.Vector3(0, 0, z0), new THREE.Vector3(0, 0, z1), Y,
    torsoSecs.map((s) => ({ t: (s.z - z0) / (z1 - z0), rx: s.rx, ry: s.ry, w: s.w, dy: s.dy })),
    (p, ang) => {
      const side = Math.abs(Math.cos(ang));
      const back = Math.sin(ang) > 0;
      if (p.z > 0.5) return SKIN;
      if (p.z > 0.44) { // straps over the shoulders
        const strap = Math.abs(Math.abs(p.x) - 0.085) < 0.028;
        return strap ? (side > 0.85 ? PANEL : SUIT) : SKIN;
      }
      if (back && p.z > 0.24 && Math.abs(p.x) < 0.07) return SKIN;  // open back
      if (side > 0.86) return PANEL;                                  // dark side panels
      return SUIT;
    }, 22);
  // head (prone: long axis along +z, face toward -y), cap, nose/chin bump
  const headC = new THREE.Vector3(0, -0.005, 0.665);
  ellipsoid(b, headC, new THREE.Vector3(0.078, 0.092, 0.112), [[B.head, 1]], (p) => {
    const rel = p.clone().sub(headC);
    const capZone = rel.z > -0.035 && rel.y > -0.045 - (rel.z + 0.04) * 0.25;
    return capZone ? CAP : SKIN;
  }, 24, 16);
  ellipsoid(b, new THREE.Vector3(0, -0.075, 0.628), new THREE.Vector3(0.03, 0.03, 0.045), [[B.head, 1]], () => SKIN, 10, 8);
  // arms (rest: streamlined forward along +z from the shoulders)
  for (const s of [-1, 1]) {
    const ua = s < 0 ? B.uaR : B.uaL, fa = s < 0 ? B.faR : B.faL, hd = s < 0 ? B.hR : B.hL;
    const sh = new THREE.Vector3(SHOULDER.x * s, SHOULDER.y, SHOULDER.z);
    const el = sh.clone().add(new THREE.Vector3(0, 0, L1));
    const wr = el.clone().add(new THREE.Vector3(0, 0, L2));
    const tip = wr.clone().add(new THREE.Vector3(0, 0, 0.17));
    loft(b, sh.clone().add(new THREE.Vector3(0, 0, -0.03)), el, Y, [
      { t: 0, rx: 0.052, ry: 0.058, w: [[B.chest, 0.5], [ua, 0.5]] },
      { t: 0.15, rx: 0.056, ry: 0.055, w: [[ua, 1]] },
      { t: 0.5, rx: 0.045, ry: 0.043, w: [[ua, 1]] },
      { t: 0.92, rx: 0.036, ry: 0.034, w: [[ua, 0.7], [fa, 0.3]] },
      { t: 1, rx: 0.035, ry: 0.033, w: [[ua, 0.5], [fa, 0.5]] },
    ], () => SKIN, 14, true, false);
    loft(b, el, wr, Y, [
      { t: 0, rx: 0.035, ry: 0.033, w: [[ua, 0.5], [fa, 0.5]] },
      { t: 0.1, rx: 0.036, ry: 0.034, w: [[fa, 1]] },
      { t: 0.35, rx: 0.037, ry: 0.032, w: [[fa, 1]] },
      { t: 1, rx: 0.024, ry: 0.018, w: [[fa, 0.6], [hd, 0.4]] },
    ], () => SKIN, 14, false, false);
    loft(b, wr, tip, Y, [
      { t: 0, rx: 0.024, ry: 0.018, w: [[fa, 0.5], [hd, 0.5]] },
      { t: 0.35, rx: 0.042, ry: 0.014, w: [[hd, 1]] },
      { t: 0.8, rx: 0.036, ry: 0.011, w: [[hd, 1]] },
      { t: 1, rx: 0.018, ry: 0.008, w: [[hd, 1]] },
    ], () => SKIN, 12, false, true);
  }
  // legs (rest: extended backward along -z), high-cut suit at the hip
  for (const s of [-1, 1]) {
    const th = s < 0 ? B.thR : B.thL, sn = s < 0 ? B.shR : B.shL, ft = s < 0 ? B.ftR : B.ftL;
    const hip = new THREE.Vector3(0.09 * s, -0.005, -0.02);
    const knee = hip.clone().add(new THREE.Vector3(0, 0, -0.43));
    const ankle = knee.clone().add(new THREE.Vector3(0, 0, -0.41));
    const toe = ankle.clone().add(new THREE.Vector3(0, 0.0, -0.22));
    loft(b, hip, knee, Y, [
      { t: 0, rx: 0.083, ry: 0.085, w: [[B.root, 0.5], [th, 0.5]] },
      { t: 0.12, rx: 0.085, ry: 0.085, w: [[th, 1]] },
      { t: 0.55, rx: 0.068, ry: 0.066, w: [[th, 1]] },
      { t: 0.92, rx: 0.05, ry: 0.05, w: [[th, 0.7], [sn, 0.3]] },
      { t: 1, rx: 0.048, ry: 0.048, w: [[th, 0.5], [sn, 0.5]] },
    ], (p, ang, t) => (t < 0.06 && Math.sin(ang) > -0.2 ? (Math.abs(Math.cos(ang)) > 0.8 ? PANEL : SUIT) : SKIN), 16, true, false);
    loft(b, knee, ankle, Y, [
      { t: 0, rx: 0.048, ry: 0.048, w: [[th, 0.5], [sn, 0.5]] },
      { t: 0.25, rx: 0.052, ry: 0.058, w: [[sn, 1]], dy: 0.008 },
      { t: 0.6, rx: 0.04, ry: 0.042, w: [[sn, 1]] },
      { t: 1, rx: 0.028, ry: 0.03, w: [[sn, 0.6], [ft, 0.4]] },
    ], () => SKIN, 14, false, false);
    loft(b, ankle, toe, Y, [
      { t: 0, rx: 0.028, ry: 0.03, w: [[sn, 0.5], [ft, 0.5]] },
      { t: 0.3, rx: 0.036, ry: 0.024, w: [[ft, 1]], dy: -0.01 },
      { t: 0.75, rx: 0.04, ry: 0.016, w: [[ft, 1]], dy: -0.012 },
      { t: 1, rx: 0.022, ry: 0.01, w: [[ft, 1]], dy: -0.01 },
    ], () => SKIN, 12, false, true);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
  g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(b.si, 4));
  g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(b.sw, 4));
  g.setIndex(b.idx);
  g.computeVertexNormals();
  return g;
}

function buildSkeleton() {
  const bones: THREE.Bone[] = [];
  const mk = (parent: THREE.Bone | null, x: number, y: number, z: number) => {
    const bn = new THREE.Bone(); bn.position.set(x, y, z);
    if (parent) parent.add(bn);
    bones.push(bn); return bn;
  };
  // world (rest) positions: root 0, spine 0.12, chest 0.30, neck 0.52, head 0.60
  const root = mk(null, 0, 0, 0);
  const spine = mk(root, 0, 0, 0.12);
  const chest = mk(spine, 0, 0, 0.18);
  const neck = mk(chest, 0, 0, 0.22);
  mk(neck, 0, 0, 0.08); // head
  for (const s of [-1, 1]) {
    const ua = mk(chest, SHOULDER.x * s, SHOULDER.y, SHOULDER.z - 0.3);
    const fa = mk(ua, 0, 0, L1);
    mk(fa, 0, 0, L2);
  }
  for (const s of [-1, 1]) {
    const th = mk(root, 0.09 * s, -0.005, -0.02);
    const sn = mk(th, 0, 0, -0.43);
    mk(sn, 0, 0, -0.41);
  }
  // reorder so indices match B: root, spine, chest, neck, head, uaR, faR, hR, uaL, faL, hL, thR, shR, ftR, thL, shL, ftL
  return bones;
}

// ------------------------------------------------------------------ stroke kinematics
// Hand path relative to the shoulder in the chest frame (x outward for that side, y up, z forward).
const HAND_KEYS: [number, number, number, number][] = [
  [0.0, 0.02, -0.03, 0.43],
  [0.09, 0.04, -0.11, 0.51],
  [0.2, 0.11, -0.3, 0.36],
  [0.33, 0.0, -0.42, 0.07],
  [0.45, -0.03, -0.3, -0.24],
  [0.53, 0.05, -0.13, -0.45],
  [0.58, 0.1, 0.02, -0.44],
  [0.68, 0.21, 0.15, -0.2],
  [0.8, 0.24, 0.17, 0.1],
  [0.9, 0.14, 0.08, 0.33],
];
// Elbow pole (direction the elbow points) — high and outward while pulling and recovering.
const POLE_KEYS: [number, number, number, number][] = [
  [0.0, 0.25, 1.0, 0.0],
  [0.2, 0.75, 0.75, 0.0],
  [0.4, 0.9, 0.35, 0.0],
  [0.55, 0.7, 0.5, -0.2],
  [0.68, 0.45, 1.0, -0.3],
  [0.85, 0.35, 1.0, 0.1],
];

function periodicSample(keys: [number, number, number, number][], p: number, out: THREE.Vector3) {
  const n = keys.length;
  let i = 0;
  while (i < n - 1 && keys[i + 1][0] <= p) i++;
  const k0 = keys[(i - 1 + n) % n], k1 = keys[i], k2 = keys[(i + 1) % n], k3 = keys[(i + 2) % n];
  const t1 = k1[0], t2 = i + 1 < n ? k2[0] : k2[0] + 1;
  const u = (p - t1) / Math.max(1e-4, t2 - t1);
  const cr = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u);
  return out.set(cr(k0[1], k1[1], k2[1], k3[1]), cr(k0[2], k1[2], k2[2], k3[2]), cr(k0[3], k1[3], k2[3], k3[3]));
}

const _m = new THREE.Matrix4(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3();
function basisQuat(dir: THREE.Vector3, pole: THREE.Vector3, out: THREE.Quaternion) {
  _z.copy(dir).normalize();
  _y.copy(pole).addScaledVector(_z, -pole.dot(_z)).normalize();
  _x.crossVectors(_y, _z);
  _m.makeBasis(_x, _y, _z);
  return out.setFromRotationMatrix(_m);
}

export interface StrokeEvent { kind: "entry" | "exit" | "breath" | "kick"; side: -1 | 1; at: THREE.Vector3 }

export class Swimmer {
  readonly group = new THREE.Group();       // placed on the path
  readonly body = new THREE.Group();        // scaled body frame (prone)
  readonly mesh: THREE.SkinnedMesh;
  readonly bones: THREE.Bone[];
  readonly material: THREE.MeshPhysicalMaterial;
  cycle = 1.45;          // seconds per full stroke cycle
  phase = 0;             // 0..1 right-arm phase
  private strokes = 0;
  private lastP = 0;
  breathing = 0;
  private qa = new THREE.Quaternion(); private qb = new THREE.Quaternion();
  private tmp = new THREE.Vector3(); private pole = new THREE.Vector3();
  events: StrokeEvent[] = [];
  readonly handWorld = [new THREE.Vector3(), new THREE.Vector3()];
  readonly headWorld = new THREE.Vector3();
  readonly feetWorld = [new THREE.Vector3(), new THREE.Vector3()];
  readonly mouthWorld = new THREE.Vector3();

  constructor(shared?: { geometry: THREE.BufferGeometry; material: THREE.MeshPhysicalMaterial }) {
    const geo = shared?.geometry ?? buildGeometry();
    this.material = shared?.material ?? new THREE.MeshPhysicalMaterial({
      vertexColors: true, roughness: 0.38, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.25,
      sheen: 0.4, sheenColor: new THREE.Color("#ffd9c0"), sheenRoughness: 0.5,
    });
    this.bones = buildSkeleton();
    this.mesh = new THREE.SkinnedMesh(geo, this.material);
    this.mesh.add(this.bones[0]);
    this.mesh.bind(new THREE.Skeleton(this.bones));
    this.mesh.frustumCulled = false;
    this.body.add(this.mesh);
    // goggles: dark mirrored lenses and a thin strap, rigid on the head bone
    const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x0a0c12, metalness: 0.6, roughness: 0.08, clearcoat: 1, iridescence: 0.6 });
    const head = this.bones[B.head];
    for (const s of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), lensMat);
      lens.scale.set(0.024, 0.014, 0.017);
      lens.position.set(0.032 * s, -0.083, 0.072);
      head.add(lens);
    }
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.083, 0.0045, 6, 40), new THREE.MeshStandardMaterial({ color: 0x101018, roughness: 0.6 }));
    strap.rotation.y = Math.PI / 2; strap.position.set(0, -0.01, 0.06); strap.scale.set(1, 1.08, 1.0);
    head.add(strap);
    this.group.add(this.body);
  }

  /** A second swimmer sharing geometry and material (the mirrored "inner" swimmer). */
  twin() { return new Swimmer({ geometry: this.mesh.geometry, material: this.material }); }

  /** Pose for time t. Emits stroke events (hand entry/exit, breaths) in this.events. */
  pose(dt: number, energy = 0) {
    this.events.length = 0;
    const prev = this.phase;
    this.phase = (this.phase + dt / this.cycle) % 1;
    const pr = this.phase, pl = (pr + 0.5) % 1;
    // half-cycle stroke counter for bilateral breathing every 3 strokes
    if ((prev < 0.5 && pr >= 0.5) || pr < prev) this.strokes++;
    const breatheNow = this.strokes % 3 === 0;
    const recSide: -1 | 1 = pr < 0.5 ? 1 : -1;          // the arm in recovery this half cycle
    const recP = recSide === 1 ? pl : pr;               // its phase (0.5..1)
    const bw = breatheNow ? Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (recP - 0.5) / 0.38)))) : 0;
    this.breathing += (bw * recSide - this.breathing) * Math.min(1, dt * 10);
    // body roll toward the pulling arm (right arm pulls near pr = 0.3 => right shoulder down)
    const roll = 0.68 * Math.sin(2 * Math.PI * (pr - 0.05)) * (1 + energy * 0.08);
    const bn = this.bones;
    bn[B.root].quaternion.setFromEuler(new THREE.Euler(0.02 * Math.sin(2 * Math.PI * 3 * pr), 0, roll * 0.55));
    bn[B.root].position.y = 0.01 * Math.sin(2 * Math.PI * 3 * pr + 1.0);
    bn[B.spine].quaternion.setFromEuler(new THREE.Euler(0, 0, roll * 0.2));
    bn[B.chest].quaternion.setFromEuler(new THREE.Euler(0, 0, roll * 0.25));
    // head: neutral, a little down; turns with the breath
    const headRoll = this.breathing * 0.95;
    bn[B.neck].quaternion.setFromEuler(new THREE.Euler(0.05, 0, headRoll * 0.4));
    bn[B.head].quaternion.setFromEuler(new THREE.Euler(-0.06 + Math.abs(this.breathing) * 0.08, 0, headRoll * 0.6));
    // arms (IK in the chest frame)
    this.arm(-1, pr, bn[B.uaR], bn[B.faR], bn[B.hR]);
    this.arm(1, pl, bn[B.uaL], bn[B.faL], bn[B.hL]);
    // six-beat flutter kick
    for (const s of [-1, 1] as const) {
      const ph = 2 * Math.PI * 3 * pr + (s < 0 ? 0 : Math.PI);
      const th = s < 0 ? bn[B.thR] : bn[B.thL], sn = s < 0 ? bn[B.shR] : bn[B.shL], ft = s < 0 ? bn[B.ftR] : bn[B.ftL];
      th.quaternion.setFromEuler(new THREE.Euler(0.17 * Math.sin(ph), 0, -roll * 0.15 + s * 0.02));
      sn.quaternion.setFromEuler(new THREE.Euler(0.22 + 0.24 * Math.sin(ph + 1.3), 0, 0));
      ft.quaternion.setFromEuler(new THREE.Euler(-0.18 + 0.16 * Math.sin(ph + 2.2), 0, s * 0.12));
    }
    // events: hand entries / exits
    for (const [s, p, pp] of [[-1, pr, prev], [1, pl, (prev + 0.5) % 1]] as const) {
      if (pp > 0.9 && p < 0.1) this.events.push({ kind: "entry", side: s, at: new THREE.Vector3() });
      if (pp < 0.58 && p >= 0.58) this.events.push({ kind: "exit", side: s, at: new THREE.Vector3() });
    }
    if (breatheNow && Math.abs(this.breathing) > 0.85 && this.lastP < 0.85) this.events.push({ kind: "breath", side: recSide, at: new THREE.Vector3() });
    this.lastP = Math.abs(this.breathing);
  }

  private arm(s: -1 | 1, p: number, ua: THREE.Bone, fa: THREE.Bone, hand: THREE.Bone) {
    const target = periodicSample(HAND_KEYS, p, this.tmp);
    target.x *= s;
    periodicSample(POLE_KEYS, p, this.pole); this.pole.x *= s;
    const d = Math.min(L1 + L2 - 0.005, Math.max(Math.abs(L1 - L2) + 0.02, target.length()));
    const dir = target.clone().normalize();
    const cosA = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const po = this.pole.clone().addScaledVector(dir, -this.pole.dot(dir)).normalize();
    const elbow = dir.clone().multiplyScalar(L1 * cosA).addScaledVector(po, L1 * sinA);
    const wrist = dir.clone().multiplyScalar(d);
    const upDir = elbow.clone().normalize();
    const foreDir = wrist.clone().sub(elbow).normalize();
    // the bones' rest axis is +z, up +y (chest frame)
    basisQuat(upDir, po, this.qa);
    ua.quaternion.copy(this.qa);
    basisQuat(foreDir, po, this.qb);
    fa.quaternion.copy(this.qa).invert().multiply(this.qb);
    // wrist: slight flexion during the pull, relaxed in recovery
    const pull = p > 0.12 && p < 0.55 ? Math.sin(((p - 0.12) / 0.43) * Math.PI) : 0;
    hand.quaternion.setFromEuler(new THREE.Euler(0.35 * pull - 0.1, 0, 0));
  }

  /** Update world-space probes (hands, head, feet, mouth) after the matrices are current. */
  probes() {
    const bn = this.bones;
    this.mesh.updateMatrixWorld(true);
    bn[B.hR].localToWorld(this.handWorld[0].set(0, 0, 0.1));
    bn[B.hL].localToWorld(this.handWorld[1].set(0, 0, 0.1));
    bn[B.head].localToWorld(this.headWorld.set(0, 0, 0.1));
    bn[B.head].localToWorld(this.mouthWorld.set(0, -0.09, 0.03));
    bn[B.ftR].localToWorld(this.feetWorld[0].set(0, 0, -0.15));
    bn[B.ftL].localToWorld(this.feetWorld[1].set(0, 0, -0.15));
  }
}
