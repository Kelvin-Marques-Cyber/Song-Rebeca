/**
 * The study around the turntable: desk, damask wall, bookshelf of old books, terracotta vase with
 * purple bell flowers, filament globe lamp, valve amplifier with VU meters, hanging Edison bulbs.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rng, spineAtlas, vuDial, wallpaper, woodTextures } from "./textures";

export interface Lamp { group: THREE.Group; bulbPos: THREE.Vector3; filament: THREE.MeshStandardMaterial; glass: THREE.MeshPhysicalMaterial }

function filamentBulb(radius: number, color = 0xffa04a) {
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xffd9a0, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22,
    emissive: 0xff9a40, emissiveIntensity: 0.25, depthWrite: false, side: THREE.DoubleSide,
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), glass);
  bulb.renderOrder = 2;
  g.add(bulb);
  const filament = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: 14 });
  // squirrel-cage filament: vertical zig-zag strands between two posts
  const strands = 6;
  for (let i = 0; i < strands; i++) {
    const a = (i / strands) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const y = -radius * 0.55 + t * radius * 1.0;
      const w = radius * (0.12 + 0.05 * Math.sin(t * Math.PI * 7));
      pts.push(new THREE.Vector3(Math.cos(a) * w, y, Math.sin(a) * w));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, radius * 0.012, 4), filament);
    g.add(tube);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.05, radius * 0.09, radius * 0.6, 12),
    new THREE.MeshPhysicalMaterial({ color: 0xffe8c0, transparent: true, opacity: 0.35, roughness: 0.1 }));
  stem.position.y = -radius * 0.85;
  g.add(stem);
  return { group: g, filament, glass };
}

export class Room {
  readonly group = new THREE.Group();
  readonly lamp: Lamp;
  readonly hanging: { group: THREE.Group; filament: THREE.MeshStandardMaterial }[] = [];
  readonly amp = new THREE.Group();
  readonly vuNeedles: THREE.Object3D[] = [];
  readonly valveGlow: THREE.MeshStandardMaterial;
  readonly flowers = new THREE.Group();
  readonly vase = new THREE.Group();
  readonly shelf = new THREE.Group();
  readonly desk: THREE.Mesh;
  private flowerHeads: THREE.Object3D[] = [];

  constructor(q: { books: number }) {
    // desk (mahogany) — the whole set rests on it; top surface at y = 0
    const dw = woodTextures({ seed: 11, dark: [30, 13, 7], light: [86, 44, 24], rings: 5 });
    dw.map.repeat.set(2.5, 1); dw.roughnessMap.repeat.set(2.5, 1);
    const deskMat = new THREE.MeshPhysicalMaterial({ map: dw.map, roughnessMap: dw.roughnessMap, roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.5 });
    this.desk = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.05, 1.25, 3, 0.01), deskMat);
    this.desk.position.set(0, -0.025, -0.12);
    this.desk.receiveShadow = true;
    this.group.add(this.desk);

    // wall
    const wp = wallpaper(); wp.repeat.set(6, 3);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshStandardMaterial({ map: wp, roughness: 0.95 }));
    wall.position.set(0, 1.0, -1.05);
    wall.receiveShadow = true;
    this.group.add(wall);

    this.buildShelf(q.books);
    this.buildVase();
    this.lamp = this.buildLamp();
    this.valveGlow = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff7a2a, emissiveIntensity: 6 });
    this.buildAmp();
    for (const [x, y, z, s] of [[-0.62, 0.62, -0.42, 0.05], [0.78, 0.7, -0.5, 0.045], [-1.05, 0.75, -0.6, 0.04]] as const) {
      const b = filamentBulb(s, 0xff9338);
      b.group.position.set(x, y, z);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0x15100c, roughness: 0.8 }));
      cord.position.y = s + 0.72;
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.32, s * 0.32, s * 0.7, 20), new THREE.MeshPhysicalMaterial({ color: 0xb08850, metalness: 1, roughness: 0.3 }));
      sock.position.y = s * 1.05;
      b.group.add(cord, sock);
      b.filament.emissiveIntensity = 7;
      this.group.add(b.group);
      this.hanging.push({ group: b.group, filament: b.filament });
    }
  }

  private buildShelf(count: number) {
    const sw = woodTextures({ seed: 21, dark: [24, 12, 7], light: [66, 34, 18], rings: 6, w: 512, h: 256 });
    const wood = new THREE.MeshStandardMaterial({ map: sw.map, roughness: 0.75 });
    const S = this.shelf;
    const W = 3.0, D = 0.34, z = -0.86;
    const shelfY = [-0.05, 0.36, 0.77, 1.18, 1.59];
    for (const y of shelfY) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(W, 0.03, D), wood);
      b.position.set(0, y, z); b.receiveShadow = true; S.add(b);
    }
    for (const x of [-1.5, -0.5, 0.5, 1.5]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.8, D), wood);
      p.position.set(x, 0.75, z); p.castShadow = p.receiveShadow = true; S.add(p);
    }
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W, 1.8), new THREE.MeshStandardMaterial({ color: 0x0d0806, roughness: 1 }));
    back.position.set(0, 0.75, z - D / 2 + 0.01); S.add(back);
    // books: instanced boxes using a 16-tile spine atlas (uv offset per instance)
    const atlas = spineAtlas(5);
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ map: atlas.texture, roughness: 0.7, metalness: 0.05 });
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float aTile;\nvarying float vTile;\nvarying vec3 vObjN;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nvTile = aTile; vObjN = normal;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vTile;\nvarying vec3 vObjN;")
        .replace("#include <map_fragment>", `
          vec2 suv = vMapUv;
          // the spine is the +z face; other faces show page edges / covers in the book's leather tone
          vec4 sampled = texture2D(map, vec2((vTile + suv.x) / 16.0, suv.y));
          vec4 leather = texture2D(map, vec2((vTile + 0.5) / 16.0, 0.5));
          float isSpine = step(0.5, vObjN.z);
          float isPages = step(0.5, abs(vObjN.x)) * 0.0 + step(0.5, vObjN.y) * 0.0;
          vec3 pages = vec3(0.55, 0.47, 0.36) * (0.8 + 0.2 * sin(suv.x * 400.0));
          vec3 col = mix(leather.rgb * 0.8, sampled.rgb, isSpine);
          col = mix(col, pages, step(0.5, -vObjN.z) * 0.0 + step(0.5, vObjN.y) * 0.85);
          diffuseColor.rgb *= col;`);
    };
    const r = rng(42);
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const tiles = new Float32Array(count);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let i = 0;
    for (let row = 0; row < shelfY.length - 1 && i < count; row++) {
      let x = -W / 2 + 0.03;
      while (x < W / 2 - 0.06 && i < count) {
        if (Math.abs(x - -1.5) < 0.04 || Math.abs(x + 0.5) < 0.04 || Math.abs(x - 0.5) < 0.04) { x += 0.05; continue; }
        if (r() < 0.04) { x += 0.06 + r() * 0.1; continue; } // gaps
        const t = 0.022 + r() * 0.035, h = 0.2 + r() * 0.15, d = 0.17 + r() * 0.08;
        const lean = r() < 0.06 ? (r() - 0.5) * 0.3 : (r() - 0.5) * 0.02;
        e.set(0, 0, lean); q.setFromEuler(e);
        m4.compose(new THREE.Vector3(x + t / 2, shelfY[row] + 0.015 + h / 2, z + D / 2 - d / 2 - 0.02), q, new THREE.Vector3(t, h, d));
        mesh.setMatrixAt(i, m4);
        tiles[i] = Math.floor(r() * 16);
        i++; x += t + 0.002;
      }
    }
    mesh.count = i;
    geo.setAttribute("aTile", new THREE.InstancedBufferAttribute(tiles, 1));
    mesh.castShadow = false; mesh.receiveShadow = true;
    S.add(mesh);
    this.group.add(S);
  }

  private buildVase() {
    // terracotta vase (lathe profile)
    const prof: THREE.Vector2[] = [];
    const H = 0.15;
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      const y = t * H;
      const r = 0.035 + 0.04 * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (t < 0.8 ? 1 : 0.6) + (t > 0.85 ? (t - 0.85) * 0.12 : 0);
      prof.push(new THREE.Vector2(Math.max(0.018, r * (t > 0.78 ? 0.55 + (t - 0.78) * 2.4 : 1)), y));
    }
    const vaseMat = new THREE.MeshStandardMaterial({ color: 0x9b4a28, roughness: 0.82 });
    const vase = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), vaseMat);
    vase.castShadow = vase.receiveShadow = true;
    this.vase.add(vase);
    // bell-flower stems and five-pointed lavender flowers (as in the reference)
    const r = rng(77);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x3d5a2a, roughness: 0.7 });
    const petalMat = new THREE.MeshPhysicalMaterial({ color: 0xa98ad8, roughness: 0.5, sheen: 1, sheenColor: new THREE.Color(0xd8c8ff), side: THREE.DoubleSide, emissive: 0x2a1840, emissiveIntensity: 0.25 });
    const starShape = new THREE.Shape();
    for (let k = 0; k <= 10; k++) {
      const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = k % 2 ? 0.0045 : 0.0125;
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (k === 0) starShape.moveTo(px, py); else starShape.lineTo(px, py);
    }
    const flowerGeo = new THREE.ShapeGeometry(starShape, 3);
    // cup the petals slightly
    const pa = flowerGeo.attributes.position;
    for (let k = 0; k < pa.count; k++) { const x = pa.getX(k), y = pa.getY(k); pa.setZ(k, (x * x + y * y) * 9); }
    flowerGeo.computeVertexNormals();
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0); leafShape.quadraticCurveTo(0.012, 0.03, 0, 0.065); leafShape.quadraticCurveTo(-0.012, 0.03, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape, 4);
    for (let s = 0; s < 14; s++) {
      const a = r() * Math.PI * 2, lean = 0.15 + r() * 0.5;
      const len = 0.18 + r() * 0.22;
      const top = new THREE.Vector3(Math.cos(a) * Math.sin(lean) * len, H + Math.cos(lean) * len, Math.sin(a) * Math.sin(lean) * len);
      const mid = top.clone().multiplyScalar(0.5).add(new THREE.Vector3((r() - 0.5) * 0.03, 0.04, (r() - 0.5) * 0.03));
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, H - 0.01, 0), mid, top);
      const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.0012, 5), stemMat);
      stem.castShadow = true;
      const sway = new THREE.Group(); sway.add(stem);
      // flowers along the upper part of the stem
      const nf = 1 + Math.floor(r() * 3);
      for (let f = 0; f < nf; f++) {
        const t = 1 - f * 0.18 - r() * 0.05;
        const p = curve.getPoint(t);
        const fl = new THREE.Mesh(flowerGeo, petalMat);
        fl.position.copy(p);
        fl.lookAt(p.clone().add(new THREE.Vector3((r() - 0.5), 0.6 + r(), 0.8 + r() * 0.6)));
        fl.scale.setScalar(0.8 + r() * 0.5);
        fl.castShadow = true;
        sway.add(fl); this.flowerHeads.push(fl);
      }
      if (r() < 0.6) {
        const leaf = new THREE.Mesh(leafGeo, stemMat);
        const p = curve.getPoint(0.35 + r() * 0.2);
        leaf.position.copy(p); leaf.rotation.set(r() * 1.2 - 0.6, a, r() * 1.4 - 0.7);
        sway.add(leaf);
      }
      sway.userData.phase = r() * 10;
      this.flowers.add(sway);
    }
    this.vase.add(this.flowers);
    this.group.add(this.vase);
  }

  private buildLamp(): Lamp {
    const g = new THREE.Group();
    const w = woodTextures({ seed: 8, dark: [40, 18, 9], light: [110, 58, 30], rings: 10, w: 256, h: 128 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.062, 0.085, 48),
      new THREE.MeshPhysicalMaterial({ map: w.map, roughness: 0.5, clearcoat: 0.6 }));
    base.position.y = 0.0425; base.castShadow = base.receiveShadow = true;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.008, 48), new THREE.MeshStandardMaterial({ color: 0x0c0a09, roughness: 0.6 }));
    foot.position.y = 0.004;
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xc49a5c, metalness: 1, roughness: 0.2 });
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.022, 32), brass);
    collar.position.y = 0.096;
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.05, 32), brass);
    socket.position.y = 0.13; socket.castShadow = true;
    g.add(base, foot, collar, socket);
    const bulb = filamentBulb(0.072);
    bulb.group.position.y = 0.155 + 0.072 * 0.9;
    g.add(bulb.group);
    this.group.add(g);
    return { group: g, bulbPos: bulb.group.position.clone(), filament: bulb.filament, glass: bulb.glass };
  }

  private buildAmp() {
    const A = this.amp;
    const brass = new THREE.MeshPhysicalMaterial({ color: 0xb48c52, metalness: 1, roughness: 0.32, anisotropy: 0.5 });
    const bronze = new THREE.MeshPhysicalMaterial({ color: 0x5c4426, metalness: 0.9, roughness: 0.45 });
    const chassis = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.085, 0.2, 3, 0.006), brass);
    chassis.position.y = 0.0425; chassis.castShadow = chassis.receiveShadow = true;
    A.add(chassis);
    for (const sx of [-1, 1]) {
      const t = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.085, 0.09, 3, 0.008), bronze);
      t.position.set(sx * 0.13, 0.085 + 0.0425, -0.04); t.castShadow = true;
      A.add(t);
    }
    // three valves: glass envelope, glowing anode, metal base
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xfff0d8, transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false });
    for (let i = -1; i <= 1; i++) {
      const v = new THREE.Group();
      const env = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.04, 8, 24), glass);
      env.position.y = 0.04; env.renderOrder = 2;
      const anode = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 12), this.valveGlow);
      anode.position.y = 0.035;
      const getter = new THREE.Mesh(new THREE.SphereGeometry(0.012, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshPhysicalMaterial({ color: 0x777777, metalness: 1, roughness: 0.15 }));
      getter.position.y = 0.06;
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 24), brass);
      sock.position.y = 0.006;
      v.add(sock, anode, getter, env);
      v.position.set(i * 0.055, 0.085, 0.0);
      A.add(v);
    }
    // front panel: two VU meters with needles, centre knob, small knobs and screws
    const dial = vuDial();
    for (const sx of [-1, 1]) {
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.042), new THREE.MeshStandardMaterial({ map: dial, emissive: 0xffb050, emissiveMap: dial, emissiveIntensity: 1.1 }));
      face.position.set(sx * 0.11, 0.045, 0.1005);
      const bezel = new THREE.Mesh(new RoundedBoxGeometry(0.093, 0.05, 0.004, 2, 0.002), bronze);
      bezel.position.set(sx * 0.11, 0.045, 0.0985);
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.11, 0.045 - 0.021 + 0.002, 0.1012);
      const needle = new THREE.Mesh(new THREE.PlaneGeometry(0.0012, 0.04), new THREE.MeshBasicMaterial({ color: 0x1a0f08 }));
      needle.position.y = 0.02;
      pivot.add(needle);
      pivot.rotation.z = 0.6;
      A.add(bezel, face, pivot);
      this.vuNeedles.push(pivot);
    }
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.018, 0.014, 40), brass);
    knob.rotation.x = Math.PI / 2; knob.position.set(0, 0.045, 0.106);
    A.add(knob);
    for (const sx of [-0.175, -0.035, 0.035, 0.175]) {
      const k = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.006, 16), brass);
      k.rotation.x = Math.PI / 2; k.position.set(sx, 0.016, 0.102);
      A.add(k);
    }
    this.group.add(A);
  }

  /** Per-frame animation: flowers sway, VU needles follow the audio, valves breathe. */
  update(t: number, level: number, bass: number) {
    for (const s of this.flowers.children) {
      const p = s.userData.phase as number;
      s.rotation.z = Math.sin(t * 0.6 + p) * 0.012;
      s.rotation.x = Math.sin(t * 0.45 + p * 1.7) * 0.01;
    }
    const target = 0.6 - Math.min(1.2, level * 1.5 + bass * 0.3);
    for (let i = 0; i < this.vuNeedles.length; i++) {
      const n = this.vuNeedles[i];
      const tt = target + (i ? 0.03 : -0.02) * Math.sin(t * 7 + i);
      n.rotation.z += (tt - n.rotation.z) * 0.25;
    }
    this.valveGlow.emissiveIntensity = 5 + Math.sin(t * 1.3) * 0.4 + level * 3;
  }
}
