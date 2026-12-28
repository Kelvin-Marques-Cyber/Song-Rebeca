/**
 * Things of the stages: boats, crowns, floating lanterns, candles, a book, a backpack with a Bible
 * inside, a filament bulb, an hourglass, clocks, a radio mast, a mirror and its shards, the veil of
 * the temple, a live coal on the altar, a night train.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { P } from "../fx";
import { floatOn, follow, IR, lit, MID, mesh, RR, smooth, std, type Factory } from "../stage";

const V = new THREE.Vector3();
const op = (m: THREE.Mesh) => (m.material as THREE.ShaderMaterial).uniforms.uOpacity;

/** A small hull lofted from U-shaped sections, open at the deck. */
function hull(L: number, W: number, H: number) {
  const n = 16, m = 9, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, z = (u - 0.5) * L;
    const w = (W / 2) * Math.pow(Math.max(0, 1 - Math.pow(2 * u - 1, 4)), 0.5) * (u > 0.5 ? 1 - (u - 0.5) * 0.9 : 1);
    const d = H * (0.75 + 0.25 * Math.sin(u * Math.PI));
    const sheer = H * 0.25 * Math.pow(2 * u - 1, 2);
    for (let j = 0; j <= m; j++) {
      const a = (j / m - 0.5) * Math.PI;
      pos.push(Math.sin(a) * w, -Math.cos(a) * d + d + sheer, z);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a = i * (m + 1) + j, b = a + m + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function paperBoat() {
  // the folded hat-boat: two sloped sides, two end points, a triangular sail on each face
  const v = [
    -0.009, 0.0045, 0, 0.009, 0.0045, 0, -0.0055, 0, 0.0018, 0.0055, 0, 0.0018, -0.0055, 0, -0.0018, 0.0055, 0, -0.0018, 0, 0.011, 0.0004, 0, 0.011, -0.0004,
  ];
  const f = [0, 2, 3, 0, 3, 1, 0, 1, 5, 0, 5, 4, 2, 4, 5, 2, 5, 3, 0, 6, 1, 1, 7, 0, 0, 2, 4, 1, 5, 3];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.setIndex(f);
  const ng = g.toNonIndexed(); ng.computeVertexNormals();
  return ng;
}

// ---------------------------------------------------------------- barco: fishing boat, rowboat, ship, paper boats
export const barco: Factory = (o, rnd, kit) => {
  const tipo = String(o.tipo ?? "pesca"), n = tipo === "papel" ? Number(o.n ?? 6) : 1;
  const group = new THREE.Group(), glow = new THREE.Group();
  const wood = std("#6a4a2f", 0.75, 0, { side: THREE.DoubleSide }), dark = std("#3a2a1c", 0.8);
  const boats: { g: THREE.Group; s: number[]; lamp?: THREE.Mesh }[] = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group();
    let lamp: THREE.Mesh | undefined;
    if (tipo === "papel") {
      g.add(mesh(paperBoat(), new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.9, side: THREE.DoubleSide, flatShading: true })));
    } else {
      const big = tipo === "navio";
      const L = big ? 0.06 : tipo === "bote" ? 0.026 : 0.04, W = L * (big ? 0.32 : 0.38), H = L * 0.2;
      g.add(mesh(hull(L, W, H), wood));
      const deck = mesh(new THREE.BoxGeometry(W * 0.8, 0.0008, L * 0.7), dark); deck.position.y = H * 0.85; g.add(deck);
      if (tipo !== "bote") {
        const mh = L * (big ? 0.9 : 0.85);
        const mast = mesh(new THREE.CylinderGeometry(0.0007, 0.0009, mh, 8), dark); mast.position.set(0, H + mh / 2, L * 0.08); g.add(mast);
        const sg = new THREE.PlaneGeometry(L * 0.5, mh * 0.7, 8, 8);
        const sp = sg.attributes.position as THREE.BufferAttribute;
        for (let q = 0; q < sp.count; q++) sp.setZ(q, Math.sin((sp.getX(q) / (L * 0.5) + 0.5) * Math.PI) * L * 0.05);
        sg.computeVertexNormals();
        const sail = mesh(sg, new THREE.MeshStandardMaterial({ color: "#e6d8b8", roughness: 0.85, side: THREE.DoubleSide }));
        sail.rotation.y = Math.PI / 2; sail.position.set(0, H + mh * 0.52, L * 0.08 - L * 0.02); g.add(sail);
        if (big) { const s2 = sail.clone(); s2.scale.setScalar(0.7); s2.position.z -= L * 0.3; s2.position.y -= mh * 0.1; g.add(s2); }
      } else {
        for (const s of [-1, 1]) { const oar = mesh(new THREE.CylinderGeometry(0.0004, 0.0004, 0.03, 6), dark); oar.rotation.z = s * 1.2; oar.position.set(s * 0.011, H * 0.9, 0); g.add(oar); }
        lamp = mesh(new THREE.SphereGeometry(0.0018, 10, 8), lit("#ffcf7a", 3), false);
        lamp.position.set(0, H + 0.008, L * 0.32); g.add(lamp);
        const post = mesh(new THREE.CylinderGeometry(0.0003, 0.0003, 0.008, 5), dark); post.position.set(0, H + 0.004, L * 0.32); g.add(post);
      }
    }
    const halo = kit.halo(tipo === "bote" ? "#ffcf7a" : "#ffffff", tipo === "bote" ? 0.05 : 0.01, 0); glow.add(halo);
    group.add(g);
    boats.push({ g, s: [rnd() * 6.28, i / n, rnd()], lamp: lamp ? halo : undefined });
  }
  let calm = 0, last = 0, wakeAcc = 0;
  const dir = Number(o.dir ?? -1);
  return {
    group, glow, h: 0.02,
    update(k, a, beats) {
      if (beats > last) last = beats;
      calm = follow(calm, tipo === "pesca" && last > 0 ? 1 : 0, 0.3, k.dt);
      wakeAcc += k.dt;
      for (const b of boats) {
        const [th0, f, w] = b.s;
        let th: number, r: number;
        if (tipo === "papel") {                                  // carried on a spiral by a current they do not choose
          const c = (k.t * 0.012 + f) % 1;
          r = RR * 0.9 + (IR * 1.3 - RR * 0.9) * c;
          th = th0 + k.t * 0.09 + c * 5;
          b.g.scale.setScalar(1.8 * a * smooth(Math.min(c, 1 - c) * 8));
        } else {
          const back = tipo === "bote" ? Math.max(0, 1 - k.prog * 1.4) : 0;
          r = tipo === "bote" ? MID + 0.015 * back : MID;
          th = th0 + dir * k.t * (tipo === "navio" ? 0.05 : 0.07);
          b.g.scale.setScalar((0.5 + 0.5 * a) * (tipo === "navio" ? 1.3 : 1.7));
        }
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        const storm = 1 + Math.min(1, k.amp > 0.005 ? (k.amp - 0.005) * 250 : 0) * (1 - calm);
        const span = tipo === "papel" ? 0.012 : tipo === "navio" ? 0.05 : 0.04;
        floatOn(b.g, k, x, z, 0.001, -th + (dir < 0 ? 0 : Math.PI), 0.55 + 0.35 * (storm - 1), span);
        b.g.rotation.z += Math.sin(k.t * 0.7 + w * 9) * 0.03 * storm * (1 - calm * 0.8);
        if (b.lamp) {
          b.g.updateMatrixWorld(); V.set(0, 0.0128, 0.0083).applyMatrix4(b.g.matrix);
          b.lamp.position.copy(V); op(b.lamp).value = (0.6 + 0.2 * Math.sin(k.t * 7) + (last > 0 ? 0.6 : 0)) * a;
        }
        if (wakeAcc > 0.25 && a > 0.5) k.emit(P.foam, x, 0, z, 0, 0, 0, 1.6, 0.004, k.foam);
      }
      if (wakeAcc > 0.25) wakeAcc = 0;
    },
  };
};

/** A crown band with points, open, double sided. */
function crownGeo(r: number, h: number, pts: number) {
  const seg = pts * 8, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2, tri = 1 - Math.abs(((i / seg) * pts * 2) % 2 - 1);
    const top = h * (0.5 + 0.5 * tri);
    pos.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * r * 1.04, top, Math.sin(a) * r * 1.04);
  }
  for (let i = 0; i < seg; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- coroas: crowns that sink, burn, or are cast down
export const coroas: Factory = (o, rnd) => {
  const n = Number(o.n ?? 6), modo = String(o.modo ?? "lancar"), papel = String(o.tipo ?? "ouro") === "papel";
  const group = new THREE.Group();
  const items: { g: THREE.Group; m: THREE.MeshStandardMaterial; s: number[]; fall: number }[] = [];
  for (let i = 0; i < n; i++) {
    const m = papel ? std("#e9dcc0", 0.9, 0, { side: THREE.DoubleSide, emissive: "#ff6a1a", emissiveIntensity: 0 }) : std("#e2b54c", 0.22, 1, { side: THREE.DoubleSide, emissive: "#7a4a10", emissiveIntensity: 0.15 });
    const g = new THREE.Group();
    g.add(mesh(crownGeo(0.0062, 0.0072, papel ? 5 : 7), m));
    if (!papel) for (let q = 0; q < 7; q++) {
      const a = (q / 7) * Math.PI * 2 + Math.PI / 14;
      const gem = mesh(new THREE.SphereGeometry(0.0007, 8, 6), lit(q % 2 ? "#c8102e" : "#2a6cff", 1.2), false);
      gem.position.set(Math.cos(a) * 0.0066, 0.0072, Math.sin(a) * 0.0066); g.add(gem);
    }
    group.add(g);
    items.push({ g, m, s: [(i / n) * Math.PI * 2 + rnd() * 0.4, MID + (rnd() - 0.5) * 0.03, rnd()], fall: 0 });
  }
  let last = 0;
  return {
    group, h: 0.02,
    update(k, a, beats) {
      last = beats;
      items.forEach((it, i) => {
        const [th0, r0, w] = it.s;
        // which crowns have gone: cast (two per beat), sunk with the song (pride), or burnt (one per beat)
        const gone = modo === "lancar" ? i < last * 2 : modo === "afundar" ? k.prog > 0.15 + (i / n) * 0.7 : i < last * 2;
        it.fall = follow(it.fall, gone ? 1 : 0, modo === "queimar" ? 0.25 : 0.35, k.dt);
        const f = smooth(it.fall);
        const th = th0 + k.t * 0.03;
        const r = modo === "lancar" ? r0 + (IR * 1.05 - r0) * Math.min(1, f * 1.6) : r0;
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        floatOn(it.g, k, x, z, 0.0012 + (modo === "queimar" ? 0 : f * Math.max(0.01, k.y) * 0.9), th, 1);
        it.g.rotation.x += f * 0.5 * (w - 0.5);
        if (modo === "queimar") {
          it.m.color.set("#e9dcc0").lerp(new THREE.Color("#1a1410"), f);
          it.m.emissiveIntensity = f > 0.05 && f < 0.9 ? 1.6 * (0.6 + 0.4 * Math.sin(k.t * 13 + i)) : 0;
          it.g.scale.set(1.9 * a * (1 - f * 0.25), 1.9 * a * (1 - f * 0.9), 1.9 * a * (1 - f * 0.25));
          if (f > 0.05 && f < 0.95 && Math.random() < k.dt * 12) k.emit(P.ember, x, k.y + 0.006, z, (Math.random() - 0.5) * 0.01, 0.025 + Math.random() * 0.02, (Math.random() - 0.5) * 0.01, 2.2, 0.0014, new THREE.Color("#ff8a3a"));
        } else it.g.scale.setScalar(a * 1.9);
        if (f > 0.02 && f < 0.6 && Math.random() < k.dt * 1.5) k.ripple(x, z, 0.0015);
      });
    },
  };
};

// ---------------------------------------------------------------- lanternas: little floating lights
export const lanternas: Factory = (o, rnd, kit) => {
  const n = Number(o.n ?? 8), apagar = Number(o.apagar ?? 0) > 0;
  const group = new THREE.Group(), glow = new THREE.Group();
  const paper = new THREE.LatheGeometry([[0.0012, 0], [0.0032, 0.0008], [0.0036, 0.003], [0.003, 0.0058], [0.0016, 0.0066]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
  const lotus = new THREE.CylinderGeometry(0.0042, 0.0034, 0.0012, 10);
  const items: { g: THREE.Group; m: THREE.MeshStandardMaterial; halo: THREE.Mesh; s: number[]; on: number }[] = [];
  for (let i = 0; i < n; i++) {
    const c = new THREE.Color().setHSL(0.07 + rnd() * 0.04, 0.85, 0.6);
    const m = std(c, 0.8, 0, { emissive: c, emissiveIntensity: 2.2, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
    const g = new THREE.Group();
    const base = mesh(lotus, std("#c9b48a", 0.8)); g.add(base);
    const shade = mesh(paper, m, false); shade.position.y = 0.0006; g.add(shade);
    group.add(g);
    const halo = kit.halo(c, 0.06, 0.7); glow.add(halo);
    items.push({ g, m, halo, s: [rnd() * 6.28, IR * 1.3 + rnd() * (RR * 0.88 - IR * 1.3), rnd(), 0.02 + rnd() * 0.03], on: 1 });
  }
  return {
    group, glow, h: 0.01,
    update(k, a, beats) {
      items.forEach((it, i) => {
        const [th0, r, w, sp] = it.s;
        const th = th0 + k.t * sp;
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        floatOn(it.g, k, x, z, 0.0004, th, 1);
        it.g.scale.setScalar(a * 1.8);
        const out = apagar && i < beats * 2;
        it.on = follow(it.on, out ? 0 : 1, out ? 0.7 : 1, k.dt);
        const fl = 0.8 + 0.2 * Math.sin(k.t * (9 + w * 5) + i) * Math.sin(k.t * 3.3 + w * 7);
        it.m.emissiveIntensity = 2.2 * fl * it.on + 0.05;
        it.halo.position.set(x, it.g.position.y + 0.007, z);
        op(it.halo).value = 0.7 * fl * it.on * a;
        if (out && it.on > 0.2 && Math.random() < k.dt * 8) k.emit(P.dust, x, k.y + 0.008, z, 0, 0, 0, 3, 0.0018, new THREE.Color("#8a8580"));
      });
    },
  };
};

// ---------------------------------------------------------------- vela: candles (one small light, or several that burn down)
export const vela: Factory = (o, _rnd, kit) => {
  const n = Number(o.n ?? 1), derreter = Number(o.derreter ?? 0) > 0;
  const group = new THREE.Group(), glow = new THREE.Group();
  const wax = std("#efe2c4", 0.65, 0, { emissive: "#ffb060", emissiveIntensity: 0.08 });
  const flameG = new THREE.LatheGeometry([[0, 0], [0.0011, 0.0012], [0.0012, 0.0024], [0.0006, 0.0042], [0, 0.0056]].map(([x, y]) => new THREE.Vector2(x, y)), 12);
  const items: { body: THREE.Mesh; flame: THREE.Mesh; wick: THREE.Mesh; halo: THREE.Mesh; s: number[] }[] = [];
  for (let i = 0; i < n; i++) {
    const hgt = n === 1 ? 0.022 : 0.012 + (i % 3) * 0.004;
    const body = mesh(new THREE.CylinderGeometry(0.0034, 0.0036, hgt, 18), wax); body.geometry.translate(0, hgt / 2, 0);
    const wick = mesh(new THREE.CylinderGeometry(0.00025, 0.00025, 0.002, 4), std("#1a1410", 0.9), false);
    const flame = mesh(flameG, lit("#ffc46b", 4), false);
    group.add(body, wick, flame);
    const halo = kit.halo("#ffb050", n === 1 ? 0.11 : 0.05, 0.9); glow.add(halo);
    const a = n === 1 ? 0 : (i / n) * Math.PI * 2;
    items.push({ body, flame, wick, halo, s: [Math.cos(a) * (n === 1 ? 0 : IR * 0.55), Math.sin(a) * (n === 1 ? 0 : IR * 0.55), hgt, Math.random() * 10] });
  }
  let bright = 0, last = 0;
  return {
    group, glow, h: 0.03, s: n === 1 ? 2.3 : 1.7,
    update(k, a, beats) {
      if (beats > last) { last = beats; bright = 1; }
      bright = follow(bright, beats > 0 ? 0.35 : 0, 0.2, k.dt);
      const top = k.y + 0.0025;
      for (const it of items) {
        const [x, z, hgt, s] = it.s;
        const left = derreter ? 1 - k.prog * 0.8 : 1;
        it.body.scale.set(1, left, 1); it.body.position.set(x, top, z);
        const h = top + hgt * left;
        it.wick.position.set(x, h + 0.0008, z);
        const fl = 1 + 0.12 * Math.sin(k.t * 17 + s) * Math.sin(k.t * 7.3 + s * 2) + k.bands.level * 0.1;
        it.flame.position.set(x + Math.sin(k.t * 2.3 + s) * 0.0002, h + 0.0012, z);
        it.flame.scale.set(1, fl * (1 + bright * 0.4), 1);
        it.halo.position.set(x, h + 0.004, z);
        op(it.halo).value = (0.7 + bright * 0.8) * fl * a * (derreter && left < 0.25 ? left * 4 : 1);
      }
    },
  };
};

// ---------------------------------------------------------------- livro: an open book whose letters rise as light
export const livro: Factory = (o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const book = new THREE.Group(); group.add(book);
  const cover = mesh(new THREE.BoxGeometry(0.034, 0.0012, 0.024), std("#4a261b", 0.6)); book.add(cover);
  const paperM = std("#efe5cc", 0.85, 0, { emissive: "#ffe2a8", emissiveIntensity: 0.15 });
  for (const s of [-1, 1]) { const blk = mesh(new THREE.BoxGeometry(0.0158, 0.0034, 0.0225), paperM); blk.position.set(s * 0.0082, 0.0021, 0); blk.rotation.z = s * -0.08; book.add(blk); }
  const pg = new THREE.PlaneGeometry(0.0156, 0.022, 10, 1); pg.translate(0.0078, 0, 0); pg.rotateX(-Math.PI / 2);
  const base = Float32Array.from((pg.attributes.position as THREE.BufferAttribute).array as Float32Array);
  const page = mesh(pg, new THREE.MeshStandardMaterial({ color: "#f3ead2", roughness: 0.85, side: THREE.DoubleSide, emissive: "#ffe2a8", emissiveIntensity: 0.2 }), false);
  page.position.y = 0.0039; book.add(page);
  const halo = kit.halo("#ffe0a0", 0.08, 0.5); glow.add(halo);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.12, 20, 1, true), kit.mat("#ffe3b0", 0.25, "beam")); glow.add(beam);
  let turnT = 0, glowUp = 0, last = 0;
  const gold = new THREE.Color("#ffd98a");
  return {
    group, s: 2.2, glow, h: 0.012,
    update(k, a, beats) {
      if (beats > last) { last = beats; glowUp = 1; turnT = 0; }
      glowUp = follow(glowUp, 0.3, 0.3, k.dt);
      turnT += k.dt;
      if (turnT > 7) turnT = 0;
      const top = k.y + 0.0025;
      book.position.set(0, top, 0.004); book.rotation.y = 0.15;
      const ph = Math.min(1, turnT / 1.6), ang = smooth(ph) * Math.PI;
      const arr = (pg.attributes.position as THREE.BufferAttribute).array as Float32Array;
      for (let q = 0; q < arr.length; q += 3) {        // the page lifts from the spine and curls over
        const x = base[q], f = x / 0.0156, bend = ang + Math.sin(ph * Math.PI) * 0.6 * f;
        arr[q] = Math.cos(bend) * x; arr[q + 1] = Math.sin(bend) * x * (1 - 0.1 * f); arr[q + 2] = base[q + 2];
      }
      pg.attributes.position.needsUpdate = true; pg.computeVertexNormals();
      paperM.emissiveIntensity = 0.15 + glowUp * 0.5 + k.bands.high * 0.2;
      halo.position.set(0, top + 0.012, 0.004); op(halo).value = (0.25 + glowUp * 0.6) * a;
      beam.position.set(0, top + 0.06, 0.004); op(beam).value = (0.08 + glowUp * 0.3) * a;
      if (Math.random() < k.dt * (3 + glowUp * 20) * a) k.emit(P.glyph, (Math.random() - 0.5) * 0.03, top + 0.006, 0.004 + (Math.random() - 0.5) * 0.02, 0, 0, 0, 6, 0.0035, gold);
    },
  };
};

// ---------------------------------------------------------------- mochila: the backpack with the forgotten Bible inside
export const mochila: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const bag = new THREE.Group(); group.add(bag);
  const canvas = std("#4f5d43", 0.92), strap = std("#2e3426", 0.9);
  const body = mesh(new RoundedBoxGeometry(0.022, 0.026, 0.012, 3, 0.004), canvas); body.position.y = 0.013; bag.add(body);
  const pocket = mesh(new RoundedBoxGeometry(0.016, 0.011, 0.005, 2, 0.002), canvas); pocket.position.set(0, 0.009, 0.0072); bag.add(pocket);
  for (const s of [-1, 1]) { const st = mesh(new THREE.TorusGeometry(0.008, 0.0011, 6, 16, Math.PI), strap); st.rotation.y = Math.PI / 2; st.position.set(s * 0.006, 0.014, -0.0062); bag.add(st); }
  const flapPiv = new THREE.Group(); flapPiv.position.set(0, 0.026, -0.006); bag.add(flapPiv);
  const flap = mesh(new RoundedBoxGeometry(0.0225, 0.0016, 0.013, 2, 0.0007), canvas); flap.position.set(0, 0, 0.0062); flapPiv.add(flap);
  const bible = mesh(new THREE.BoxGeometry(0.014, 0.019, 0.004), std("#1d1712", 0.6, 0, { emissive: "#ffd080", emissiveIntensity: 0 }));
  bible.position.set(0, 0.018, 0); bag.add(bible);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.013, 0.14, 18, 1, true), kit.mat("#ffe0a0", 0, "beam")); glow.add(beam);
  const halo = kit.halo("#ffd890", 0.06, 0); glow.add(halo);
  let open = 0, last = 0;
  const gold = new THREE.Color("#ffd98a");
  return {
    group, s: 2.3, glow, h: 0.03,
    update(k, a, beats) {
      last = beats;
      open = follow(open, last > 0 ? 1 : 0, 0.5, k.dt);
      const top = k.y + 0.0025;
      bag.position.set(0, top, 0); bag.rotation.set(-0.08, 0.35, 0.05);
      flapPiv.rotation.x = -open * 2.1;
      bible.position.y = 0.018 + open * 0.009;
      (bible.material as THREE.MeshStandardMaterial).emissiveIntensity = open * (0.6 + k.bands.level * 0.4);
      beam.position.set(0, top + 0.1, 0); op(beam).value = open * 0.35 * a;
      halo.position.set(0, top + 0.032, 0); op(halo).value = open * 0.7 * a;
      if (open > 0.5 && Math.random() < k.dt * 14) k.emit(P.glyph, (Math.random() - 0.5) * 0.012, top + 0.03, (Math.random() - 0.5) * 0.008, 0, 0, 0, 6, 0.003, gold);
    },
  };
};

// ---------------------------------------------------------------- lâmpada: a filament bulb hanging over the water
export const lampada: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const swing = new THREE.Group(); group.add(swing);
  const wire = mesh(new THREE.CylinderGeometry(0.0003, 0.0003, 0.3, 5), std("#151210", 0.6), false); wire.position.y = 0.15; swing.add(wire);
  const capM = std("#8a6a3a", 0.35, 0.9);
  const cap = mesh(new THREE.CylinderGeometry(0.0024, 0.0028, 0.005, 14), capM); cap.position.y = -0.0025; swing.add(cap);
  const bulbG = new THREE.LatheGeometry([[0.0022, 0], [0.0045, -0.004], [0.0062, -0.009], [0.0058, -0.0135], [0.0035, -0.0165], [0, -0.0172]].map(([x, y]) => new THREE.Vector2(x, y)), 22);
  const glass = mesh(bulbG, std("#fff2d6", 0.05, 0.1, { transparent: true, opacity: 0.28, emissive: "#ffb565", emissiveIntensity: 0.25 }), false);
  glass.position.y = -0.005; swing.add(glass);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) { const f = i / 24; pts.push(new THREE.Vector3(Math.sin(f * Math.PI * 6) * 0.0016, -0.008 - f * 0.006 - Math.cos(f * Math.PI * 6) * 0.0005, Math.cos(f * Math.PI * 3) * 0.001)); }
  const fil = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.00018, 4), lit("#ffb85c", 6), false); swing.add(fil);
  const halo = kit.halo("#ffb565", 0.1, 0.9); glow.add(halo);
  let flick = 0, last = 0;
  return {
    group, s: 2.0, glow, h: 0, own: true,
    update(k, a, beats) {
      if (beats > last) { last = beats; flick = 1; }
      flick = follow(flick, 0, 0.9, k.dt);
      const y = k.y + 0.055 + (1 - a) * 0.15;
      swing.position.set(0, y, 0.006);
      swing.rotation.set(Math.sin(k.t * 0.7) * 0.06, 0, Math.sin(k.t * 0.53) * 0.05);
      const fl = flick > 0.1 ? (Math.sin(k.t * 40) > 0 ? 1 : 0.2) : 1;
      (fil.material as THREE.MeshStandardMaterial).emissiveIntensity = (4 + k.bands.level * 3 + (last > 0 ? 2 : 0)) * fl;
      swing.updateMatrixWorld(); V.set(0, -0.012, 0).applyMatrix4(swing.matrix);
      halo.position.copy(V); op(halo).value = (0.6 + (last > 0 ? 0.4 : 0)) * fl * a;
    },
  };
};

// ---------------------------------------------------------------- ampulheta: an hourglass; sand runs, it turns over at its beats
export const ampulheta: Factory = (o) => {
  const group = new THREE.Group();
  const glassG = new THREE.LatheGeometry([[0.0001, -0.014], [0.0072, -0.0128], [0.0082, -0.008], [0.0055, -0.003], [0.0012, -0.0004], [0.0012, 0.0004], [0.0055, 0.003], [0.0082, 0.008], [0.0072, 0.0128], [0.0001, 0.014]].map(([x, y]) => new THREE.Vector2(x, y)), 28);
  const hg = new THREE.Group(); group.add(hg);
  hg.add(mesh(glassG, std("#dff2ff", 0.04, 0.1, { transparent: true, opacity: 0.22, side: THREE.DoubleSide }), false));
  const woodM = std(String(o.madeira ?? "#5c3c24"), 0.6);
  for (const s of [-1, 1]) { const d = mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.0022, 24), woodM); d.position.y = s * 0.0152; hg.add(d); }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const p = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.03, 6), woodM); p.position.set(Math.cos(a) * 0.0092, 0, Math.sin(a) * 0.0092); hg.add(p); }
  const sandC = new THREE.Color(String(o.areia ?? "#e0c48a"));
  const sandM = std(sandC, 0.95, 0, { emissive: sandC, emissiveIntensity: 0.12 });
  const topG = new THREE.ConeGeometry(0.0068, 0.009, 24); topG.rotateX(Math.PI); topG.translate(0, 0.0045, 0);
  const botG = new THREE.ConeGeometry(0.0075, 0.007, 24); botG.translate(0, 0.0035, 0);
  const sTop = mesh(topG, sandM, false); sTop.position.y = 0.0008; hg.add(sTop);
  const sBot = mesh(botG, sandM, false); sBot.position.y = -0.0135; hg.add(sBot);
  const stream = mesh(new THREE.CylinderGeometry(0.00025, 0.00025, 0.013, 5), sandM, false); stream.position.y = -0.0068; hg.add(stream);
  let flipT = 0, flipping = -1, last = 0, side = 1;
  return {
    group, s: 2.2, h: 0.032,
    update(k, a, beats) {
      if (beats > last) { last = beats; flipping = 0; }
      const span = Number(o.dur ?? 45);
      if (flipping >= 0) {
        flipping += k.dt / 1.4;
        hg.rotation.z = (side > 0 ? 0 : Math.PI) + smooth(Math.min(1, flipping)) * Math.PI;
        if (flipping >= 1) { flipping = -1; side = -side; flipT = k.songT; hg.rotation.z = side > 0 ? 0 : Math.PI; }
      }
      const p = Math.min(1, Math.max(0, (k.songT - flipT) / span));
      // the sand of the upper bulb drains into the lower one (world-up, whichever way it stands)
      const upper = side > 0 ? sTop : sBot, lower = side > 0 ? sBot : sTop;
      upper.scale.set(Math.sqrt(1 - p) + 0.001, (1 - p) + 0.001, Math.sqrt(1 - p) + 0.001);
      lower.scale.set(Math.sqrt(p) + 0.001, p + 0.001, Math.sqrt(p) + 0.001);
      stream.visible = p < 0.995 && flipping < 0;
      hg.position.set(0, k.y + 0.0025 + 0.0162, 0);
      hg.rotation.y = k.t * 0.05;
      hg.scale.setScalar(0.6 + 0.4 * a);
    },
  };
};

/** A clock face painted on a canvas (numerals and ticks), for a disc or an annulus. */
function faceTexture(annulus: boolean, roman: boolean, ink: string, paper: string) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const x = c.getContext("2d")!;
  x.fillStyle = paper; x.fillRect(0, 0, 512, 512);
  x.translate(256, 256);
  const R = 250;
  x.strokeStyle = ink; x.fillStyle = ink;
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
    x.lineWidth = big ? 5 : 2;
    x.beginPath(); x.moveTo(Math.sin(a) * R * 0.94, -Math.cos(a) * R * 0.94); x.lineTo(Math.sin(a) * R * (big ? 0.84 : 0.89), -Math.cos(a) * R * (big ? 0.84 : 0.89)); x.stroke();
  }
  const rn = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  x.font = `600 ${annulus ? 44 : 50}px "Cormorant Garamond", Georgia, serif`; x.textAlign = "center"; x.textBaseline = "middle";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, rr = R * (annulus ? 0.74 : 0.7);
    x.save(); x.translate(Math.sin(a) * rr, -Math.cos(a) * rr); if (annulus) x.rotate(a);
    x.fillText(roman ? rn[i] : String(i === 0 ? 12 : i), 0, 0); x.restore();
  }
  x.lineWidth = 3; x.beginPath(); x.arc(0, 0, R * 0.98, 0, Math.PI * 2); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// ---------------------------------------------------------------- relógio: a great clock face under the water
export const relogio: Factory = (o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const tex = faceTexture(true, true, "#3a2a14", "#e9dcb8");
  const face = mesh(new THREE.RingGeometry(IR * 1.08, RR * 0.94, 96, 1), std("#ffffff", 0.7, 0, { map: tex, emissive: "#ffe6b0", emissiveMap: tex, emissiveIntensity: 0.35 }), false);
  face.rotation.x = -Math.PI / 2; face.position.y = 0.0035; group.add(face);
  const handM = std("#1e1a14", 0.4, 0.6);
  const mk = (len: number, w: number) => { const piv = new THREE.Group(); const hand = mesh(new THREE.BoxGeometry(w, 0.0008, len - IR * 1.1), handM, false); hand.position.z = -(IR * 1.1 + (len - IR * 1.1) / 2); piv.add(hand); piv.position.y = 0.0048; group.add(piv); return piv; };
  const hour = mk(RR * 0.6, 0.0042), minute = mk(RR * 0.86, 0.0026);
  const halo = kit.halo("#ffe0a8", 0.32, 0.12); halo.rotation.x = -Math.PI / 2; halo.userData.billboard = false; halo.position.y = 0.006; glow.add(halo);
  const at = Number(o.hora ?? 3);
  let spin = 0, last = 0, secs = 0;
  return {
    group, glow, h: 0.008,
    update(k, a, beats) {
      if (beats > last) { last = beats; spin = 1; }
      spin = follow(spin, 0, 0.35, k.dt);
      secs += k.dt * (1 + spin * 240) * (last % 2 === 1 ? -1 : 1);   // at its beats the hands run (backwards on odd ones)
      minute.rotation.y = -(secs / 3600) * Math.PI * 2;
      hour.rotation.y = -((at + secs / 3600) / 12) * Math.PI * 2;
      face.position.y = 0.0035; face.scale.setScalar(0.6 + 0.4 * a);
      op(halo).value = (0.08 + spin * 0.3 + k.bands.level * 0.06) * a;
    },
  };
};

// ---------------------------------------------------------------- relógios: pocket watches adrift, hands racing
export const relogios: Factory = (o, rnd) => {
  const n = Number(o.n ?? 6);
  const group = new THREE.Group();
  const tex = faceTexture(false, false, "#2a2016", "#efe6cf");
  const caseG = new THREE.CylinderGeometry(0.0072, 0.0072, 0.0026, 28), faceG = new THREE.CircleGeometry(0.0064, 28);
  const caseM = std("#c9a04e", 0.25, 1), faceM = std("#ffffff", 0.6, 0, { map: tex });
  const handM = std("#14100c", 0.4, 0.3);
  const items: { g: THREE.Group; hm: THREE.Group; mn: THREE.Group; s: number[] }[] = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group();
    g.add(mesh(caseG, caseM));
    const f = mesh(faceG, faceM, false); f.rotation.x = -Math.PI / 2; f.position.y = 0.00135; g.add(f);
    const knob = mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 0.0016, 10), caseM); knob.rotation.x = Math.PI / 2; knob.position.z = -0.0081; g.add(knob);
    const ring = mesh(new THREE.TorusGeometry(0.0016, 0.00035, 6, 14), caseM); ring.position.z = -0.0099; ring.rotation.x = Math.PI / 2; g.add(ring);
    const hand = (len: number) => { const p = new THREE.Group(); const b = mesh(new THREE.BoxGeometry(0.0006, 0.0003, len), handM, false); b.position.z = -len / 2; p.add(b); p.position.y = 0.0016; g.add(p); return p; };
    const hm = hand(0.0036), mn = hand(0.0054);
    group.add(g);
    items.push({ g, hm, mn, s: [rnd() * 6.28, IR * 1.3 + rnd() * (RR * 0.86 - IR * 1.3), rnd(), 0.5 + rnd() * 2.5] });
  }
  let last = 0, stop = 0;
  return {
    group, h: 0.03,
    update(k, a, beats) {
      if (beats > last) last = beats;
      stop = follow(stop, last % 2 === 1 ? 1 : 0, 0.8, k.dt);
      items.forEach((it, i) => {
        const [th0, r, w, sp] = it.s;
        const th = th0 + k.t * 0.04 * (w - 0.5);
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        const sink = (0.5 + 0.5 * Math.sin(k.t * 0.07 + w * 9)) * Math.max(0, k.y - 0.008);
        if (sink < 0.004) floatOn(it.g, k, x, z, 0.001, th, 1);
        else { it.g.position.set(x, k.y - sink, z); it.g.rotation.set(Math.sin(k.t * 0.3 + i) * 0.6, th, Math.cos(k.t * 0.2 + i) * 0.5); }
        it.g.scale.setScalar(a * 1.7);
        const run = (1 - stop) * sp;
        it.mn.rotation.y -= k.dt * run * 6; it.hm.rotation.y -= k.dt * run * 0.5;
      });
    },
  };
};

// ---------------------------------------------------------------- rádio: a mast on the island, sending rings over the sea
export const radio: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const steel = std("#8c8f92", 0.45, 0.8);
  const H = 0.07;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const foot = new THREE.Vector3(Math.cos(a) * 0.006, 0, Math.sin(a) * 0.006), apex = new THREE.Vector3(0, H, 0);
    const leg = mesh(new THREE.CylinderGeometry(0.0004, 0.0005, 1, 5), steel);
    const d = apex.clone().sub(foot);
    leg.position.copy(foot).addScaledVector(d, 0.5); leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); leg.scale.y = d.length();
    group.add(leg);
  }
  for (let j = 1; j < 9; j++) {
    const y = (j / 9) * H, w = 0.006 * (1 - y / H) * 2 + 0.0004;
    const ring = mesh(new THREE.TorusGeometry(w / Math.SQRT2, 0.00025, 4, 4), steel, false); ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI / 4; ring.position.y = y; group.add(ring);
  }
  const tip = mesh(new THREE.SphereGeometry(0.0013, 10, 8), lit("#ff2a2a", 4), false); tip.position.y = H + 0.001; group.add(tip);
  const tipHalo = kit.halo("#ff3a3a", 0.03, 0.8); glow.add(tipHalo);
  const rings = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 64), kit.mat("#a8e6ff", 0.6, "flat")); m.rotation.x = Math.PI / 2; glow.add(m); return m; });
  let warm = 0, last = 0, pulse = 0;
  const cold = new THREE.Color("#a8e6ff"), hot = new THREE.Color("#ffd2a0");
  return {
    group, s: 1.5, glow, h: 0.075,
    update(k, a, beats) {
      if (beats > last) { last = beats; pulse = 1; }
      warm = follow(warm, Math.min(1, last * 0.5), 0.3, k.dt); pulse = follow(pulse, 0, 0.6, k.dt);
      const top = k.y + 0.0025;
      group.children.forEach((c) => { if (c !== tip) c.position.y = (c.userData.y0 ??= c.position.y) + top; });
      tip.position.y = top + H + 0.001;
      const blink = Math.sin(k.t * 3.2) > 0.3 ? 1 : 0.15;
      (tip.material as THREE.MeshStandardMaterial).emissiveIntensity = 4 * blink;
      tipHalo.position.set(0, tip.position.y, 0); op(tipHalo).value = 0.8 * blink * a;
      rings.forEach((m, i) => {
        const ph = (k.t * 0.25 + i / rings.length) % 1;
        const r = 0.004 + ph * (RR * 1.05);
        m.scale.set(r, r, r); m.position.set(0, top + H * (0.95 - ph * 0.85), 0);
        (m.material as THREE.ShaderMaterial).uniforms.uColor.value.copy(cold).lerp(hot, warm);
        op(m).value = (1 - ph) * (0.35 + pulse * 0.6 + k.bands.mid * 0.3) * a;
        if (ph < 0.01) k.ripple(0, 0, 0.0008);
      });
      if (Math.random() < k.dt * (4 + k.bands.high * 10)) k.emit(P.spark, (Math.random() - 0.5) * 0.01, top + H * Math.random(), (Math.random() - 0.5) * 0.01, (Math.random() - 0.5) * 0.02, 0, (Math.random() - 0.5) * 0.02, 0.4, 0.0012, cold);
    },
  };
};

// ---------------------------------------------------------------- espelho: a standing oval mirror; at its beats it cracks
export const espelho: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const m = new THREE.Group(); group.add(m);
  const gold = std("#c99b45", 0.3, 1);
  const frame = mesh(new THREE.TorusGeometry(0.014, 0.0014, 10, 48), gold); frame.scale.set(0.78, 1, 1); frame.position.y = 0.03; m.add(frame);
  const glass = mesh(new THREE.CircleGeometry(0.0136, 48), std("#d8e4ea", 0.02, 1, { emissive: "#9fb4c8", emissiveIntensity: 0.08 }), false);
  glass.scale.set(0.78, 1, 1); glass.position.set(0, 0.03, -0.0004); m.add(glass);
  const foot = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.016, 6), gold); foot.position.y = 0.008; m.add(foot);
  const base = mesh(new THREE.CylinderGeometry(0.006, 0.0075, 0.0016, 20), gold); base.position.y = 0.0008; m.add(base);
  // the generous self-image: a soft figure of light inside the glass
  const figure = new THREE.Mesh(new THREE.PlaneGeometry(0.016, 0.024), kit.mat("#ffe7c0", 0.8, "halo")); glow.add(figure);
  const crackPts: number[] = [];
  const cracks = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85 }));
  m.add(cracks);
  let last = 0, dim = 0;
  return {
    group, s: 2.0, glow, h: 0.045,
    update(k, a, beats) {
      if (beats > last) {
        last = beats;
        // a new crack from an impact point, branching
        const cx = (Math.random() - 0.5) * 0.012, cy = 0.03 + (Math.random() - 0.5) * 0.016;
        for (let i = 0; i < 7; i++) { const ang = Math.random() * 6.28; let px = cx, py = cy; for (let j = 0; j < 3; j++) { const nx = px + Math.cos(ang + (Math.random() - 0.5)) * 0.004, ny = py + Math.sin(ang + (Math.random() - 0.5)) * 0.004; if (((nx / 0.0106) ** 2 + ((ny - 0.03) / 0.0136) ** 2) > 1) break; crackPts.push(px, py, 0.0001, nx, ny, 0.0001); px = nx; py = ny; } }
        cracks.geometry.dispose(); cracks.geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(crackPts, 3));
      }
      dim = follow(dim, Math.min(1, last * 0.34), 0.4, k.dt);
      const top = k.y + 0.0025;
      m.position.set(0, top, 0); m.rotation.y = Math.sin(k.t * 0.2) * 0.25;
      figure.position.set(0, top + 0.03, 0.001); figure.rotation.y = m.rotation.y;
      op(figure).value = (0.8 - dim * 0.7) * (0.85 + 0.15 * Math.sin(k.t * 1.1)) * a;
    },
  };
};

// ---------------------------------------------------------------- estilhaços: shards of a mirror; they gather into one at a beat and break again at the next
export const estilhacos: Factory = (o, rnd) => {
  const n = Number(o.n ?? 16);
  const group = new THREE.Group();
  const mat = std("#e8f0f4", 0.03, 1, { side: THREE.DoubleSide, emissive: "#5a6a78", emissiveIntensity: 0.12 });
  const items: { m: THREE.Mesh; s: number[]; home: THREE.Vector3 }[] = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.BufferGeometry();
    const p = [0, 0, 0, (rnd() * 0.5 + 0.5) * 0.009, (rnd() - 0.3) * 0.006, 0, (rnd() - 0.2) * 0.007, (rnd() * 0.5 + 0.5) * 0.01, 0];
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.center();
    const m = mesh(g, mat); group.add(m);
    const ga = (i / n) * Math.PI * 2, gr = Math.sqrt((i + 0.5) / n) * 0.02;
    items.push({ m, s: [rnd() * 6.28, IR * 1.2 + rnd() * (RR * 0.85 - IR * 1.2), rnd(), rnd() * 6.28], home: new THREE.Vector3(Math.cos(ga) * gr, 0.04 + Math.sin(ga) * gr, -0.01) });
  }
  let whole = 0, last = 0;
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion();
  return {
    group, h: 0.05,
    update(k, a, beats) {
      last = beats;
      whole = follow(whole, last % 2 === 1 ? 1 : 0, last % 2 === 1 ? 0.6 : 2.5, k.dt);
      for (const it of items) {
        const [th0, r, w, sp] = it.s;
        const th = th0 + k.t * 0.05 * (w - 0.5);
        V.set(Math.cos(th) * r, k.y + 0.006 + w * 0.04 + Math.sin(k.t * 0.5 + sp) * 0.004, Math.sin(th) * r);
        V.lerp(it.home.clone().setY(it.home.y + k.y), smooth(whole));
        it.m.position.copy(V);
        q1.setFromEuler(new THREE.Euler(k.t * 0.3 + sp, k.t * 0.2 + w * 3, sp)); q2.identity();
        it.m.quaternion.copy(q1).slerp(q2, smooth(whole));
        it.m.scale.setScalar(a * 1.8);
      }
    },
  };
};

// ---------------------------------------------------------------- véu: the veil of the temple, torn from top to bottom
export const veu: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const W = 0.11, H = 0.1;
  const cloth = std("#5c0f22", 0.85, 0, { side: THREE.DoubleSide, emissive: "#2a0410", emissiveIntensity: 0.3 });
  const halves = [-1, 1].map((s) => {
    const g = new THREE.PlaneGeometry(W, H, 14, 16); g.translate(s * W / 2, -H / 2, 0);
    const m = mesh(g, cloth); group.add(m);
    return { m, g, base: Float32Array.from((g.attributes.position as THREE.BufferAttribute).array as Float32Array), s };
  });
  const rod = mesh(new THREE.CylinderGeometry(0.0012, 0.0012, W * 2.15, 8), std("#c79a3e", 0.3, 1)); rod.rotation.z = Math.PI / 2; group.add(rod);
  const light = new THREE.Mesh(new THREE.PlaneGeometry(0.06, H * 1.1), kit.mat("#fff2d0", 0, "halo")); glow.add(light);
  let tear = 0, last = 0;
  return {
    group, glow, h: 0.0, own: true,
    update(k, a, beats) {
      if (beats > last) last = beats;
      tear = follow(tear, last > 0 ? 1 : 0, 0.28, k.dt);
      const topY = k.y + 0.008 + H + (1 - a) * 0.12;
      for (const hf of halves) {
        hf.m.position.set(0, topY, -0.045);
        const arr = (hf.g.attributes.position as THREE.BufferAttribute).array as Float32Array;
        for (let q = 0; q < arr.length; q += 3) {
          const x = hf.base[q], y = hf.base[q + 1];
          const down = -y / H;                                       // 0 at the rod, 1 at the hem
          const near = 1 - Math.abs(x) / W;                          // 1 at the seam
          const torn = smooth((tear * 1.25 - down) / 0.25);          // the tear runs from top to bottom
          const gap = torn * near * near * 0.04;
          arr[q] = x + hf.s * gap;
          arr[q + 1] = y - torn * near * 0.012 * down;
          arr[q + 2] = Math.sin(x * 60 + k.t * 1.2) * 0.002 * (0.3 + down) + Math.sin(y * 40 + k.t * 0.8) * 0.0015 + torn * near * 0.01 * down;
        }
        hf.g.attributes.position.needsUpdate = true; hf.g.computeVertexNormals();
      }
      rod.position.set(0, topY + 0.0012, -0.045);
      light.position.set(0, topY - H / 2, -0.05);
      light.scale.set(0.3 + tear * 1.4, 1, 1);
      op(light).value = tear * 1.4 * a;
      if (tear > 0.1 && tear < 0.95 && Math.random() < k.dt * 25) k.emit(P.spark, (Math.random() - 0.5) * 0.01, topY - H * tear * Math.random(), -0.044, (Math.random() - 0.5) * 0.02, -0.01, 0.01, 1, 0.0014, new THREE.Color("#ffe2a0"));
    },
  };
};

// ---------------------------------------------------------------- brasa: a live coal on the altar, lifted at its beat
export const brasa: Factory = (_o, rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const altar = mesh(new RoundedBoxGeometry(0.034, 0.012, 0.022, 2, 0.0015), std("#6e655c", 0.92)); altar.position.y = 0.006; group.add(altar);
  const coals: THREE.Mesh[] = [];
  for (let i = 0; i < 9; i++) {
    const c = mesh(new THREE.IcosahedronGeometry(0.0022 + rnd() * 0.0016, 0), std("#2a1a12", 0.9, 0, { emissive: "#ff4a10", emissiveIntensity: 1.5, flatShading: true }), false);
    c.position.set((rnd() - 0.5) * 0.022, 0.0128, (rnd() - 0.5) * 0.014); c.rotation.set(rnd() * 6, rnd() * 6, 0);
    group.add(c); coals.push(c);
  }
  const live = coals[0];
  const halo = kit.halo("#ff7a2a", 0.09, 0.6); glow.add(halo);
  const lifted = new THREE.Vector3();
  let lift = 0, last = 0;
  const ember = new THREE.Color("#ff8a3a"), smoke = new THREE.Color("#6b625a");
  return {
    group, s: 2.2, glow, h: 0.015,
    update(k, a, beats) {
      if (beats > last) last = beats;
      lift = follow(lift, last % 2 === 1 ? 1 : 0, 0.5, k.dt);
      const top = k.y + 0.0025;
      altar.position.y = top + 0.006;
      coals.forEach((c, i) => {
        if (c !== live) c.position.y = top + 0.0128;
        (c.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.1 + 0.8 * Math.sin(k.t * (1.7 + i * 0.3) + i) * Math.sin(k.t * 0.9 + i * 2) + k.bands.bass * 0.6;
      });
      lifted.set(0.004 * lift, top + 0.0128 + smooth(lift) * 0.05, 0.02 * smooth(lift));
      live.position.copy(lifted); live.rotation.y += k.dt * lift * 2;
      (live.material as THREE.MeshStandardMaterial).emissiveIntensity = 2 + lift * 3;
      halo.position.set(0, top + 0.016, 0); op(halo).value = (0.5 + 0.2 * Math.sin(k.t * 3)) * a;
      if (Math.random() < k.dt * 10 * a) k.emit(P.ember, (Math.random() - 0.5) * 0.02, top + 0.014, (Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.006, 0.02 + Math.random() * 0.02, (Math.random() - 0.5) * 0.006, 2.5, 0.0013, ember);
      if (Math.random() < k.dt * 4 * a) k.emit(P.ember, (Math.random() - 0.5) * 0.01, top + 0.02, (Math.random() - 0.5) * 0.01, 0.003, 0.015, 0, 5, 0.006, smoke);
      if (lift > 0.3 && Math.random() < k.dt * 30) k.emit(P.spark, lifted.x, lifted.y, lifted.z, (Math.random() - 0.5) * 0.03, Math.random() * 0.02, (Math.random() - 0.5) * 0.03, 0.8, 0.0014, ember);
    },
  };
};

// ---------------------------------------------------------------- trem: a night train on a ring rail; it stops at its station at each beat
export const trem: Factory = (_o, _rnd, kit) => {
  const group = new THREE.Group(), glow = new THREE.Group();
  const RAIL = RR * 0.86, LIFT = 0.012;
  const steel = std("#55524e", 0.5, 0.8);
  const rail = mesh(new THREE.TorusGeometry(RAIL, 0.0011, 6, 128), steel, false); rail.rotation.x = Math.PI / 2; group.add(rail);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const p = mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.07, 6), steel, false); p.position.set(Math.cos(a) * RAIL, -0.035, Math.sin(a) * RAIL); p.userData.pillar = true; group.add(p); }
  const winC = document.createElement("canvas"); winC.width = 128; winC.height = 32;
  const w = winC.getContext("2d")!; w.fillStyle = "#1c2a3a"; w.fillRect(0, 0, 128, 32);
  for (let i = 0; i < 6; i++) { w.fillStyle = i % 3 === 1 ? "#ffd99a" : "#ffe9c2"; w.fillRect(6 + i * 20, 9, 14, 12); }
  const wt = new THREE.CanvasTexture(winC); wt.colorSpace = THREE.SRGBColorSpace;
  const carM = std("#b8bcc2", 0.4, 0.7, { map: wt, emissive: "#ffffff", emissiveMap: wt, emissiveIntensity: 0.9 });
  const cars = Array.from({ length: 3 }, () => { const c = mesh(new RoundedBoxGeometry(0.011, 0.0115, 0.03, 2, 0.0024), carM); group.add(c); return c; });
  const head = kit.halo("#fff1cc", 0.04, 0.9); glow.add(head);
  const sc = document.createElement("canvas"); sc.width = 256; sc.height = 64;
  const sx = sc.getContext("2d")!; sx.fillStyle = "#0e1a24"; sx.fillRect(0, 0, 256, 64); sx.fillStyle = "#f3e2b0"; sx.font = '600 34px "Cormorant Garamond", Georgia, serif'; sx.textAlign = "center"; sx.textBaseline = "middle"; sx.fillText("ETERNIDADE", 128, 34);
  const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace;
  const sign = mesh(new THREE.PlaneGeometry(0.03, 0.0075), std("#ffffff", 0.6, 0, { map: st, emissive: "#ffffff", emissiveMap: st, emissiveIntensity: 1.1 }), false);
  const STA = Math.PI * 0.5;
  sign.position.set(Math.cos(STA) * (RAIL + 0.012), 0, Math.sin(STA) * (RAIL + 0.012)); group.add(sign);
  let th = STA + 2, v = 0.35, last = 0, stopAt = -1;
  return {
    group, glow, h: 0.03,
    update(k, a, beats) {
      if (beats > last) { last = beats; stopAt = k.t; }
      // run around; on a beat, brake into the station and wait there a while
      const toSta = ((STA - th) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      let want = 0.35;
      if (stopAt >= 0) { want = toSta < 1.2 ? Math.max(0, toSta * 0.3) : 0.35; if (toSta < 0.02 || toSta > 6.2) { want = 0; if (k.t - stopAt > 14) stopAt = -1; } }
      v = follow(v, want, 0.8, k.dt);
      th += v * k.dt;
      const y = k.y + LIFT;
      rail.position.y = y;
      group.children.forEach((c) => { if (c.userData.pillar) c.position.y = y - 0.035; });
      cars.forEach((c, i) => { const a2 = th - i * 0.25; c.position.set(Math.cos(a2) * RAIL, y + 0.0068, Math.sin(a2) * RAIL); c.rotation.y = -a2; });
      head.position.set(Math.cos(th + 0.08) * RAIL, y + 0.004, Math.sin(th + 0.08) * RAIL); op(head).value = 0.9 * a;
      sign.position.y = y + 0.016; sign.lookAt(0, y + 0.016, 0); sign.rotateY(Math.PI);
      carM.emissiveIntensity = 0.8 + 0.15 * Math.sin(k.t * 23) * (v > 0.1 ? 1 : 0);
    },
  };
};

