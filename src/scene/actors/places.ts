/**
 * Places and signs of the stages: doors, a neon city, a tower that grows, a glass maze, a
 * lighthouse, houses on sand and on rock, broken cisterns and the fountain, the cross, a pillar of
 * light, the sun, a storm cloud, constellations, great drops, a dune, the stone cut without hands,
 * a fig tree, a flower among thorns, water lilies, and chains.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { P } from "../fx";
import { floatOn, follow, IR, lit, MID, mesh, RR, smooth, std, type Factory } from "../stage";

const D = new THREE.Object3D();
const V = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const op = (m: THREE.Mesh) => (m.material as THREE.ShaderMaterial).uniforms.uOpacity;
// ---------------------------------------------------------------- portas: doors standing on the sea
export const portas: Factory = (o, rnd, kit) => {
  const tipo = String(o.tipo ?? "anel"), n = tipo === "elevador" ? 1 : Number(o.n ?? 5);
  const group = new THREE.Group(), glow = new THREE.Group();
  const wood = std(String(o.cor ?? "#4a3322"), 0.7), brass = std("#c8a052", 0.3, 1), iron = std("#3b3936", 0.45, 0.85);
  const DW = tipo === "elevador" ? 0.026 : 0.018, DH = tipo === "elevador" ? 0.04 : 0.032;
  const doors: { root: THREE.Group; panels: THREE.Object3D[]; light: THREE.Mesh; under: THREE.Mesh; chains?: THREE.Group; open: number; s: number }[] = [];
  for (let i = 0; i < n; i++) {
    const root = new THREE.Group();
    const th = n === 1 ? -Math.PI / 2 : Math.PI * (1.08 + (i / Math.max(1, n - 1)) * 0.84);
    const r = n === 1 ? 0 : MID + 0.012;
    root.position.set(Math.cos(th) * r, 0, Math.sin(th) * r);
    root.rotation.y = n === 1 ? 0 : -th - Math.PI / 2;
    for (const s of [-1, 1]) { const j = mesh(new THREE.BoxGeometry(0.0022, DH + 0.002, 0.003), wood); j.position.set(s * (DW / 2 + 0.0011), DH / 2, 0); root.add(j); }
    const lin = mesh(new THREE.BoxGeometry(DW + 0.0044, 0.0024, 0.0032), wood); lin.position.y = DH + 0.0012; root.add(lin);
    const panels: THREE.Object3D[] = [];
    if (tipo === "elevador") {
      for (const s of [-1, 1]) { const p = mesh(new THREE.BoxGeometry(DW / 2, DH, 0.0012), std("#b9b4aa", 0.25, 0.9)); p.position.set(s * DW / 4, DH / 2, 0.0004); p.userData.s = s; root.add(p); panels.push(p); }
    } else {
      const piv = new THREE.Group(); piv.position.set(-DW / 2, 0, 0); root.add(piv);
      const p = mesh(new THREE.BoxGeometry(DW, DH, 0.0014), wood); p.position.set(DW / 2, DH / 2, 0); piv.add(p);
      for (const yy of [0.25, 0.7]) { const inset = mesh(new THREE.BoxGeometry(DW * 0.7, DH * 0.3, 0.0004), std("#3d2a1c", 0.75), false); inset.position.set(DW / 2, DH * yy, 0.0009); piv.add(inset); }
      const knob = mesh(new THREE.SphereGeometry(0.0009, 8, 6), brass, false); knob.position.set(DW * 0.85, DH * 0.47, 0.0015); piv.add(knob);
      panels.push(piv);
    }
    let chains: THREE.Group | undefined;
    if (tipo === "trancadas") {
      chains = new THREE.Group(); root.add(chains);
      const link = new THREE.TorusGeometry(0.0014, 0.0004, 5, 10);
      for (const s of [-1, 1]) for (let q = 0; q < 10; q++) {
        const f = q / 9, l = mesh(link, iron, false);
        l.position.set((f - 0.5) * DW * 1.15, DH * (0.5 + s * (f - 0.5) * 0.7), 0.003);
        l.rotation.set(q % 2 ? Math.PI / 2 : 0, 0, s * 0.6 + Math.PI / 2);
        chains.add(l);
      }
    }
    if (tipo !== "elevador") root.scale.setScalar(1.7);
    group.add(root);
    const light = new THREE.Mesh(new THREE.PlaneGeometry(DW * 2.1, DH * 2), kit.mat("#fff0c8", 0, "halo"));
    const under = new THREE.Mesh(new THREE.PlaneGeometry(DW * 1.6, 0.012), kit.mat("#ffe6b0", 0, "halo"));
    glow.add(light, under);
    doors.push({ root, panels, light, under, chains, open: 0, s: rnd() });
  }
  return {
    group, glow, h: 0.045, s: tipo === "elevador" ? 1.9 : 1,
    update(k, a, beats) {
      const base = tipo === "elevador" ? k.y + 0.0025 : k.y - 0.0015;
      doors.forEach((d, i) => {
        const want = tipo === "trancadas" ? (beats >= 2 ? 1 : 0) : tipo === "elevador" ? beats % 2 : i < beats ? 1 : 0;
        d.open = follow(d.open, want, 0.6, k.dt);
        d.root.position.y = base + Math.sin(k.t * 0.6 + i) * 0.0006;
        if (tipo === "elevador") d.panels.forEach((p) => { p.position.x = p.userData.s * (DW / 4 + d.open * DW * 0.45); });
        else d.panels[0].rotation.y = -d.open * 1.75;
        if (d.chains) {                       // locked from inside: the chains drop when it opens
          d.chains.position.y = -smooth(d.open) * 0.04; d.chains.visible = d.open < 0.98;
        }
        d.root.updateMatrixWorld();
        V.set(0, DH / 2, -0.002).applyMatrix4(d.root.matrix); d.light.position.copy(V); d.light.quaternion.copy(d.root.quaternion);
        op(d.light).value = d.open * 1.5 * a;
        V.set(0, 0.002, 0.006).applyMatrix4(d.root.matrix); d.under.position.copy(V); d.under.quaternion.copy(d.root.quaternion); d.under.rotateX(-Math.PI / 2);
        const seep = tipo === "trancadas" ? 0.35 + Math.min(1, beats) * 0.6 : d.open * 0.6;
        op(d.under).value = seep * a * (0.8 + 0.2 * Math.sin(k.t * 2 + i));
      });
    },
  };
};

/** Lit windows for buildings (shared canvas). */
function windowsTexture(warm: boolean) {
  const c = document.createElement("canvas"); c.width = 64; c.height = 128;
  const x = c.getContext("2d")!;
  x.fillStyle = "#06080c"; x.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 16; r++) for (let q = 0; q < 6; q++) {
    if (Math.random() < 0.42) continue;
    x.fillStyle = warm ? (Math.random() < 0.5 ? "#ffcf86" : "#ffe7b8") : Math.random() < 0.5 ? "#7fe8ff" : "#ff6ad5";
    x.globalAlpha = 0.5 + Math.random() * 0.5; x.fillRect(3 + q * 10, 3 + r * 8, 6, 4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---------------------------------------------------------------- cidade: a city half drowned in the little sea
export const cidade: Factory = (o, rnd, kit) => {
  const n = Number(o.n ?? 20), neon = Number(o.neon ?? 0) > 0, afunda = Number(o.afunda ?? 0) > 0;
  const tex = windowsTexture(!neon);
  const mat = std("#2b2f36", 0.55, 0.3, { map: tex, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 1.2 });
  const g = new RoundedBoxGeometry(1, 1, 1, 1, 0.04); g.translate(0, 0.5, 0);
  const city = new THREE.InstancedMesh(g, mat, n); city.castShadow = true;
  const group = new THREE.Group(), glow = new THREE.Group(); group.add(city);
  const b: number[][] = [];
  for (let i = 0; i < n; i++) {
    const th = Math.PI * (0.92 + rnd() * 1.16) + (i % 3 === 0 ? Math.PI : 0) * 0.5, r = IR * 1.35 + rnd() * (RR * 0.86 - IR * 1.35);
    b.push([Math.cos(th) * r, Math.sin(th) * r, 0.009 + rnd() * 0.008, 0.016 + Math.pow(rnd(), 1.6) * 0.06, rnd() * 6.28, rnd()]);
  }
  const signs: THREE.Mesh[] = [];
  if (neon) for (let i = 0; i < 6; i++) {
    const [x, z, w, h] = b[i];
    const s = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.0016, 0.0006), kit.mat(i % 2 ? "#ff4fd8" : "#5ff2ff", 1.6, "flat"));
    s.userData.at = [x, h * (0.55 + 0.3 * rnd()), z]; glow.add(s); signs.push(s);
  }
  let dark = 0, last = 0;
  return {
    group, glow, h: 0.06,
    update(k, a, beats) {
      if (beats > last) { last = beats; dark = 1; }
      dark = follow(dark, 0, 0.25, k.dt);
      const sink = afunda ? k.prog * 0.025 : 0;
      for (let i = 0; i < n; i++) {
        const [x, z, w, h, ry] = b[i];
        D.position.set(x, -0.004 - sink, z); D.rotation.set(0, ry, 0); D.scale.set(w, (h + k.y) * a + 0.0001, w * 0.8);
        D.updateMatrix(); city.setMatrixAt(i, D.matrix);
      }
      city.instanceMatrix.needsUpdate = true;
      mat.emissiveIntensity = (1.2 + k.bands.mid * 0.5) * (1 - dark * 0.9) * (Math.sin(k.t * 31) > 0.9 && dark > 0.2 ? 0.3 : 1);
      signs.forEach((s, i) => { const [x, y, z] = s.userData.at; s.position.set(x, (y + k.y) * a - 0.004 - sink, z); s.rotation.y = b[i][4]; op(s).value = (1.2 + 0.4 * Math.sin(k.t * (3 + i))) * (1 - dark) * a; });
    },
  };
};

// ---------------------------------------------------------------- torre: a tower built stone on stone over the song, and falling at its beat
export const torre: Factory = (_o, rnd) => {
  const n = 14;
  const stone = std("#8c8173", 0.9);
  const group = new THREE.Group();
  const blocks = Array.from({ length: n }, (_, i) => {
    const w = 0.022 - i * 0.0011;
    const m = mesh(new RoundedBoxGeometry(w, 0.0042, w, 1, 0.0006), stone); group.add(m);
    return { m, y: i * 0.0044 + 0.0021, ry: rnd() * 0.3, v: new THREE.Vector3(), fall: false, p: new THREE.Vector3(), spin: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5) };
  });
  let last = 0, fallT = -1;
  return {
    group, s: 1.7, h: 0.05,
    update(k, a, beats) {
      if (beats > last) { last = beats; fallT = 0; blocks.forEach((b, i) => { if (i >= n * 0.45) { b.fall = true; b.p.copy(b.m.position); b.v.set((rnd() - 0.5) * 0.06, 0.02 + rnd() * 0.02, (rnd() - 0.5) * 0.06); } }); }
      const top = k.y + 0.0025;
      const built = Math.min(n, Math.floor(k.prog * n * 1.25) + 1);
      blocks.forEach((b, i) => {
        if (b.fall) {
          b.v.y -= k.dt * 0.25; b.p.addScaledVector(b.v, k.dt);
          if (b.p.y < k.y) { b.v.multiplyScalar(0.9); b.v.y = Math.max(b.v.y, -0.01); if (!b.m.userData.splash) { b.m.userData.splash = 1; k.ripple(b.p.x, b.p.z, 0.003); } }
          b.p.y = Math.max(b.p.y, 0.003);
          b.m.position.copy(b.p); b.m.rotation.x += b.spin.x * k.dt * 3; b.m.rotation.z += b.spin.z * k.dt * 3;
          return;
        }
        const on = i < built ? 1 : 0;
        b.m.userData.s = follow(b.m.userData.s ?? 0, on, 1.5, k.dt);
        b.m.position.set(0, top + b.y + (1 - b.m.userData.s) * 0.02, 0); b.m.rotation.set(0, b.ry + Math.sin(k.t * 0.2) * 0.02, 0);
        b.m.scale.setScalar(Math.max(0.001, b.m.userData.s * a));
      });
      if (fallT >= 0) fallT += k.dt;
    },
  };
};

// ---------------------------------------------------------------- vidros: a maze of glass walls on the water
export const vidros: Factory = (_o, rnd) => {
  const group = new THREE.Group();
  const glass = std("#cfefff", 0.04, 0.9, { transparent: true, opacity: 0.2, side: THREE.DoubleSide, envMapIntensity: 1.6 });
  const edge = new THREE.LineBasicMaterial({ color: "#9fe6ff", transparent: true, opacity: 0.55 });
  const walls: { m: THREE.Mesh; e: THREE.LineSegments; s: number }[] = [];
  for (let ring = 0; ring < 3; ring++) {
    const r = IR * 1.35 + ring * 0.028, segs = 6 + ring * 3;
    for (let i = 0; i < segs; i++) {
      if (rnd() < 0.28) continue;                   // the gaps are the ways out
      const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
      const len = r * (a1 - a0) * 0.96;
      const g = new THREE.BoxGeometry(len, 0.036, 0.0005); g.translate(0, 0.018, 0);
      const m = mesh(g, glass, false), e = new THREE.LineSegments(new THREE.EdgesGeometry(g), edge);
      const am = (a0 + a1) / 2;
      for (const o of [m, e]) { o.position.set(Math.cos(am) * r, 0, Math.sin(am) * r); o.rotation.y = -am + Math.PI / 2; group.add(o); }
      walls.push({ m, e, s: rnd() });
    }
    for (let i = 0; i < segs; i += 2) {             // radial walls between the rings
      if (ring === 2 || rnd() < 0.4) continue;
      const am = (i / segs) * Math.PI * 2 + 0.2;
      const g = new THREE.BoxGeometry(0.028, 0.036, 0.0005); g.translate(0, 0.018, 0);
      const m = mesh(g, glass, false), e = new THREE.LineSegments(new THREE.EdgesGeometry(g), edge);
      for (const o of [m, e]) { o.position.set(Math.cos(am) * (r + 0.014), 0, Math.sin(am) * (r + 0.014)); o.rotation.y = -am; group.add(o); }
      walls.push({ m, e, s: rnd() });
    }
  }
  let open = 0, last = 0;
  return {
    group, h: 0.025,
    update(k, a, beats) {
      if (beats > last) last = beats;
      open = follow(open, last, 0.4, k.dt);
      walls.forEach((w, i) => {
        const gone = smooth(open - i * 0.08 * (w.s > 0.5 ? 1 : 0) - (i % 5) * 0.2);
        const y = k.y - 0.002 - gone * 0.03;
        w.m.position.y = y; w.e.position.y = y;
      });
      edge.opacity = 0.35 + 0.25 * Math.sin(k.t * 1.3) + k.bands.high * 0.3;
      void a;
    },
  };
};

// ---------------------------------------------------------------- farol: a lighthouse on the island, its beam sweeping the sea
export const farol: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const H = 0.055;
  const tg = new THREE.LatheGeometry([[0.0095, 0], [0.0085, H * 0.35], [0.0072, H * 0.7], [0.0064, H]].map(([x, y]) => new THREE.Vector2(x, y)), 28, 0, Math.PI * 2);
  const p = tg.attributes.position as THREE.BufferAttribute, cols = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const band = Math.floor((p.getY(i) / H) * 5) % 2; const c = band ? [0.62, 0.08, 0.07] : [0.92, 0.9, 0.86]; cols.set(c, i * 3); }
  tg.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const tower = mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 })); group.add(tower);
  const gallery = mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.0012, 24), std("#2a2a2a", 0.5, 0.6)); gallery.position.y = H; group.add(gallery);
  const lampR = mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.008, 18, 1, true), std("#f3fbff", 0.05, 0.2, { transparent: true, opacity: 0.25 }), false); lampR.position.y = H + 0.0045; group.add(lampR);
  const lamp = mesh(new THREE.SphereGeometry(0.0028, 12, 10), lit("#fff2c8", 6), false); lamp.position.y = H + 0.0045; group.add(lamp);
  const roof = mesh(new THREE.ConeGeometry(0.0068, 0.0065, 18), std("#2a2420", 0.6)); roof.position.y = H + 0.0118; group.add(roof);
  const halo = kit.halo("#fff0c8", 0.06, 1); glow.add(halo);
  const beams = [0, Math.PI].map(() => {
    const b = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.3, 24, 1, true), kit.mat("#fff2d0", 0.5, "beam"));
    b.geometry.translate(0, -0.15, 0); b.geometry.rotateZ(Math.PI / 2);
    glow.add(b); return b;
  });
  let rot = 0, last = 0, boost = 0;
  return {
    group, s: 1.6, glow, h: 0.07,
    update(k, a, beats) {
      if (beats > last) { last = beats; boost = 1; }
      boost = follow(boost, 0, 0.3, k.dt);
      rot += k.dt * (0.55 - boost * 0.4);
      const top = k.y + 0.0025;
      group.children.forEach((c) => { c.position.y = (c.userData.y0 ??= c.position.y) + top; });
      halo.position.set(0, top + H + 0.0045, 0); op(halo).value = (0.8 + boost) * a;
      beams.forEach((b, i) => {
        b.position.copy(halo.position);
        b.rotation.set(0, rot + i * Math.PI, -0.14);
        op(b).value = (0.32 + boost * 0.5) * a;
      });
    },
  };
};

// ---------------------------------------------------------------- casas: a house on the sand and a house on the rock
export const casas: Factory = (_o, rnd) => {
  const group = new THREE.Group();
  const mk = (x: number) => {
    const h = new THREE.Group(); h.position.x = x;
    const body = mesh(new THREE.BoxGeometry(0.016, 0.011, 0.013), std("#e9e1d2", 0.85)); body.position.y = 0.0055; h.add(body);
    const rg = new THREE.CylinderGeometry(0.0108, 0.0108, 0.017, 3, 1); rg.rotateZ(Math.PI / 2); rg.scale(1, 0.55, 1);
    const roof = mesh(rg, std("#9a4a2c", 0.8)); roof.rotation.x = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.position.y = 0.0137; h.add(roof);
    const door = mesh(new THREE.BoxGeometry(0.0034, 0.0062, 0.0004), std("#4a3020", 0.7), false); door.position.set(0, 0.0031, 0.0066); h.add(door);
    const win = mesh(new THREE.BoxGeometry(0.003, 0.003, 0.0004), lit("#ffcf86", 1.6), false); win.position.set(0.0052, 0.0068, 0.0066); h.add(win);
    group.add(h); return { h, win };
  };
  const sandM = std("#d6be8a", 0.97);
  const duneG = new THREE.LatheGeometry([[0, 0.018], [0.012, 0.016], [0.022, 0.01], [0.03, 0.003], [0.034, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 28);
  const dp = duneG.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < dp.count; i++) dp.setY(i, dp.getY(i) * (0.9 + 0.2 * Math.sin(dp.getX(i) * 300) * Math.cos(dp.getZ(i) * 260)));
  duneG.computeVertexNormals();
  const dune = mesh(duneG, sandM); dune.position.x = -MID; group.add(dune);
  const rockG = new THREE.DodecahedronGeometry(0.026, 1);
  const rp = rockG.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < rp.count; i++) { V.fromBufferAttribute(rp, i); V.multiplyScalar(0.8 + 0.3 * Math.abs(Math.sin(V.x * 400 + V.z * 300))); rp.setXYZ(i, V.x, V.y * 0.8, V.z); }
  rockG.computeVertexNormals();
  const rock = mesh(rockG, std("#5c5853", 0.92, 0, { flatShading: true })); rock.position.set(MID, 0.003, 0); group.add(rock);
  const sandH = mk(-MID), rockH = mk(MID);
  for (const o of [sandH.h, rockH.h, dune, rock]) o.scale.setScalar(1.7);
  let fall = 0, last = 0;
  const spin = rnd() < 0.5 ? 1 : -1;
  return {
    group, h: 0.04,
    update(k, a, beats) {
      if (beats > last) last = beats;
      fall = follow(fall, last > 0 ? 1 : 0, 0.22, k.dt);       // "and great was the fall of it"
      const f = smooth(fall);
      dune.scale.set(1.7 * (1 + f * 0.3), 1.7 * Math.max(0.05, 1 - f * 0.95), 1.7 * (1 + f * 0.3));
      dune.position.y = k.y * 0.85 - 0.004;
      sandH.h.position.set(-MID - f * 0.01, k.y * 0.85 + 0.026 * (1 - f) - f * Math.max(0.02, k.y * 0.9), 0);
      sandH.h.rotation.set(f * 0.7, 0, spin * f * 0.9);
      (sandH.win.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.6 * (1 - f);
      rock.position.y = k.y * 0.85 - 0.004; rock.rotation.y = 0.4;
      rockH.h.position.set(MID, k.y * 0.85 + 0.03, 0);
      (rockH.win.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.6 + f * 1.4;
      if (fall > 0.05 && fall < 0.9 && Math.random() < k.dt * 30) k.emit(P.droplet, -MID + (Math.random() - 0.5) * 0.03, k.y + 0.004, (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03, 0.04 + Math.random() * 0.04, (Math.random() - 0.5) * 0.03, 1, 0.0011, k.foam);
      void a;
    },
  };
};

// ---------------------------------------------------------------- cisterna: broken cisterns that hold no water, and the fountain of living waters
export const cisterna: Factory = (o, rnd, kit) => {
  const n = Number(o.n ?? 3);
  const group = new THREE.Group(), glow = new THREE.Group();
  const stone = std("#8a7d6b", 0.95);
  const items: { g: THREE.Group; water: THREE.Mesh; crack: THREE.Vector3 }[] = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group();
    const gap = 0.5 + rnd() * 0.5, start = rnd() * 6.28;
    const wall = new THREE.LatheGeometry([[0.0095, 0], [0.0115, 0], [0.0115, 0.016], [0.0095, 0.016]].map(([x, y]) => new THREE.Vector2(x, y)), 28, start + gap, Math.PI * 2 - gap);
    g.add(mesh(wall, stone));
    const water = mesh(new THREE.CircleGeometry(0.0095, 24), std("#2a4a52", 0.1, 0.3, { transparent: true, opacity: 0.85 }), false); water.rotation.x = -Math.PI / 2; g.add(water);
    const th = Math.PI * (1.1 + i * 0.4), r = MID + 0.008;
    g.position.set(Math.cos(th) * r, 0, Math.sin(th) * r); g.scale.setScalar(1.7);
    const crack = new THREE.Vector3(Math.cos(start + gap / 2) * 0.018, 0.007, Math.sin(start + gap / 2) * 0.018).add(g.position);
    group.add(g); items.push({ g, water, crack });
  }
  const basin = mesh(new THREE.LatheGeometry([[0, 0], [0.012, 0], [0.014, 0.004], [0.0125, 0.0045]].map(([x, y]) => new THREE.Vector2(x, y)), 24), stone);
  group.add(basin);
  const halo = kit.halo("#bff6ff", 0.07, 0.5); glow.add(halo);
  const living = new THREE.Color("#d8fbff");
  let flow = 0.2, last = 0, acc = 0;
  return {
    group, glow, h: 0.03,
    update(k, a, beats) {
      if (beats > last) last = beats;
      flow = follow(flow, 0.25 + Math.min(1, last * 0.35) + k.prog * 0.3, 0.3, k.dt);
      const top = k.y + 0.0025;
      for (const it of items) {
        it.g.position.y = k.y - 0.004;
        const left = Math.max(0.02, 1 - k.prog * 1.6);         // they leak until nothing is left
        it.water.position.y = 0.0015 + 0.013 * left; it.water.scale.setScalar(0.92 + 0.08 * left);
        if (left > 0.05 && Math.random() < k.dt * 10) k.emit(P.droplet, it.crack.x, k.y - 0.004 + it.crack.y + 0.01 * left, it.crack.z, 0, -0.005, 0, 0.6, 0.0008, k.shallow);
      }
      basin.position.y = top - 0.001;
      acc += k.dt * flow * 70 * a;
      while (acc > 1) {                                        // the spring: it does not run dry
        acc -= 1;
        const ang = Math.random() * 6.28, sp = 0.004 + Math.random() * 0.012;
        k.emit(P.droplet, Math.cos(ang) * 0.001, top + 0.004, Math.sin(ang) * 0.001, Math.cos(ang) * sp, 0.17 + Math.random() * 0.08 * flow, Math.sin(ang) * sp, 1.6, 0.0011, living);
      }
      if (Math.random() < k.dt * 3) k.ripple((Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.03, 0.001);
      halo.position.set(0, top + 0.02, 0); op(halo).value = (0.25 + flow * 0.4) * a;
    },
  };
};

// ---------------------------------------------------------------- cruz: the cross on the island, light behind it, drops at its beats
export const cruz: Factory = (o, _rnd, kit) => {
  const light = Number(o.luz ?? 0) > 0;
  const group = new THREE.Group(), glow = new THREE.Group();
  const m = light ? std("#fff3d6", 0.4, 0, { emissive: "#ffe0a0", emissiveIntensity: 2.4 }) : std("#5b3c25", 0.85);
  const up = mesh(new THREE.BoxGeometry(0.0058, 0.074, 0.0058), m); up.position.y = 0.037; group.add(up);
  const arm = mesh(new THREE.BoxGeometry(0.04, 0.0056, 0.0058), m); arm.position.y = 0.054; group.add(arm);
  const halo = kit.halo(String(o.halo ?? "#ffe2b0"), 0.2, 0.4); glow.add(halo);
  const rays = Array.from({ length: 8 }, (_, i) => {
    const r = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.16), kit.mat("#ffe7c0", 0.3, "halo"));
    r.geometry.translate(0, 0.08, 0); r.rotation.z = (i / 8) * Math.PI * 2; glow.add(r); return r;
  });
  const blood = new THREE.Color("#a4001a");
  let shine = 0, last = 0, drops = 0;
  return {
    group, s: 1.7, glow, h: 0.08,
    update(k, a, beats) {
      if (beats > last) { last = beats; shine = 1; drops = 3; }
      shine = follow(shine, Math.min(0.6, beats * 0.2), 0.25, k.dt);
      const top = k.y + 0.0025;
      group.position.x = 0; up.position.y = top + 0.037; arm.position.y = top + 0.054;
      halo.position.set(0, top + 0.054, -0.004); op(halo).value = (0.25 + shine * 0.9 + k.bands.level * 0.1) * a;
      rays.forEach((r, i) => { r.position.set(0, top + 0.054, -0.006); r.rotation.z = (i / 8) * Math.PI * 2 + k.t * 0.02; op(r).value = shine * (0.25 + 0.15 * Math.sin(k.t * 0.7 + i)) * a; });
      if (drops > 0 && Math.random() < k.dt * 4) {
        drops -= k.dt * 4 > 1 ? 1 : 0.34;
        const sx = (Math.random() < 0.5 ? -1 : 1) * 0.017;
        k.emit(P.droplet, sx, top + 0.052, 0.003, 0, -0.01, 0, 1.4, 0.0012, blood);
        k.ripple(sx, 0.003, 0.0014);
      }
    },
  };
};

// ---------------------------------------------------------------- luz: a pillar of light coming down onto the water
export const luz: Factory = (o, _rnd, kit) => {
  const glow = new THREE.Group();
  const r = Number(o.r ?? 0), ang = Number(o.ang ?? 0), rad = Number(o.raio ?? 0.02);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.7, rad, 0.4, 28, 1, true), kit.mat(String(o.cor ?? "#fff1cf"), 0.6, "beam")); glow.add(beam);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(rad * 2.4, 32), kit.mat(String(o.cor ?? "#fff1cf"), 0.5, "halo")); pool.rotation.x = -Math.PI / 2; glow.add(pool);
  const x = Math.cos(ang) * r, z = Math.sin(ang) * r;
  let pulse = 0, last = 0;
  const mote = new THREE.Color("#fff3d8");
  return {
    group: new THREE.Group(), glow, h: 0, own: true,
    update(k, a, beats) {
      if (beats > last) { last = beats; pulse = 1; k.ripple(x, z, 0.003); }
      pulse = follow(pulse, 0, 0.4, k.dt);
      const base = Number(o.base ?? 0.25) + Math.min(0.5, beats * 0.18);
      beam.position.set(x, k.y + 0.2, z); op(beam).value = (base + pulse * 0.6) * a * (0.9 + 0.1 * Math.sin(k.t * 0.8));
      pool.position.set(x, k.y + 0.0008, z); op(pool).value = (base * 0.8 + pulse * 0.5) * a;
      if (Math.random() < k.dt * 8 * a) k.emit(P.spark, x + (Math.random() - 0.5) * rad * 1.5, k.y + 0.01 + Math.random() * 0.12, z + (Math.random() - 0.5) * rad * 1.5, 0, -0.006, 0, 3, 0.0012, mote);
    },
  };
};

// ---------------------------------------------------------------- sol: the sun over the far rim (rising, or running its course across)
export const sol: Factory = (o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const c = new THREE.Color(String(o.cor ?? "#ffd38a"));
  const disc = mesh(new THREE.SphereGeometry(0.011, 24, 16), lit(c, 5), false); group.add(disc);
  const halo = kit.halo(c, 0.22, 0.8); glow.add(halo);
  const halo2 = kit.halo("#fff4dc", 0.07, 1); glow.add(halo2);
  const arco = Number(o.arco ?? 0) > 0;
  return {
    group, glow, h: 0, own: true,
    update(k, a) {
      let x = 0, y: number, z = -RR * 0.98;
      if (arco) {                       // Ps 19: from one end of the heavens to the other
        const p = k.prog, ang = Math.PI * (0.08 + p * 0.84);
        x = -Math.cos(ang) * RR * 1.05; y = k.y + Math.sin(ang) * 0.09; z = -RR * 0.9 + Math.sin(ang) * 0.02;
      } else y = k.y - 0.012 + smooth(k.prog * 1.4) * 0.05;
      y = y - (1 - a) * 0.06;
      disc.position.set(x, y, z); halo.position.set(x, y, z); halo2.position.set(x, y, z);
      op(halo).value = 0.7 * a; op(halo2).value = 0.9 * a;
      // the sun's path of glitter on the water toward us
      if (Math.random() < k.dt * 20 * a && y > k.y) { const f = Math.random(); k.emit(P.spark, x * (1 - f) + (Math.random() - 0.5) * 0.02 * f, k.y + 0.0012, z + f * RR * 1.7, 0, 0, 0, 0.6, 0.0016, c); }
    },
  };
};

// ---------------------------------------------------------------- nuvem: a storm cloud with lightning
export const nuvem: Factory = (o, rnd, kit) => {
  const n = 40;
  const m = std(String(o.cor ?? "#5b6068"), 1, 0, { emissive: "#c9dcff", emissiveIntensity: 0, flatShading: false });
  const puffG = new THREE.IcosahedronGeometry(1, 2);
  const puffs = new THREE.InstancedMesh(puffG, m, n);
  const group = new THREE.Group(), glow = new THREE.Group(); group.add(puffs);
  // many soft puffs, wide and flat, heavier in the middle
  const ps = Array.from({ length: n }, () => { const r = Math.sqrt(rnd()), th = rnd() * 6.28; return [Math.cos(th) * r * 0.1, (rnd() - 0.3) * 0.01 * (1 - r), Math.sin(th) * r * 0.07, (0.009 + rnd() * 0.01) * (1.3 - r * 0.6), rnd() * 6]; });
  const boltM = kit.mat("#e6f0ff", 0, "flat");
  let bolt: THREE.Mesh | null = null, lastFlash = 0, boltT = 0;
  return {
    group, glow, h: 0, own: true,
    update(k, a) {
      const cy = k.y + 0.1 + (1 - a) * 0.1;
      for (let i = 0; i < n; i++) {
        const [x, y, z, s, w] = ps[i];
        D.position.set(x + Math.sin(k.t * 0.05 + w) * 0.006, cy + y, z - 0.01); D.rotation.set(w, w * 2, 0);
        const q = s * (1 + 0.08 * Math.sin(k.t * 0.3 + w)) * a; D.scale.set(q * 1.3, q * 0.75, q); D.updateMatrix(); puffs.setMatrixAt(i, D.matrix);
      }
      puffs.instanceMatrix.needsUpdate = true;
      m.emissiveIntensity = k.flash * 1.6;
      if (k.flash > 0.6 && lastFlash <= 0.6) {           // a bolt from the cloud to the sea
        if (bolt) { glow.remove(bolt); bolt.geometry.dispose(); }
        const th = Math.random() * 6.28, r = IR + Math.random() * (RR * 0.85 - IR);
        const end = new THREE.Vector3(Math.cos(th) * r, k.y, Math.sin(th) * r);
        const pts = [new THREE.Vector3((Math.random() - 0.5) * 0.05, cy - 0.01, -0.01)];
        for (let i = 1; i <= 8; i++) { const f = i / 8; pts.push(pts[0].clone().lerp(end, f).add(new THREE.Vector3((Math.random() - 0.5) * 0.012 * (1 - f), 0, (Math.random() - 0.5) * 0.012 * (1 - f)))); }
        bolt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.1), 32, 0.0007, 4), boltM);
        glow.add(bolt); boltT = 0.35;
        k.ripple(end.x, end.z, 0.004);
        for (let q = 0; q < 14; q++) k.emit(P.droplet, end.x, k.y + 0.002, end.z, (Math.random() - 0.5) * 0.05, 0.06 + Math.random() * 0.05, (Math.random() - 0.5) * 0.05, 1, 0.001, k.foam);
      }
      lastFlash = k.flash;
      boltT -= k.dt;
      boltM.uniforms.uOpacity.value = boltT > 0 ? 3 * (boltT / 0.35) * (Math.sin(k.t * 90) > -0.3 ? 1 : 0.2) : 0;
    },
  };
};

// ---------------------------------------------------------------- estrelas: stars over the sea; at each beat another constellation is drawn
export const estrelas: Factory = (o, rnd) => {
  const n = Number(o.n ?? 60);
  const starM = lit("#fff4dc", 4);
  const stars = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0016, 1), starM, n);
  const group = new THREE.Group(); group.add(stars);
  const pos = Array.from({ length: n }, () => {
    const th = rnd() * 6.28, r = Math.sqrt(rnd()) * RR * 1.05;
    return new THREE.Vector3(Math.cos(th) * r, 0.05 + rnd() * 0.08 - r * 0.15, Math.sin(th) * r - 0.01);
  });
  const tw = pos.map(() => [rnd() * 6, 0.6 + rnd() * 1.4, 0.6 + rnd() * 0.8]);
  // constellations: short chains of near neighbours
  const lines: { obj: THREE.Line; on: number }[] = [];
  const used = new Set<number>();
  for (let c = 0; c < 6; c++) {
    let i = Math.floor(rnd() * n); while (used.has(i)) i = (i + 1) % n;
    const chain = [i]; used.add(i);
    for (let s = 0; s < 4; s++) {
      let best = -1, bd = 1e9;
      pos.forEach((p, j) => { if (used.has(j)) return; const d = p.distanceTo(pos[chain[chain.length - 1]]); if (d < bd && d > 0.008) { bd = d; best = j; } });
      if (best < 0 || bd > 0.06) break; chain.push(best); used.add(best);
    }
    const g = new THREE.BufferGeometry().setFromPoints(chain.map((j) => pos[j]));
    const obj = new THREE.Line(g, new THREE.LineBasicMaterial({ color: String(o.cor ?? "#ffe3a8"), transparent: true, opacity: 0 }));
    group.add(obj); lines.push({ obj, on: 0 });
  }
  return {
    group, h: 0, own: true,
    update(k, a, beats) {
      const lift = k.y + (1 - a) * -0.08;
      for (let i = 0; i < n; i++) {
        const [ph, sp, s] = tw[i];
        D.position.copy(pos[i]).setY(pos[i].y + lift); D.scale.setScalar(s * (0.7 + 0.3 * Math.sin(k.t * sp + ph)) * a + 0.0001);
        D.updateMatrix(); stars.setMatrixAt(i, D.matrix);
      }
      stars.instanceMatrix.needsUpdate = true;
      starM.emissiveIntensity = 3.5 + k.bands.high * 3;
      lines.forEach((l, i) => {
        l.on = follow(l.on, i < beats + Math.floor(k.prog * 2) ? 1 : 0, 0.5, k.dt);
        l.obj.position.y = lift;
        (l.obj.material as THREE.LineBasicMaterial).opacity = l.on * 0.9 * a;
      });
    },
  };
};

// ---------------------------------------------------------------- gotas: great drops falling into the sea (scarlet, then white as snow)
export const gotas: Factory = (o, rnd) => {
  const n = 6;
  const dropG = new THREE.LatheGeometry([[0, -0.004], [0.0024, -0.0026], [0.003, -0.0008], [0.0022, 0.0016], [0.0008, 0.004], [0, 0.0056]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
  const red = new THREE.Color(String(o.cor ?? "#b0001e")), white = new THREE.Color("#f4f6f8");
  const m = std(red, 0.08, 0.1, { emissive: red, emissiveIntensity: 0.25 });
  const group = new THREE.Group();
  const drops = Array.from({ length: n }, () => { const d = mesh(dropG, m); group.add(d); return { d, x: 0, z: 0, y: 1, v: 0, wait: rnd() * 4 }; });
  let whiten = 0;
  return {
    group, h: 0, own: true,
    update(k, a, beats) {
      whiten = follow(whiten, beats > 0 ? 1 : 0, 0.25, k.dt);
      m.color.copy(red).lerp(white, whiten); m.emissive.copy(red).lerp(white, whiten).multiplyScalar(0.25);
      for (const d of drops) {
        if (d.wait > 0) { d.wait -= k.dt; d.d.visible = false; continue; }
        if (d.y >= 1) { const th = Math.random() * 6.28, r = IR * 1.2 + Math.random() * (RR * 0.85 - IR * 1.2); d.x = Math.cos(th) * r; d.z = Math.sin(th) * r; d.y = k.y + 0.16; d.v = 0; }
        d.v += k.dt * 0.35; d.y -= d.v * k.dt;
        d.d.visible = a > 0.05; d.d.position.set(d.x, d.y, d.z); d.d.scale.set(2.2, 2.2 * (1 + d.v * 3), 2.2);
        if (d.y <= k.y) {
          k.ripple(d.x, d.z, 0.0035);
          const c = m.color;
          for (let q = 0; q < 10; q++) { const ang = Math.random() * 6.28; k.emit(P.droplet, d.x, k.y + 0.001, d.z, Math.cos(ang) * 0.025, 0.05 + Math.random() * 0.05, Math.sin(ang) * 0.025, 1, 0.0009, c); }
          d.y = 1; d.wait = 1.5 + Math.random() * 3.5;
        }
      }
    },
  };
};

// ---------------------------------------------------------------- areia: a dune of dust on the island, and the wind that lifts it
export const areia: Factory = (o, rnd) => {
  const group = new THREE.Group();
  const g = new THREE.LatheGeometry([[0, 0.022], [0.012, 0.019], [0.026, 0.011], [0.04, 0.004], [0.05, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 40, 0, Math.PI * 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (0.85 + 0.25 * Math.sin(p.getX(i) * 210 + 1) * Math.cos(p.getZ(i) * 170)) + Math.sin(p.getX(i) * 900) * 0.0004);
  g.computeVertexNormals();
  const sandC = new THREE.Color(String(o.cor ?? "#cdb07a"));
  const dune = mesh(g, std(sandC, 0.98)); group.add(dune);
  let swirl = 0, last = 0;
  const seed = rnd() * 6;
  return {
    group, h: 0.025,
    update(k, a, beats) {
      if (beats > last) { last = beats; swirl = 1; }
      swirl = follow(swirl, 0.15, 0.25, k.dt);
      const erode = Number(o.erode ?? 0) > 0 ? 1 - k.prog * 0.7 : 1;
      dune.position.y = k.y - 0.002; dune.scale.set(1, erode, 1); dune.rotation.y = seed;
      // a turning column of dust: points along a helix with tangential speed
      const rate = (12 + swirl * 90) * a;
      for (let q = 0; q < rate * k.dt * 3; q++) {
        const h = Math.random(), ang = Math.random() * 6.28 + k.t * 3, r = 0.006 + h * 0.02 * (0.5 + swirl);
        const x = Math.cos(ang) * r, z = Math.sin(ang) * r, y = k.y + 0.01 + h * (0.04 + swirl * 0.06) * erode;
        k.emit(P.spark, x, y, z, -Math.sin(ang) * 0.03, 0.01 + swirl * 0.02, Math.cos(ang) * 0.03, 0.7, 0.0011, sandC);
      }
    },
  };
};

// ---------------------------------------------------------------- pedra: the stone cut without hands; it falls at its beat and grows into a mountain
export const pedra: Factory = (_o, rnd) => {
  const g = new THREE.DodecahedronGeometry(0.016, 1);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); V.multiplyScalar(0.85 + 0.3 * Math.abs(Math.sin(V.x * 500 + V.y * 300 + rnd()))); p.setXYZ(i, V.x, V.y, V.z); }
  g.computeVertexNormals();
  const stone = mesh(g, std("#6c665e", 0.9, 0, { flatShading: true }));
  const group = new THREE.Group(); group.add(stone);
  let y = 0.4, v = 0, landed = false, last = 0, grow = 1;
  return {
    group, s: 2.0, h: 0, own: true,
    update(k, a, beats) {
      if (beats > last) { last = beats; if (!landed && y > 0.3) { y = k.y + 0.3; v = 0; } }
      if (last > 0 && !landed) {
        v += k.dt * 0.9; y -= v * k.dt;
        if (y <= k.y + 0.012) {
          landed = true; y = k.y + 0.012;
          for (let i = 0; i < 4; i++) k.ripple((Math.random() - 0.5) * 0.02, (Math.random() - 0.5) * 0.02, 0.006);
          for (let q = 0; q < 90; q++) { const ang = Math.random() * 6.28, sp = 0.03 + Math.random() * 0.06; k.emit(P.droplet, Math.cos(ang) * 0.016, k.y + 0.002, Math.sin(ang) * 0.016, Math.cos(ang) * sp, 0.08 + Math.random() * 0.12, Math.sin(ang) * sp, 1.4, 0.0013, k.foam); }
        }
      }
      if (landed) { grow = follow(grow, 1 + Math.max(0, k.prog - 0.5) * 1.6, 0.1, k.dt); y = k.y + 0.012 * grow; }
      stone.visible = last > 0;
      stone.position.set(0, y, 0); stone.scale.setScalar(grow * (0.5 + 0.5 * a));
      stone.rotation.x += landed ? 0 : k.dt * 2; stone.rotation.y += landed ? k.dt * 0.02 : k.dt * 1.4;
    },
  };
};

/** Branches of a tree as tubes along curves; returns the tips for leaves and blossoms. */
function branches(rnd: () => number, depth: number, from: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, out: { g: THREE.BufferGeometry[]; tips: THREE.Vector3[] }) {
  const end = from.clone().addScaledVector(dir, len);
  const mid = from.clone().lerp(end, 0.5).add(new THREE.Vector3((rnd() - 0.5) * len * 0.25, 0, (rnd() - 0.5) * len * 0.25));
  out.g.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, mid, end), 6, r, 6, false));
  if (depth === 0) { out.tips.push(end); return; }
  const k = depth > 2 ? 2 : 2 + (rnd() < 0.5 ? 1 : 0);
  for (let i = 0; i < k; i++) {
    const nd = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), (i / k) * Math.PI * 2 + rnd()).applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.5 + rnd() * 0.3).normalize();
    nd.lerp(dir, 0.35).normalize();
    branches(rnd, depth - 1, end, nd, len * 0.72, r * 0.64, out);
  }
  if (depth <= 2) out.tips.push(end);
}

// ---------------------------------------------------------------- figueira: the fig tree that does not blossom — and still the joy
export const figueira: Factory = (_o, rnd) => {
  const out = { g: [] as THREE.BufferGeometry[], tips: [] as THREE.Vector3[] };
  branches(rnd, 4, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 0.022, 0.0028, out);
  const group = new THREE.Group();
  const tree = new THREE.Group(); group.add(tree);
  const bark = std("#5a4530", 0.9);
  for (const g of out.g) tree.add(mesh(g, bark));
  const leafS = new THREE.Shape(); leafS.moveTo(0, 0); leafS.bezierCurveTo(0.003, 0.002, 0.004, 0.006, 0, 0.009); leafS.bezierCurveTo(-0.004, 0.006, -0.003, 0.002, 0, 0);
  const leafG = new THREE.ShapeGeometry(leafS, 6);
  const leafM = new THREE.MeshStandardMaterial({ color: "#7a6a3a", roughness: 0.8, side: THREE.DoubleSide });
  const n = out.tips.length * 3;
  const leaves = new THREE.InstancedMesh(leafG, leafM, n); tree.add(leaves);
  const budM = lit("#ffd27a", 3);
  const buds = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0013, 1), budM, out.tips.length); tree.add(buds);
  const L = Array.from({ length: n }, (_, i) => ({ tip: out.tips[i % out.tips.length], r: [rnd() * 6, rnd() * 6, rnd() * 6], s: 0.6 + rnd() * 0.6, d: rnd() }));
  const dry = new THREE.Color("#7a6a3a"), green = new THREE.Color("#5f8a3a"), fallC = new THREE.Color("#8a6a3a");
  let joy = 0, last = 0;
  return {
    group, s: 1.6, h: 0.08,
    update(k, a, beats) {
      if (beats > last) last = beats;
      joy = follow(joy, last > 0 ? 1 : 0, 0.15, k.dt);
      tree.position.y = k.y + 0.0025;
      tree.rotation.z = Math.sin(k.t * 0.4) * 0.015; tree.rotation.x = Math.sin(k.t * 0.33) * 0.01;
      leafM.color.copy(dry).lerp(green, joy);
      // before: a few dry leaves hang and fall; after: the tree is full of light
      L.forEach((l, i) => {
        const show = joy > 0.05 ? smooth((joy - l.d * 0.6) / 0.4) : (l.d < 0.18 ? 1 : 0);
        D.position.copy(l.tip); D.rotation.set(l.r[0], l.r[1], l.r[2]); D.scale.setScalar(Math.max(0.0001, show * l.s * a)); D.updateMatrix(); leaves.setMatrixAt(i, D.matrix);
      });
      leaves.instanceMatrix.needsUpdate = true;
      out.tips.forEach((t, i) => { D.position.copy(t); D.rotation.set(0, 0, 0); D.scale.setScalar(Math.max(0.0001, joy * (0.8 + 0.4 * Math.sin(k.t * 1.3 + i)) * a)); D.updateMatrix(); buds.setMatrixAt(i, D.matrix); });
      buds.instanceMatrix.needsUpdate = true;
      budM.emissiveIntensity = 2.5 + k.bands.high * 2;
      if (joy < 0.1 && Math.random() < k.dt * 0.8) { const t = out.tips[Math.floor(Math.random() * out.tips.length)]; k.emit(P.petal, t.x, t.y + tree.position.y, t.z, (Math.random() - 0.5) * 0.01, -0.005, (Math.random() - 0.5) * 0.01, 14, 0.0035, fallC); }
    },
  };
};

/** A curved petal (a bent, tapered strip). */
function petalGeo(len: number, w: number) {
  const g = new THREE.PlaneGeometry(w, len, 4, 8); g.translate(0, len / 2, 0);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / len, x = p.getX(i);
    p.setX(i, x * Math.sin(Math.PI * Math.min(1, y * 1.15)) * 1.1);
    p.setZ(i, -Math.pow(y, 2) * len * 0.35 - Math.abs(x) * 0.4);
  }
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- flor: a lily among thorns
export const flor: Factory = (o, rnd) => {
  const group = new THREE.Group();
  const c = new THREE.Color(String(o.cor ?? "#c0392b"));
  const stem = mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.004, 0.015, 0), new THREE.Vector3(0, 0.03, 0)), 10, 0.0009, 6), std("#3f6a2c", 0.7));
  group.add(stem);
  const bloom = new THREE.Group(); bloom.position.y = 0.03; group.add(bloom);
  const pm = new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, side: THREE.DoubleSide, emissive: c, emissiveIntensity: 0.25 });
  const petals = Array.from({ length: 6 }, (_, i) => { const p = mesh(petalGeo(0.014, 0.0065), pm); p.rotation.y = (i / 6) * Math.PI * 2; bloom.add(p); return p; });
  for (let i = 0; i < 5; i++) { const s = mesh(new THREE.CylinderGeometry(0.0002, 0.0002, 0.008, 4), std("#e8c26a", 0.5), false); s.position.y = 0.004; s.rotation.set(Math.sin(i) * 0.4, 0, Math.cos(i * 2) * 0.4); bloom.add(s); }
  // thorns: dark vines arching in from the rim, studded with spines
  const vine = std("#3a2a1e", 0.85);
  const spine = new THREE.ConeGeometry(0.0007, 0.0035, 5);
  for (let v = 0; v < 7; v++) {
    const th = (v / 7) * Math.PI * 2 + rnd() * 0.4, r0 = RR * 0.92, r1 = IR * 1.25;
    const a0 = new THREE.Vector3(Math.cos(th) * r0, -0.004, Math.sin(th) * r0), a1 = new THREE.Vector3(Math.cos(th + 0.5) * r1, 0.004, Math.sin(th + 0.5) * r1);
    const mid = a0.clone().lerp(a1, 0.5).setY(0.035 + rnd() * 0.02);
    const curve = new THREE.QuadraticBezierCurve3(a0, mid, a1);
    group.add(mesh(new THREE.TubeGeometry(curve, 24, 0.0011, 5), vine));
    const thorns = new THREE.InstancedMesh(spine, vine, 14);
    for (let i = 0; i < 14; i++) { const f = (i + 0.5) / 14; D.position.copy(curve.getPoint(f)); D.quaternion.setFromUnitVectors(UP, new THREE.Vector3(Math.sin(i * 2.4), Math.cos(i * 1.7), Math.cos(i * 2.4)).normalize()); D.scale.setScalar(1); D.updateMatrix(); thorns.setMatrixAt(i, D.matrix); }
    thorns.castShadow = true; group.add(thorns);
  }
  let shine = 0, last = 0;
  return {
    group, h: 0.05,
    update(k, a, beats) {
      if (beats > last) { last = beats; shine = 1; }
      shine = follow(shine, 0.2, 0.3, k.dt);
      group.position.y = k.y * 0.9;
      const open = smooth(0.15 + k.prog * 1.3);
      petals.forEach((p, i) => { p.rotation.set(-(0.15 + open * 1.05) + Math.sin(k.t * 0.8 + i) * 0.03, (i / 6) * Math.PI * 2, 0, "YXZ"); });
      bloom.rotation.y = k.t * 0.03;
      pm.emissiveIntensity = 0.2 + shine * 0.8 + k.bands.mid * 0.2;
      stem.position.y = 0; void a;
    },
  };
};

// ---------------------------------------------------------------- flores: water lilies (they bloom, or they wither)
export const flores: Factory = (o, rnd) => {
  const n = Number(o.n ?? 10), murchar = Number(o.murchar ?? 0) > 0;
  const group = new THREE.Group();
  const padG = new THREE.CircleGeometry(0.008, 24, 0.25, Math.PI * 2 - 0.25); padG.rotateX(-Math.PI / 2);
  const padM = std("#3d6a35", 0.6, 0, { side: THREE.DoubleSide });
  const fresh = new THREE.Color(String(o.cor ?? "#f2e8ee")), dead = new THREE.Color("#6a5236");
  const pm = new THREE.MeshStandardMaterial({ color: fresh, roughness: 0.6, side: THREE.DoubleSide, emissive: fresh, emissiveIntensity: 0.12 });
  const petalG = petalGeo(0.0065, 0.004);
  const items = Array.from({ length: n }, () => {
    const g = new THREE.Group(); g.add(mesh(padG, padM, false));
    const bloom = new THREE.Group(); bloom.position.y = 0.0008; g.add(bloom);
    const petals = Array.from({ length: 8 }, (_, i) => { const p = mesh(petalG, pm, false); p.rotation.y = (i / 8) * Math.PI * 2; bloom.add(p); return p; });
    bloom.visible = rnd() < 0.75;
    group.add(g);
    return { g, petals, s: [rnd() * 6.28, IR * 1.3 + rnd() * (RR * 0.88 - IR * 1.3), rnd()] };
  });
  return {
    group, h: 0.01,
    update(k, a) {
      const p = murchar ? smooth(k.prog * 1.2) : 0, open = murchar ? 1 : smooth(0.2 + k.prog * 1.2);
      pm.color.copy(fresh).lerp(dead, p); pm.emissiveIntensity = 0.12 * (1 - p);
      for (const it of items) {
        const [th0, r, w] = it.s, th = th0 + k.t * 0.015;
        floatOn(it.g, k, Math.cos(th) * r, Math.sin(th) * r, 0, th + w * 6, 1);
        it.g.scale.setScalar(a * 1.6);
        it.petals.forEach((pt, i) => pt.rotation.set(-(0.3 + open * 0.9) - p * 0.9, (i / 8) * Math.PI * 2, 0, "YXZ"));
      }
    },
  };
};

// ---------------------------------------------------------------- correntes: chains (from the abyss, of gold from above, or breaking at the beats)
export const correntes: Factory = (o, rnd) => {
  const tipo = String(o.tipo ?? "abismo"), n = Number(o.n ?? 4);
  const ouro = tipo === "ouro";
  const mat = ouro ? std("#e2b54c", 0.22, 1, { emissive: "#7a4a10", emissiveIntensity: 0.35 }) : std("#3a3734", 0.45, 0.85);
  const per = 26, link = new THREE.TorusGeometry(0.0032, 0.00085, 6, 12);
  link.scale(1, 1.45, 1);
  const inst = new THREE.InstancedMesh(link, mat, n * per); inst.castShadow = true;
  const group = new THREE.Group(); group.add(inst);
  const strands = Array.from({ length: n }, (_, i) => {
    const th = (i / n) * Math.PI * 2 + rnd() * 0.5;
    return { th, r: MID + (rnd() - 0.5) * 0.03, w: rnd() * 6, broke: -1, v: Array.from({ length: per }, () => new THREE.Vector3()), p: Array.from({ length: per }, () => new THREE.Vector3()) };
  });
  const a0 = new THREE.Vector3(), a1 = new THREE.Vector3(), c = new THREE.Vector3();
  const curve = new THREE.QuadraticBezierCurve3(a0, c, a1);
  const q = new THREE.Quaternion(), qt = new THREE.Quaternion(), tan = new THREE.Vector3();
  let last = 0;
  return {
    group, h: 0.07,
    update(k, a, beats) {
      if (tipo === "quebrar" && beats > last) {
        for (let b = last; b < beats && b < n; b++) { const s = strands[b]; s.broke = 0; s.v.forEach((v) => v.set((Math.random() - 0.5) * 0.04, Math.random() * 0.03, (Math.random() - 0.5) * 0.04)); }
        last = beats;
      }
      strands.forEach((s, i) => {
        const sway = Math.sin(k.t * 0.6 + s.w) * 0.006;
        if (ouro) {                       // cords of love, let down from above to the heart on the island
          a0.set(Math.cos(s.th) * RR * 0.9, k.y + 0.16, Math.sin(s.th) * RR * 0.9 - 0.02);
          a1.set(Math.cos(s.th) * 0.006, k.y + 0.022, Math.sin(s.th) * 0.006);
          c.copy(a0).lerp(a1, 0.5).add(V.set(sway, -0.02, 0));
        } else {                          // rising out of the dark up through the surface
          a0.set(Math.cos(s.th) * s.r, 0.0, Math.sin(s.th) * s.r);
          a1.set(Math.cos(s.th + 0.25) * (s.r - 0.012), k.y + 0.06 + Math.sin(k.t * 0.4 + s.w) * 0.008, Math.sin(s.th + 0.25) * (s.r - 0.012));
          c.copy(a0).lerp(a1, 0.5).add(V.set(sway, 0, -sway));
        }
        for (let j = 0; j < per; j++) {
          const f = j / (per - 1), idx = i * per + j;
          if (s.broke >= 0 && f > 0.45) {                 // the freed links fall and sink
            if (s.broke === 0 && j === per - 1) s.broke = 1;
            const pp = s.p[j];
            if (pp.lengthSq() === 0) pp.copy(curve.getPoint(f));
            s.v[j].y -= k.dt * (pp.y > k.y ? 0.3 : 0.03); s.v[j].multiplyScalar(pp.y > k.y ? 1 : 0.97);
            pp.addScaledVector(s.v[j], k.dt); pp.y = Math.max(0.002, pp.y);
            D.position.copy(pp); D.rotation.set(k.t + j, j, 0); D.scale.setScalar(a);
          } else {
            curve.getPoint(f, D.position); curve.getTangent(f, tan);
            q.setFromUnitVectors(UP, tan); qt.setFromAxisAngle(UP, j % 2 ? Math.PI / 2 : 0); D.quaternion.copy(q).multiply(qt);
            D.scale.setScalar(a);
          }
          D.updateMatrix(); inst.setMatrixAt(idx, D.matrix);
        }
      });
      inst.instanceMatrix.needsUpdate = true;
      if (ouro) mat.emissiveIntensity = 0.3 + k.bands.level * 0.4;
    },
  };
};

