/**
 * Living things of the stages: a school of fish, jellyfish, a whale, a dove, fireflies, a lamb,
 * a hand of light, dry bones that stand up, and a heart (of stone, then of flesh).
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { P } from "../fx";
import { follow, IR, lit, MID, mesh, RR, smooth, std, type Factory } from "../stage";

const D = new THREE.Object3D();
const V = new THREE.Vector3();

// ---------------------------------------------------------------- cardume: a school of fish
export const cardume: Factory = (o, rnd) => {
  const n = Number(o.n ?? 70), mode = String(o.modo ?? "roda");
  const body = new THREE.SphereGeometry(1, 10, 6); body.scale(0.0011, 0.0013, 0.0036);
  const tail = new THREE.ConeGeometry(0.0012, 0.0022, 4); tail.rotateX(-Math.PI / 2); tail.scale(0.3, 1, 1); tail.translate(0, 0, -0.0042);
  tail.deleteAttribute("uv"); body.deleteAttribute("uv");
  const g = mergeGeometries([body.toNonIndexed(), tail.toNonIndexed()])!;
  const tint = new THREE.Color(String(o.cor ?? "#cfdde3"));
  const m = std(tint, 0.28, 0.85, { emissive: tint.clone().multiplyScalar(mode === "luz" ? 0.55 : 0.08) });
  const fish = new THREE.InstancedMesh(g, m, n);
  fish.frustumCulled = false;
  const group = new THREE.Group(); group.add(fish);
  const seeds = Array.from({ length: n }, () => [rnd(), rnd(), rnd(), rnd()]);
  let scare = 0, last = 0, dir = rnd() < 0.5 ? 1 : -1, th0 = rnd() * 6.28;
  return {
    group, h: 0.07,
    update(k, a, beats) {
      if (beats > last) { last = beats; scare = 1; dir = -dir; }
      scare = follow(scare, 0, 0.6, k.dt);
      th0 += dir * k.dt * (0.22 + k.bands.level * 0.1 + scare * 0.5);
      const depth = Math.max(0.006, k.y);
      for (let i = 0; i < n; i++) {
        const [u, v, w, s] = seeds[i];
        let th = th0 + (u - 0.5) * 1.1 + Math.sin(k.t * 0.7 + i * 1.7) * 0.05;
        let r = MID + (v - 0.5) * 0.05 + scare * (v - 0.5) * 0.05;
        let y = depth * (0.62 + 0.3 * w) + Math.sin(k.t * 0.9 + i) * 0.003;
        if (mode === "abismo") {      // spiralling down into the dark and back
          const ph = 0.5 + 0.5 * Math.sin(k.t * 0.16 + u * 6.28);
          r = IR * 1.2 + (RR * 0.9 - IR * 1.2) * (0.3 + 0.7 * ph) + (v - 0.5) * 0.02;
          y = depth * (0.08 + 0.55 * ph * w);
          th += k.t * 0.2 * (1 - ph);
        }
        r = Math.min(RR * 0.94, Math.max(IR * 1.15, r));
        D.position.set(Math.cos(th) * r, y, Math.sin(th) * r);
        D.rotation.set(Math.sin(k.t * 1.3 + i) * 0.15, -th + (dir > 0 ? Math.PI : 0) + Math.sin(k.t * 11 + s * 30) * 0.18, 0);
        D.scale.setScalar(a * (1.3 + 0.7 * s));
        D.updateMatrix(); fish.setMatrixAt(i, D.matrix);
      }
      fish.instanceMatrix.needsUpdate = true;
    },
  };
};

// ---------------------------------------------------------------- aguaviva: jellyfish
export const aguaviva: Factory = (o, rnd, kit) => {
  const n = Number(o.n ?? 5);
  const prof = [[0, 0.006], [0.0028, 0.0057], [0.0048, 0.0042], [0.0058, 0.002], [0.0062, 0.0002], [0.0055, -0.0004]].map(([x, y]) => new THREE.Vector2(x, y));
  const bellG = new THREE.LatheGeometry(prof, 20);
  const group = new THREE.Group(), glow = new THREE.Group();
  const items: { bell: THREE.Mesh; lines: THREE.Line[]; halo: THREE.Mesh; s: number[] }[] = [];
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color().setHSL(0.52 + rnd() * 0.25, 0.7, 0.62);
    const bell = mesh(bellG, std(c, 0.2, 0, { emissive: c, emissiveIntensity: 0.9, transparent: true, opacity: 0.62, side: THREE.DoubleSide }), false);
    const lines: THREE.Line[] = [];
    for (let j = 0; j < 7; j++) {
      const lg = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(12 * 3), 3));
      const ln = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: c.clone().multiplyScalar(1.6), transparent: true, opacity: 0.55 }));
      ln.frustumCulled = false; lines.push(ln); group.add(ln);
    }
    const halo = kit.halo(c, 0.055, 0.5);
    group.add(bell); glow.add(halo);
    items.push({ bell, lines, halo, s: [rnd() * 6.28, MID + (rnd() - 0.5) * 0.06, rnd(), 2.2 + rnd() * 1.6] });
  }
  return {
    group, glow, h: 0.07,
    update(k, a) {
      const depth = Math.max(0.01, k.y);
      for (const it of items) {
        const [th0, r, w, per] = it.s;
        const ph = (k.t / per + w) % 1, pulse = Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 2);
        const th = th0 + k.t * 0.03;
        const y = depth * (0.62 + 0.28 * (0.5 + 0.5 * Math.sin(k.t * 0.11 + w * 9))) + pulse * 0.002;
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        it.bell.position.set(x, y, z);
        it.bell.scale.set((1 + pulse * 0.14) * a * 1.9, (1 - pulse * 0.2) * a * 1.9, (1 + pulse * 0.14) * a * 1.9);
        it.halo.position.set(x, y + 0.002, z);
        (it.halo.material as THREE.ShaderMaterial).uniforms.uOpacity.value = (0.35 + 0.4 * pulse + k.bands.high * 0.3) * a;
        it.lines.forEach((ln, j) => {
          const arr = (ln.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
          const ang = (j / it.lines.length) * Math.PI * 2, rr = 0.0085 * (1 + pulse * 0.1);
          for (let q = 0; q < 12; q++) {
            const f = q / 11;
            arr[q * 3] = x + Math.cos(ang) * rr * (1 - f * 0.4) + Math.sin(k.t * 1.6 + f * 5 + j) * 0.0016 * f;
            arr[q * 3 + 1] = y - 0.0006 - f * 0.03 * a;
            arr[q * 3 + 2] = z + Math.sin(ang) * rr * (1 - f * 0.4) + Math.cos(k.t * 1.3 + f * 4 + j) * 0.0016 * f;
          }
          ln.geometry.attributes.position.needsUpdate = true;
        });
      }
    },
  };
};

// ---------------------------------------------------------------- baleia: the whale of Jonah
export const baleia: Factory = (o, rnd) => {
  const L = 0.078;
  const prof = [[0, 0], [0.0018, 0.004], [0.0035, 0.012], [0.0065, 0.026], [0.0092, 0.042], [0.0104, 0.056], [0.0099, 0.066], [0.0084, 0.072], [0.0058, 0.0765], [0.0025, 0.0779], [0, 0.078]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const bodyG = new THREE.LatheGeometry(prof, 28);
  bodyG.rotateX(Math.PI / 2); bodyG.translate(0, 0, -L * 0.55); bodyG.scale(1, 0.86, 1);
  // a pale belly with throat grooves, a dark back
  const nrm = bodyG.attributes.normal as THREE.BufferAttribute, pos = bodyG.attributes.position as THREE.BufferAttribute;
  const cols = new Float32Array(pos.count * 3), back = new THREE.Color("#2a3a4c"), belly = new THREE.Color("#a9b4b8");
  for (let i = 0; i < pos.count; i++) {
    const ny = nrm.getY(i), z = pos.getZ(i);
    let f = smooth((-ny - 0.05) / 0.5);
    if (f > 0.2 && z > 0.002) f *= 0.82 + 0.18 * Math.sin(pos.getX(i) * 2600);
    const c = back.clone().lerp(belly, f); cols.set([c.r, c.g, c.b], i * 3);
  }
  bodyG.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.05 });
  const whale = new THREE.Group();
  whale.add(mesh(bodyG, skin));
  // flukes on a pivot that beats up and down
  const fl = new THREE.Shape();
  fl.moveTo(0, 0); fl.bezierCurveTo(0.006, 0.002, 0.014, 0.004, 0.019, 0.0105); fl.bezierCurveTo(0.012, 0.0085, 0.006, 0.009, 0, 0.0035);
  fl.bezierCurveTo(-0.006, 0.009, -0.012, 0.0085, -0.019, 0.0105); fl.bezierCurveTo(-0.014, 0.004, -0.006, 0.002, 0, 0);
  const flG = new THREE.ExtrudeGeometry(fl, { depth: 0.0012, bevelEnabled: true, bevelThickness: 0.0004, bevelSize: 0.0004, bevelSegments: 2, curveSegments: 10 });
  flG.rotateX(Math.PI / 2); flG.translate(0, 0.0006, 0);
  const tail = new THREE.Group(); tail.position.z = -L * 0.55 + 0.002;
  const flukes = mesh(flG, std("#26323f", 0.45)); flukes.rotation.y = Math.PI; tail.add(flukes); whale.add(tail);
  for (const s of [-1, 1]) {
    const fin = mesh(new THREE.SphereGeometry(1, 10, 6), std("#2c3b4b", 0.45));
    fin.scale.set(0.011, 0.0012, 0.0035); fin.position.set(s * 0.011, -0.004, 0.012); fin.rotation.set(0.2, s * 0.5, s * -0.5);
    whale.add(fin);
    const eye = mesh(new THREE.SphereGeometry(0.0008, 8, 6), std("#05070a", 0.2), false);
    eye.position.set(s * 0.0088, -0.0012, 0.03); whale.add(eye);
  }
  const group = new THREE.Group(); group.add(whale);
  let th = rnd() * 6.28, breach = -1, last = 0, nextSpout = 18;
  return {
    group, h: 0.07,
    update(k, a, beats) {
      if (beats > last) { last = beats; breach = 0; }
      th -= k.dt * (0.16 + k.bands.bass * 0.05);
      const r = MID + 0.006;
      const x = Math.cos(th) * r, z = Math.sin(th) * r;
      let y = Math.max(0.012, k.y * 0.62), pitch = Math.sin(k.t * 0.5) * 0.06;
      if (breach >= 0) {                       // rises, breaks the surface, blows, dives
        breach += k.dt / 7;
        const b = Math.sin(Math.min(1, breach) * Math.PI);
        y = y + (k.y + 0.004 - y) * b;
        pitch += b * 0.35 * Math.cos(Math.min(1, breach) * Math.PI);
        if (b > 0.85 && Math.random() < k.dt * 60) {
          V.set(x, k.y + 0.008, z);
          for (let q = 0; q < 3; q++) k.emit(P.droplet, V.x, V.y, V.z, (Math.random() - 0.5) * 0.04, 0.22 + Math.random() * 0.12, (Math.random() - 0.5) * 0.04, 1.3, 0.0012, k.foam);
        }
        if (breach > 0.45 && breach - k.dt / 7 <= 0.45) { k.ripple(x, z, 0.004); k.ripple(x + 0.01, z, 0.003); }
        if (breach >= 1) breach = -1;
      } else if (k.t > nextSpout && k.y > 0.02) { nextSpout = k.t + 26 + Math.random() * 14; breach = 0.2; }
      whale.position.set(x, y, z);
      whale.rotation.set(-pitch, -th + Math.PI, Math.sin(k.t * 0.4) * 0.05, "YXZ");
      tail.rotation.x = Math.sin(k.t * 1.7) * 0.4;
      whale.scale.setScalar((0.4 + 0.6 * a) * 1.25);
    },
  };
};

// ---------------------------------------------------------------- pomba: a dove
export const pomba: Factory = (o, rnd, kit) => {
  const white = std("#f6f3ec", 0.75, 0, { emissive: "#fff3dc", emissiveIntensity: 0.25 });
  const bird = new THREE.Group();
  const bodyG = new THREE.SphereGeometry(1, 14, 10); bodyG.scale(0.0042, 0.0042, 0.0085);
  bird.add(mesh(bodyG, white));
  const head = mesh(new THREE.SphereGeometry(0.0031, 12, 8), white); head.position.set(0, 0.0032, 0.0075); bird.add(head);
  const beak = mesh(new THREE.ConeGeometry(0.0007, 0.0022, 6), std("#d9a36a", 0.5)); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.0028, 0.0108); bird.add(beak);
  const tailG = new THREE.ConeGeometry(0.0035, 0.008, 3); tailG.rotateX(-Math.PI / 2); tailG.scale(1, 0.25, 1);
  const tail = mesh(tailG, white); tail.position.set(0, 0.0008, -0.0098); bird.add(tail);
  const ws = new THREE.Shape(); ws.moveTo(0, -0.004); ws.bezierCurveTo(0.008, -0.006, 0.016, -0.004, 0.021, 0.001); ws.bezierCurveTo(0.014, 0.003, 0.006, 0.005, 0, 0.004);
  const wG = new THREE.ShapeGeometry(ws, 10);
  const wings = [-1, 1].map((s) => {
    const piv = new THREE.Group(); piv.position.set(s * 0.002, 0.002, 0.001);
    const w = mesh(wG, new THREE.MeshStandardMaterial({ color: "#f8f6f0", roughness: 0.8, side: THREE.DoubleSide, emissive: "#fff3dc", emissiveIntensity: 0.2 }));
    w.rotation.x = -Math.PI / 2; if (s < 0) w.scale.x = -1;
    piv.add(w); bird.add(piv); return piv;
  });
  const group = new THREE.Group(); group.add(bird);
  const glow = new THREE.Group(); const halo = kit.halo("#fff4d6", 0.09, 0.35); glow.add(halo);
  let th = rnd() * 6.28, dip = -1, last = 0;
  return {
    group, glow, h: 0.02, own: true,
    update(k, a, beats) {
      if (beats > last) { last = beats; dip = 0; }
      th += k.dt * 0.32;
      const r = 0.085 + Math.sin(k.t * 0.21) * 0.012;
      let y = k.y + 0.045 + Math.sin(k.t * 0.6) * 0.008 + (1 - a) * 0.12;
      let flapK = 1;
      if (dip >= 0) {                          // comes down to touch the water, rises again
        dip += k.dt / 5;
        const d = Math.sin(Math.min(1, dip) * Math.PI);
        y = y + (k.y + 0.004 - y) * d;
        flapK = 1 - d * 0.6;
        if (dip > 0.5 && dip - k.dt / 5 <= 0.5) k.ripple(Math.cos(th) * r, Math.sin(th) * r, 0.0025);
        if (dip >= 1) dip = -1;
      }
      bird.position.set(Math.cos(th) * r, y, Math.sin(th) * r); bird.scale.setScalar(1.9);
      bird.rotation.set(Math.sin(k.t * 0.6) * 0.1, -th, -0.35, "YXZ");
      const glide = Math.sin(k.t * 0.37) > 0.55 ? 0.25 : 1;
      const f = Math.sin(k.t * 15 * flapK) * 0.75 * glide + 0.15;
      wings[0].rotation.z = f; wings[1].rotation.z = -f;
      halo.position.copy(bird.position);
      (halo.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.3 * a;
    },
  };
};

// ---------------------------------------------------------------- vagalumes: fireflies over the water
export const vagalumes: Factory = (o) => {
  const rate = Number(o.n ?? 6), c = new THREE.Color(String(o.cor ?? "#e9ff9a"));
  let acc = 0;
  return {
    group: new THREE.Group(), h: 0, own: true,
    update(k, a) {
      acc += k.dt * rate * a;
      while (acc > 1) {
        acc -= 1;
        const th = Math.random() * 6.28, r = IR + Math.random() * (RR - IR);
        k.emit(P.spark, Math.cos(th) * r, k.y + 0.006 + Math.random() * 0.05, Math.sin(th) * r,
          (Math.random() - 0.5) * 0.006, (Math.random() - 0.3) * 0.004, (Math.random() - 0.5) * 0.006, 3 + Math.random() * 3, 0.0016, c);
      }
    },
  };
};

// ---------------------------------------------------------------- cordeiro: the lamb
export const cordeiro: Factory = (o, rnd, kit) => {
  const wool = new THREE.MeshPhysicalMaterial({ color: String(o.cor ?? "#efe6d3"), roughness: 0.95, sheen: 1, sheenColor: new THREE.Color("#fff6e0"), sheenRoughness: 0.6 });
  const face = std("#3a2f2a", 0.7), hoof = std("#2a221d", 0.6);
  const lamb = new THREE.Group();
  const puffs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 26; i++) {
    const u = rnd() * Math.PI * 2, v = Math.acos(rnd() * 2 - 1);
    const s = new THREE.IcosahedronGeometry(0.0042 + rnd() * 0.0018, 1);
    s.translate(Math.sin(v) * Math.cos(u) * 0.0055, 0.0115 + Math.cos(v) * 0.0048, Math.sin(v) * Math.sin(u) * 0.009);
    puffs.push(s);
  }
  const body = mesh(mergeGeometries(puffs)!, wool); lamb.add(body);
  for (const [x, z] of [[-0.0035, 0.0055], [0.0035, 0.0055], [-0.0035, -0.0055], [0.0035, -0.0055]]) {
    const leg = mesh(new THREE.CylinderGeometry(0.0011, 0.0009, 0.0085, 8), hoof); leg.position.set(x, 0.0042, z); lamb.add(leg);
  }
  const head = new THREE.Group(); head.position.set(0, 0.016, 0.0105); lamb.add(head);
  const skull = mesh(new THREE.SphereGeometry(1, 14, 10), face); skull.scale.set(0.0032, 0.0034, 0.0046); skull.position.z = 0.0018; head.add(skull);
  const cap = mesh(new THREE.IcosahedronGeometry(0.0034, 1), wool); cap.position.set(0, 0.0024, -0.0004); head.add(cap);
  const ears = [-1, 1].map((s) => { const e = mesh(new THREE.SphereGeometry(1, 10, 6), face); e.scale.set(0.0028, 0.0008, 0.0014); e.position.set(s * 0.0036, 0.0012, 0); e.rotation.z = s * -0.5; head.add(e); return e; });
  for (const s of [-1, 1]) { const eye = mesh(new THREE.SphereGeometry(0.00055, 6, 5), std("#050505", 0.1), false); eye.position.set(s * 0.0018, 0.0011, 0.0049); head.add(eye); }
  const tail = mesh(new THREE.IcosahedronGeometry(0.0022, 1), wool); tail.position.set(0, 0.0135, -0.0105); lamb.add(tail);
  const wound = Number(o.ferido ?? 0) > 0;
  if (wound) { const w = mesh(new THREE.SphereGeometry(0.0016, 8, 6), lit("#a3001c", 0.8), false); w.position.set(0.0058, 0.0125, 0.002); lamb.add(w); }
  lamb.rotation.y = 0.5;
  const group = new THREE.Group(); group.add(lamb);
  const glow = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.013, 0.0007, 8, 48), kit.mat(String(o.halo ?? "#ffd98a"), 1.2, "flat"));
  ring.position.set(0, 0.032, 0.004); glow.add(ring);
  const halo = kit.halo(String(o.halo ?? "#ffd98a"), 0.08, 0.35); halo.position.set(0, 0.026, 0); glow.add(halo);
  let lightUp = 0, last = 0, nextDrop = 4;
  return {
    group, s: 2.4, glow, h: 0.03,
    update(k, a, beats) {
      if (beats > last) { last = beats; lightUp = 1; }
      lightUp = follow(lightUp, beats > 0 ? 0.6 : 0, 0.15, k.dt);
      const top = k.y + 0.0025;
      lamb.position.y = top; ring.position.y = top + 0.03; halo.position.y = top + 0.024;
      body.scale.set(1, 1 + Math.sin(k.t * 1.6) * 0.02, 1);
      head.rotation.set(Math.sin(k.t * 0.3) * 0.08 - lightUp * 0.25, Math.sin(k.t * 0.23) * 0.35, 0);
      ears[0].rotation.x = Math.sin(k.t * 3.1) > 0.97 ? 0.4 : 0; ears[1].rotation.x = Math.sin(k.t * 2.7 + 1) > 0.97 ? 0.4 : 0;
      tail.position.x = Math.sin(k.t * 6) * 0.0006;
      (ring.material as THREE.ShaderMaterial).uniforms.uOpacity.value = (0.25 + lightUp * 1.4) * a;
      (halo.material as THREE.ShaderMaterial).uniforms.uOpacity.value = (0.12 + lightUp * 0.5) * a;
      if (wound && k.t > nextDrop) {
        nextDrop = k.t + 2.5 + Math.random() * 3;
        V.set(0.0058, 0.0125, 0.002).applyEuler(lamb.rotation); V.y += top;
        k.emit(P.droplet, V.x, V.y, V.z, 0, -0.01, 0, 1.2, 0.0009, new THREE.Color("#a3001c"));
      }
    },
  };
};

// ---------------------------------------------------------------- mão: a hand of light reaching into the sea
export const mao: Factory = (o, _rnd, kit) => {
  const gold = std("#f3d9a4", 0.35, 0.2, { emissive: "#ffcf8a", emissiveIntensity: 1.1 });
  const hand = new THREE.Group();
  const palm = mesh(new THREE.BoxGeometry(0.014, 0.0045, 0.015), gold); palm.position.z = 0.0075; hand.add(palm);
  const fingers: THREE.Group[][] = [];
  const fx = [-0.0052, -0.0017, 0.0017, 0.0052], fl = [0.0095, 0.011, 0.0105, 0.0085];
  for (let i = 0; i < 5; i++) {
    const thumb = i === 4;
    const base = new THREE.Group();
    base.position.set(thumb ? 0.0078 : fx[i], 0, thumb ? 0.004 : 0.015);
    if (thumb) base.rotation.y = 0.9;
    const segs: THREE.Group[] = [base];
    let parent = base;
    const len = thumb ? 0.007 : fl[i];
    for (let j = 0; j < 2; j++) {
      const seg = mesh(new THREE.CapsuleGeometry(0.0017 - j * 0.0002, len * 0.45, 4, 8), gold);
      seg.rotation.x = Math.PI / 2; seg.position.z = len * 0.25;
      parent.add(seg);
      const nxt = new THREE.Group(); nxt.position.z = len * 0.5; parent.add(nxt);
      segs.push(nxt); parent = nxt;
    }
    hand.add(base); fingers.push(segs);
  }
  const wrist = mesh(new THREE.CylinderGeometry(0.0062, 0.0075, 0.05, 14), gold); wrist.rotation.x = Math.PI / 2; wrist.position.z = -0.024; hand.add(wrist);
  const group = new THREE.Group(); group.add(hand);
  const glow = new THREE.Group();
  const halo = kit.halo("#ffd9a0", 0.09, 0.6); glow.add(halo);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.016, 0.35, 20, 1, true), kit.mat("#ffd9a0", 0.55, "beam")); glow.add(beam);
  const ang = Number(o.ang ?? 0.6);
  let reach = 0, last = 0, grip = 0;
  const target = new THREE.Vector3();
  return {
    group, glow, h: 0, own: true,
    update(k, a, beats) {
      if (beats > last) last = beats;
      const want = last % 2 === 1 ? 1 : last > 0 ? 0.35 : 0;   // odd beats: reach down and hold; even: lift and stay near
      reach = follow(reach, want * a, 0.45, k.dt);
      if (k.swim) target.copy(k.swim); else target.set(Math.cos(ang) * MID, k.y, Math.sin(ang) * MID);
      target.y = Math.max(target.y, k.y - 0.006);
      const high = new THREE.Vector3(target.x * 0.6, k.y + 0.24, target.z * 0.6 + 0.05);
      const p = high.clone().lerp(target.clone().add(V.set(0, 0.012, 0)), smooth(reach));
      hand.position.copy(p);
      hand.lookAt(target.x, target.y - 0.02, target.z);
      grip = follow(grip, reach > 0.9 && last % 2 === 1 ? 1 : 0, 1.2, k.dt);
      fingers.forEach((segs, i) => {
        const curl = (i === 4 ? 0.5 : 0.25) + grip * (i === 4 ? 0.6 : 1.1) + Math.sin(k.t * 0.8 + i) * 0.04;
        segs[0].rotation.x = curl * 0.6; segs[1].rotation.x = curl * 0.7; segs[2].rotation.x = curl * 0.6;
      });
      hand.visible = reach > 0.01;
      halo.position.copy(p);
      beam.position.set(p.x, p.y + 0.175, p.z);
      (halo.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.6 * reach;
      (beam.material as THREE.ShaderMaterial).uniforms.uOpacity.value = 0.45 * reach;
      if (reach > 0.95 && Math.random() < k.dt * 3) k.ripple(target.x, target.z, 0.0012);
    },
  };
};

// ---------------------------------------------------------------- ossos: dry bones that come together and stand
interface Bone { m: THREE.Mesh; rest: THREE.Matrix4; lie: THREE.Matrix4; delay: number }
export const ossos: Factory = (o, rnd, kit) => {
  const n = Number(o.n ?? 4);
  const ivory = std("#e6dcc4", 0.78, 0, { emissive: "#ffd28a", emissiveIntensity: 0 });
  const group = new THREE.Group(), glow = new THREE.Group();
  const bones: Bone[] = [];
  const geo = {
    skull: new THREE.SphereGeometry(0.0034, 12, 9), jaw: new THREE.BoxGeometry(0.0034, 0.0012, 0.0026),
    spine: new THREE.CapsuleGeometry(0.0007, 0.014, 3, 6), rib: new THREE.TorusGeometry(0.0034, 0.00045, 4, 14, Math.PI * 1.3),
    pelvis: new THREE.TorusGeometry(0.0026, 0.0008, 5, 12), arm: new THREE.CapsuleGeometry(0.00055, 0.0075, 3, 6), leg: new THREE.CapsuleGeometry(0.00065, 0.0105, 3, 6),
  };
  const Q = 1.7;                                  // drawn larger than life on this little sea
  for (const g of Object.values(geo)) g.scale(Q, Q, Q);
  const halos: THREE.Mesh[] = [];
  const MQ = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => M4(x * Q, y * Q, z * Q, rx, ry, rz);
  const M4 = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
  for (let f = 0; f < n; f++) {
    const th = n === 1 ? 1.5 : (f / n) * Math.PI * 2 + 0.4, r = n === 1 ? 0 : MID;
    const base = new THREE.Matrix4().makeRotationY(-th + Math.PI / 2).setPosition(Math.cos(th) * r, 0, Math.sin(th) * r);
    if (n === 1) base.setPosition(0, 0, 0.0);
    const parts: [THREE.BufferGeometry, THREE.Matrix4][] = [
      [geo.skull, MQ(0, 0.044, 0)], [geo.jaw, MQ(0, 0.0405, 0.0012)], [geo.spine, MQ(0, 0.032, -0.0008)],
      [geo.rib, MQ(0, 0.036, 0, Math.PI / 2, 0, 0)], [geo.rib, MQ(0, 0.033, 0, Math.PI / 2, 0, 0)], [geo.rib, MQ(0, 0.030, 0, Math.PI / 2, 0, 0)],
      [geo.pelvis, MQ(0, 0.0235, 0, Math.PI / 2, 0, 0)],
      [geo.arm, MQ(-0.0052, 0.034, 0, 0, 0, 0.12)], [geo.arm, MQ(0.0052, 0.034, 0, 0, 0, -0.12)],
      [geo.arm, MQ(-0.006, 0.0255, 0.0006, -0.1, 0, 0.05)], [geo.arm, MQ(0.006, 0.0255, 0.0006, -0.1, 0, -0.05)],
      [geo.leg, MQ(-0.0022, 0.0165, 0)], [geo.leg, MQ(0.0022, 0.0165, 0)], [geo.leg, MQ(-0.0023, 0.0055, 0)], [geo.leg, MQ(0.0023, 0.0055, 0)],
    ];
    for (const [g, m] of parts) {
      const rest = base.clone().multiply(m);
      const lt = th + (rnd() - 0.5) * 0.9, lr = n === 1 ? rnd() * 0.04 : MID + (rnd() - 0.5) * 0.06;
      const lie = M4(Math.cos(lt) * lr, 0.0015, Math.sin(lt) * lr, Math.PI / 2 + (rnd() - 0.5) * 0.4, rnd() * 6.28, (rnd() - 0.5) * 0.5);
      const msh = new THREE.Mesh(g, ivory); msh.castShadow = true; msh.matrixAutoUpdate = false;
      group.add(msh);
      bones.push({ m: msh, rest, lie, delay: rnd() * 0.5 });
    }
    const h = kit.halo("#ffd9a0", 0.06, 0); h.applyMatrix4(base); h.position.y = 0.03; glow.add(h); halos.push(h);
  }
  const pa = new THREE.Vector3(), pb = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), sa = new THREE.Vector3(), mm = new THREE.Matrix4();
  let come = 0, breath = 0, rattle = 0, last = 0;
  return {
    group, glow, h: 0.05,
    update(k, a, beats) {
      if (beats > last) { last = beats; rattle = 1; }
      rattle = follow(rattle, 0, 0.5, k.dt);
      come = follow(come, beats >= 2 ? 1 : 0, 0.22, k.dt);       // beat 1: a noise, a rattling; 2: bone to bone; 3: breath
      breath = follow(breath, beats >= 3 ? 1 : 0, 0.3, k.dt);
      ivory.emissiveIntensity = breath * (0.35 + 0.15 * Math.sin(k.t * 1.4)) + k.bands.level * breath * 0.2;
      for (const b of bones) {
        const c = smooth((come - b.delay * 0.6) / 0.6);
        b.lie.decompose(pa, qa, sa); b.rest.decompose(pb, qb, sa);
        pb.y += k.y - 0.002;                      // assembled, they stand on the water ("upon their feet")
        pa.lerp(pb, c); qa.slerp(qb, c);
        if (rattle > 0.02 && c < 0.5) { pa.x += (Math.random() - 0.5) * 0.0008 * rattle; pa.y += Math.random() * 0.0006 * rattle; }
        pa.y += c * (1 - c) * 0.02;                       // they lift as they fly to their place
        b.m.matrix.copy(mm.compose(pa, qa, sa));
      }
      for (const h of halos) (h.material as THREE.ShaderMaterial).uniforms.uOpacity.value = breath * 0.4 * a;
    },
  };
};

// ---------------------------------------------------------------- coração: of stone, then of flesh
export const coracao: Factory = (o, _rnd, kit) => {
  const s = new THREE.Shape();
  s.moveTo(0, -0.011); s.bezierCurveTo(-0.004, -0.007, -0.012, -0.003, -0.011, 0.0035);
  s.bezierCurveTo(-0.0105, 0.009, -0.004, 0.0105, 0, 0.0055); s.bezierCurveTo(0.004, 0.0105, 0.0105, 0.009, 0.011, 0.0035);
  s.bezierCurveTo(0.012, -0.003, 0.004, -0.007, 0, -0.011);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0028, bevelSize: 0.0022, bevelSegments: 5, curveSegments: 18 });
  g.center();
  const stone = Number(o.pedra ?? 0) > 0;
  const flesh = new THREE.Color("#9c1426"), rock = new THREE.Color("#6f6a63");
  const mat = std(stone ? rock : flesh, stone ? 0.95 : 0.35, 0, { emissive: "#c0182a", emissiveIntensity: stone ? 0 : 0.5 });
  const heart = mesh(g, mat);
  const group = new THREE.Group(); group.add(heart);
  const glow = new THREE.Group(); const halo = kit.halo("#ff4a5a", 0.07, 0.5); glow.add(halo);
  const deep = String(o.lugar ?? "ilha") === "fundo";
  let turn = stone ? 0 : 1, last = 0, burst = 0;
  return {
    group, glow, h: 0.04, s: deep ? 1 : 2.3,
    update(k, a, beats) {
      if (beats > last) { last = beats; if (stone) burst = 1; }
      if (stone) turn = follow(turn, beats > 0 ? 1 : 0, 0.35, k.dt);
      mat.color.copy(rock).lerp(flesh, turn); mat.roughness = 0.95 - turn * 0.6;
      const bpm = 64 + turn * 10, ph = (k.t * bpm / 60) % 1;
      const pulse = turn * (Math.exp(-ph * 9) + 0.6 * Math.exp(-Math.max(0, ph - 0.22) * 11) * (ph > 0.22 ? 1 : 0));
      mat.emissiveIntensity = turn * (0.25 + pulse * 0.8);
      const y = deep ? Math.max(0.012, k.y * 0.6) : k.y + 0.016;
      heart.position.set(0, y + Math.sin(k.t * 0.5) * 0.002, deep ? 0 : 0.0);
      heart.rotation.set(0.1, Math.sin(k.t * 0.25) * 0.5, 0);
      heart.scale.setScalar((deep ? 2 : 1) * (1 + pulse * 0.07));
      halo.position.copy(heart.position);
      (halo.material as THREE.ShaderMaterial).uniforms.uOpacity.value = (0.15 + pulse * 0.45) * turn * a;
      if (burst > 0.01) {                        // the stone shell falls away
        burst = follow(burst, 0, 0.8, k.dt);
        if (Math.random() < k.dt * 50 * burst) k.emit(P.droplet, (Math.random() - 0.5) * 0.02, y, (Math.random() - 0.5) * 0.01, (Math.random() - 0.5) * 0.08, 0.05 + Math.random() * 0.06, (Math.random() - 0.5) * 0.08, 1.0, 0.0011, rock);
      }
    },
  };
};
