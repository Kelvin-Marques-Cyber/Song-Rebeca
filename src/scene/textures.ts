/**
 * Procedural canvas textures for the room: wood, book spines, groove normals, record label, paper,
 * speaker cloth, VU dials. Generated once at start-up so the app ships no bitmap textures.
 */
import * as THREE from "three";

/** Deterministic PRNG (mulberry32) so every visit builds the same room. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 2D value noise with smooth interpolation, tileable on a period. */
function makeNoise(seed: number, period = 256) {
  const r = rng(seed);
  const g = new Float32Array(period * period);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const at = (x: number, y: number) => g[((y % period) + period) % period * period + (((x % period) + period) % period)];
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function toTexture(c: HTMLCanvasElement, srgb = true, repeat = false) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

export interface WoodOptions { seed: number; dark: [number, number, number]; light: [number, number, number]; rings?: number; w?: number; h?: number }

/** Lacquered wood: long grain along x with figure, pores and soft growth rings. Returns color + roughness maps. */
export function woodTextures(o: WoodOptions) {
  const w = o.w ?? 1024, h = o.h ?? 512;
  const [c, x] = canvas(w, h);
  const [rc, rx] = canvas(w, h);
  const img = x.createImageData(w, h), rim = rx.createImageData(w, h);
  const n1 = makeNoise(o.seed), n2 = makeNoise(o.seed + 7), n3 = makeNoise(o.seed + 13);
  const rings = o.rings ?? 9;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const u = i / w, v = j / h;
      const warp = n1(u * 6, v * 3) * 2.2 + n2(u * 18, v * 9) * 0.35;
      const ring = Math.sin((v * rings + warp) * Math.PI * 2);
      const grain = n3(u * 3, v * 140) * 0.6 + n3(u * 9, v * 300) * 0.4;
      const pores = n2(u * 220, v * 900) > 0.82 ? 0.25 : 0;
      let k = 0.5 + 0.28 * ring + 0.32 * (grain - 0.5) - pores;
      k = Math.min(1, Math.max(0, k));
      const p = (j * w + i) * 4;
      img.data[p] = o.dark[0] + (o.light[0] - o.dark[0]) * k;
      img.data[p + 1] = o.dark[1] + (o.light[1] - o.dark[1]) * k;
      img.data[p + 2] = o.dark[2] + (o.light[2] - o.dark[2]) * k;
      img.data[p + 3] = 255;
      const r = 120 + 70 * (grain - 0.5) + pores * 200;
      rim.data[p] = rim.data[p + 1] = rim.data[p + 2] = r; rim.data[p + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0); rx.putImageData(rim, 0, 0);
  const map = toTexture(c, true, true);
  const roughnessMap = toTexture(rc, false, true);
  return { map, roughnessMap };
}

/** Atlas of 16 antique book spines (leather, gilt bands, titles as gilt dashes). Each tile is 64x256. */
export function spineAtlas(seed = 5) {
  const tw = 64, th = 256, cols = 16;
  const [c, x] = canvas(tw * cols, th);
  const r = rng(seed);
  const leathers = ["#4a1914", "#2e1d14", "#1f2a22", "#1b2033", "#3b2a17", "#521f1b", "#2a1a12", "#263224", "#3d1a22", "#1d1b1a"];
  for (let k = 0; k < cols; k++) {
    const ox = k * tw;
    x.fillStyle = leathers[Math.floor(r() * leathers.length)];
    x.fillRect(ox, 0, tw, th);
    // leather mottling
    for (let s = 0; s < 260; s++) {
      x.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,220,180"},${0.03 + r() * 0.05})`;
      x.beginPath(); x.arc(ox + r() * tw, r() * th, 1 + r() * 4, 0, Math.PI * 2); x.fill();
    }
    // rounded spine shading
    const g = x.createLinearGradient(ox, 0, ox + tw, 0);
    g.addColorStop(0, "rgba(0,0,0,0.55)"); g.addColorStop(0.35, "rgba(255,230,200,0.10)");
    g.addColorStop(0.6, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.6)");
    x.fillStyle = g; x.fillRect(ox, 0, tw, th);
    const gold = r() < 0.75;
    const gc = gold ? "#c9a35a" : "#9a8a70";
    const bands = 2 + Math.floor(r() * 4);
    x.strokeStyle = gc; x.fillStyle = gc;
    for (let b = 0; b < bands; b++) {
      const y = 14 + b * (th - 28) / Math.max(1, bands - 1);
      x.globalAlpha = 0.85;
      x.fillRect(ox + 3, y - 2, tw - 6, 3);
      if (r() < 0.6) x.fillRect(ox + 3, y + 4, tw - 6, 1);
    }
    // title panel
    const py = 60 + r() * 50;
    x.globalAlpha = 0.9;
    if (r() < 0.5) { x.fillStyle = "#1a0f0a"; x.fillRect(ox + 8, py, tw - 16, 44); x.fillStyle = gc; }
    for (let l = 0; l < 3; l++) x.fillRect(ox + 14 + r() * 6, py + 10 + l * 10, tw - 32 - r() * 10, 2);
    // ornament
    x.beginPath(); x.arc(ox + tw / 2, th - 60, 6 + r() * 4, 0, Math.PI * 2); x.lineWidth = 1.5; x.stroke();
    x.globalAlpha = 1;
  }
  const t = toTexture(c);
  return { texture: t, tiles: cols };
}

/**
 * Normal map of the record surface in polar layout: concentric grooves with tiny wobble,
 * the lead-in, a few track gaps and the run-out. Mapped onto a disc whose UV is planar (0..1).
 */
export function grooveNormalMap(size = 2048, gapsAt: number[] = [0.5, 0.62, 0.74, 0.86]) {
  const [c, x] = canvas(size, size);
  const img = x.createImageData(size, size);
  const n = makeNoise(31);
  const rOuter = 0.5, rInner = 0.5 * (0.062 / 0.15);
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const u = i / size - 0.5, v = j / size - 0.5;
      const r = Math.hypot(u, v);
      const p = (j * size + i) * 4;
      let nx = 0, ny = 0;
      if (r < rOuter && r > rInner) {
        const rr = (r - rInner) / (rOuter - rInner);
        let gap = 0;
        for (const g of gapsAt) gap = Math.max(gap, 1 - Math.min(1, Math.abs(rr - g) * 140));
        const freq = 520;
        const wob = n(Math.atan2(v, u) * 30, rr * 40) * 0.25;
        const s = Math.sin((rr * freq + wob) * Math.PI * 2) * (1 - gap) * 0.55;
        nx = (u / r) * s; ny = (v / r) * s;
      }
      img.data[p] = 128 + nx * 127; img.data[p + 1] = 128 - ny * 127; img.data[p + 2] = 255; img.data[p + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  const t = toTexture(c, false);
  t.generateMipmaps = true;
  return t;
}

/** Record label: teal paper with gilt lettering. Redrawn on every track change (title on the label). */
export class RecordLabel {
  readonly canvas: HTMLCanvasElement;
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  constructor(private size = 512) {
    const [c, x] = canvas(size, size);
    this.canvas = c; this.ctx = x;
    this.texture = toTexture(c);
  }
  draw(title: string, number: number, paper = "#3f7a74", ink = "#e9d7a4") {
    const x = this.ctx, s = this.size, m = s / 2;
    x.clearRect(0, 0, s, s);
    x.fillStyle = paper;
    x.beginPath(); x.arc(m, m, m, 0, Math.PI * 2); x.fill();
    const g = x.createRadialGradient(m * 0.8, m * 0.7, 10, m, m, m);
    g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(1, "rgba(0,0,0,0.25)");
    x.fillStyle = g; x.fill();
    // paper fibres
    const r = rng(number + 3);
    for (let i = 0; i < 900; i++) {
      x.fillStyle = `rgba(255,255,255,${r() * 0.04})`;
      x.fillRect(r() * s, r() * s, 1 + r() * 2, 1);
    }
    x.strokeStyle = ink; x.fillStyle = ink; x.globalAlpha = 0.85;
    x.lineWidth = 2; x.beginPath(); x.arc(m, m, m - 14, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 1; x.beginPath(); x.arc(m, m, m - 22, 0, Math.PI * 2); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `600 ${s * 0.07}px "Cormorant Garamond", serif`;
    this.arcText("ENTRE  MARES", m, m, m - 52, -Math.PI / 2, s * 0.012);
    x.font = `italic 500 ${s * 0.058}px "Cormorant Garamond", serif`;
    this.wrap(title, m, m + s * 0.17, s * 0.62, s * 0.064);
    x.font = `500 ${s * 0.035}px "Cormorant Garamond", serif`;
    x.fillText(`LADO A  ·  FAIXA ${String(number).padStart(2, "0")}  ·  33⅓`, m, m - s * 0.17);
    x.fillText("para Rebeca Teles", m, m + s * 0.33);
    x.globalAlpha = 1;
    // spindle hole shadow
    x.fillStyle = "rgba(0,0,0,0.5)"; x.beginPath(); x.arc(m, m, s * 0.03, 0, Math.PI * 2); x.fill();
    this.texture.needsUpdate = true;
  }
  private arcText(t: string, cx: number, cy: number, rad: number, mid: number, track: number) {
    const x = this.ctx;
    const widths = [...t].map((ch) => x.measureText(ch).width + track);
    const total = widths.reduce((a, b) => a + b, 0);
    let a = mid - total / rad / 2;
    for (let i = 0; i < t.length; i++) {
      const w = widths[i];
      x.save(); x.translate(cx + Math.cos(a + w / rad / 2) * rad, cy + Math.sin(a + w / rad / 2) * rad);
      x.rotate(a + w / rad / 2 + Math.PI / 2); x.fillText(t[i], 0, 0); x.restore();
      a += w / rad;
    }
  }
  private wrap(t: string, cx: number, cy: number, maxW: number, lh: number) {
    const x = this.ctx, words = t.split(/\s+/), lines: string[] = [];
    let cur = "";
    for (const w of words) {
      const tryL = cur ? cur + " " + w : w;
      if (x.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryL;
    }
    if (cur) lines.push(cur);
    const y0 = cy - ((lines.length - 1) * lh) / 2;
    lines.slice(0, 3).forEach((l, i) => x.fillText(l, cx, y0 + i * lh));
  }
}

/** Woven speaker cloth with a tweed pattern. */
export function clothTexture() {
  const [c, x] = canvas(256, 256);
  x.fillStyle = "#3a2c1e"; x.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 256; j += 2) {
    for (let i = 0; i < 256; i += 2) {
      const k = ((i >> 1) + (j >> 1)) % 2 ? 0.1 : -0.05;
      x.fillStyle = `rgba(${k > 0 ? "220,190,140" : "0,0,0"},${Math.abs(k) + Math.random() * 0.06})`;
      x.fillRect(i, j, 2, 2);
    }
  }
  return toTexture(c, true, true);
}

/** Cream VU-meter dial with amber backlight, red zone and the "VU" mark. The needle is a separate mesh. */
export function vuDial() {
  const [c, x] = canvas(256, 128);
  const g = x.createRadialGradient(128, 150, 10, 128, 120, 170);
  g.addColorStop(0, "#ffd58a"); g.addColorStop(0.7, "#e7a24a"); g.addColorStop(1, "#7a4a1e");
  x.fillStyle = g; x.fillRect(0, 0, 256, 128);
  x.strokeStyle = "#3b2410"; x.fillStyle = "#3b2410"; x.lineWidth = 2;
  x.beginPath(); x.arc(128, 150, 110, Math.PI * 1.18, Math.PI * 1.82); x.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (1.18 + 0.64 * (i / 10));
    const r0 = i % 2 ? 100 : 96;
    x.strokeStyle = i >= 8 ? "#a3170f" : "#3b2410";
    x.beginPath(); x.moveTo(128 + Math.cos(a) * r0, 150 + Math.sin(a) * r0);
    x.lineTo(128 + Math.cos(a) * 112, 150 + Math.sin(a) * 112); x.stroke();
  }
  x.strokeStyle = "#a3170f"; x.lineWidth = 5;
  x.beginPath(); x.arc(128, 150, 106, Math.PI * 1.69, Math.PI * 1.82); x.stroke();
  x.font = "600 22px 'Cormorant Garamond', serif"; x.textAlign = "center"; x.fillStyle = "#3b2410";
  x.fillText("VU", 128, 108);
  return toTexture(c);
}

/** Dark damask wallpaper. */
export function wallpaper() {
  const [c, x] = canvas(512, 512);
  x.fillStyle = "#140e0b"; x.fillRect(0, 0, 512, 512);
  x.strokeStyle = "rgba(120,80,50,0.10)"; x.lineWidth = 2;
  for (let k = 0; k < 4; k++) {
    for (let l = 0; l < 4; l++) {
      const cx = k * 128 + (l % 2) * 64, cy = l * 128;
      x.beginPath();
      x.ellipse(cx, cy, 30, 52, 0, 0, Math.PI * 2);
      x.moveTo(cx, cy - 52); x.bezierCurveTo(cx + 40, cy - 20, cx - 40, cy + 20, cx, cy + 52);
      x.stroke();
    }
  }
  const n = makeNoise(9);
  const img = x.getImageData(0, 0, 512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const p = i / 4, u = p % 512, v = Math.floor(p / 512);
    const k = (n(u / 30, v / 30) - 0.5) * 14;
    img.data[i] += k; img.data[i + 1] += k * 0.8; img.data[i + 2] += k * 0.6;
  }
  x.putImageData(img, 0, 0);
  return toTexture(c, true, true);
}

/** Glyph atlas for ASCII particles and the ASCII veil: 16 glyphs ordered dark→bright, 64px each. */
export function glyphAtlas() {
  const glyphs = " .·:;-~=+*≈#%@&§";
  const [c, x] = canvas(64 * 16, 64);
  x.fillStyle = "#000"; x.fillRect(0, 0, c.width, 64);
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = "52px VT323, 'Courier New', monospace";
  [...glyphs].forEach((g, i) => x.fillText(g, i * 64 + 32, 34));
  const t = toTexture(c, false);
  t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  return t;
}

/** Soft round sprite used by droplets, bubbles and dust. */
export function softDot() {
  const [c, x] = canvas(64, 64);
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.6)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return toTexture(c, false);
}

/** Knurled metal (vertical lines) used on the brass knobs. */
export function knurl() {
  const [c, x] = canvas(256, 32);
  for (let i = 0; i < 256; i++) {
    const k = 128 + Math.sin(i * 0.9) * 110;
    x.fillStyle = `rgb(${k},${k},${k})`; x.fillRect(i, 0, 1, 32);
  }
  return toTexture(c, false, true);
}
