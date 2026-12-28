/**
 * Symbols seen in the deep under the record (four parallax layers, one 512 px tile each) and the
 * sky the water reflects. Each song picks its motifs; they are drawn as light in the dark water.
 */
import type { Palette, Weather } from "../data/types";
import { rng } from "./textures";

type Ctx = CanvasRenderingContext2D;
type Painter = (x: Ctx, s: number, r: () => number, col: string) => void;

const TAU = Math.PI * 2;
function glow(x: Ctx, col: string, blur: number, width: number) {
  x.strokeStyle = col; x.fillStyle = col; x.lineWidth = width; x.shadowColor = col; x.shadowBlur = blur;
  x.lineCap = "round"; x.lineJoin = "round";
}
function poly(x: Ctx, pts: [number, number][], close = false) {
  x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); if (close) x.closePath();
}

const M: Record<string, Painter> = {
  cruz(x, s, _r, c) {
    glow(x, c, s * 0.06, s * 0.035);
    const m = s / 2;
    x.beginPath(); x.moveTo(m, s * 0.18); x.lineTo(m, s * 0.84); x.moveTo(m - s * 0.2, s * 0.36); x.lineTo(m + s * 0.2, s * 0.36); x.stroke();
    x.globalAlpha = 0.25; x.lineWidth = s * 0.006;
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; x.beginPath(); x.moveTo(m + Math.cos(a) * s * 0.12, s * 0.36 + Math.sin(a) * s * 0.12); x.lineTo(m + Math.cos(a) * s * 0.46, s * 0.36 + Math.sin(a) * s * 0.46); x.stroke(); }
  },
  luz(x, s, r, c) {
    glow(x, c, s * 0.04, s * 0.01);
    for (let i = 0; i < 9; i++) {
      const x0 = s * (0.15 + r() * 0.7);
      x.globalAlpha = 0.25 + r() * 0.4; x.lineWidth = s * (0.01 + r() * 0.04);
      x.beginPath(); x.moveTo(x0, 0); x.lineTo(x0 + s * (r() - 0.5) * 0.3, s); x.stroke();
    }
  },
  peixes(x, s, r, c) {
    glow(x, c, s * 0.015, 1);
    for (let i = 0; i < 70; i++) {
      const a = r() * TAU, d = s * (0.12 + r() * 0.3);
      const px = s / 2 + Math.cos(a) * d, py = s / 2 + Math.sin(a) * d, L = s * (0.015 + r() * 0.02), dir = a + Math.PI / 2;
      x.globalAlpha = 0.4 + r() * 0.5;
      x.beginPath(); x.ellipse(px, py, L, L * 0.35, dir, 0, TAU); x.fill();
      x.beginPath(); x.moveTo(px - Math.cos(dir) * L, py - Math.sin(dir) * L);
      x.lineTo(px - Math.cos(dir) * L * 1.7 + Math.cos(dir + 1.2) * L * 0.5, py - Math.sin(dir) * L * 1.7 + Math.sin(dir + 1.2) * L * 0.5);
      x.lineTo(px - Math.cos(dir) * L * 1.7 + Math.cos(dir - 1.2) * L * 0.5, py - Math.sin(dir) * L * 1.7 + Math.sin(dir - 1.2) * L * 0.5); x.fill();
    }
  },
  baleia(x, s, _r, c) {
    glow(x, c, s * 0.03, s * 0.012);
    x.globalAlpha = 0.85;
    x.beginPath();
    x.moveTo(s * 0.12, s * 0.52);
    x.bezierCurveTo(s * 0.2, s * 0.3, s * 0.62, s * 0.28, s * 0.78, s * 0.45);
    x.bezierCurveTo(s * 0.84, s * 0.5, s * 0.88, s * 0.42, s * 0.94, s * 0.34);
    x.lineTo(s * 0.92, s * 0.5); x.lineTo(s * 0.97, s * 0.6);
    x.bezierCurveTo(s * 0.9, s * 0.56, s * 0.84, s * 0.56, s * 0.78, s * 0.58);
    x.bezierCurveTo(s * 0.6, s * 0.72, s * 0.24, s * 0.7, s * 0.12, s * 0.52);
    x.stroke();
    x.globalAlpha = 0.35; x.fill();
    x.globalAlpha = 0.9; x.beginPath(); x.arc(s * 0.22, s * 0.5, s * 0.01, 0, TAU); x.fill();
  },
  ossos(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.014);
    for (let i = 0; i < 16; i++) {
      const px = s * (0.1 + r() * 0.8), py = s * (0.2 + r() * 0.65), L = s * (0.06 + r() * 0.08), a = r() * Math.PI;
      const dx = Math.cos(a) * L, dy = Math.sin(a) * L;
      x.globalAlpha = 0.5 + r() * 0.4;
      x.beginPath(); x.moveTo(px - dx, py - dy); x.lineTo(px + dx, py + dy); x.stroke();
      for (const k of [-1, 1]) { x.beginPath(); x.arc(px + dx * k, py + dy * k, s * 0.012, 0, TAU); x.fill(); }
    }
  },
  correntes(x, s, _r, c) {
    glow(x, c, s * 0.02, s * 0.012);
    for (const cx of [0.3, 0.7]) for (let i = 0; i < 9; i++) {
      const y = s * (0.06 + i * 0.105), w = s * 0.045, hgt = s * 0.06;
      x.globalAlpha = 0.75;
      x.beginPath();
      if (i % 2) x.ellipse(s * cx, y, w * 0.35, hgt, 0, 0, TAU); else x.ellipse(s * cx, y, w, hgt * 0.6, 0, 0, TAU);
      x.stroke();
    }
    // one link broken open
    x.globalAlpha = 1; x.lineWidth = s * 0.016;
    x.beginPath(); x.arc(s * 0.5, s * 0.5, s * 0.07, 0.6, TAU - 0.6); x.stroke();
  },
  figueira(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.018);
    const branch = (px: number, py: number, a: number, L: number, d: number) => {
      const qx = px + Math.cos(a) * L, qy = py + Math.sin(a) * L;
      x.lineWidth = Math.max(1, d * s * 0.006);
      x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke();
      if (d <= 0) { x.globalAlpha = 0.55; x.beginPath(); x.ellipse(qx, qy, s * 0.03, s * 0.02, a, 0, TAU); x.fill(); x.globalAlpha = 0.85; return; }
      branch(qx, qy, a - 0.45 - r() * 0.3, L * 0.72, d - 1);
      branch(qx, qy, a + 0.45 + r() * 0.3, L * 0.72, d - 1);
    };
    x.globalAlpha = 0.85;
    branch(s * 0.5, s * 0.95, -Math.PI / 2, s * 0.2, 5);
  },
  flor(x, s, r, c) {
    glow(x, c, s * 0.03, s * 0.01);
    // thorns around, one lily in the middle (Cânticos 2:2)
    x.globalAlpha = 0.45;
    for (let i = 0; i < 14; i++) {
      const a = r() * TAU, d = s * (0.25 + r() * 0.2);
      const px = s / 2 + Math.cos(a) * d, py = s / 2 + Math.sin(a) * d;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + 2.6) * s * 0.06, py + Math.sin(a + 2.6) * s * 0.06); x.stroke();
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a - 2.6) * s * 0.05, py + Math.sin(a - 2.6) * s * 0.05); x.stroke();
    }
    x.globalAlpha = 0.95;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      x.beginPath(); x.ellipse(s / 2 + Math.cos(a) * s * 0.07, s / 2 + Math.sin(a) * s * 0.07, s * 0.075, s * 0.03, a, 0, TAU); x.fill();
    }
  },
  chuva(x, s, r, c) {
    glow(x, c, s * 0.01, s * 0.004);
    for (let i = 0; i < 160; i++) { const px = r() * s, py = r() * s, L = s * (0.03 + r() * 0.06); x.globalAlpha = 0.2 + r() * 0.5; x.beginPath(); x.moveTo(px, py); x.lineTo(px - L * 0.15, py + L); x.stroke(); }
  },
  cisterna(x, s, _r, c) {
    glow(x, c, s * 0.02, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.8;
    for (let k = 0; k < 7; k++) {
      x.beginPath();
      x.arc(m, m, s * (0.12 + k * 0.05), 0, TAU);
      x.setLineDash([s * 0.05, s * 0.012]); x.stroke();
    }
    x.setLineDash([]);
    // the crack: water leaks out
    x.lineWidth = s * 0.008; x.globalAlpha = 1;
    poly(x, [[m, m - s * 0.45], [m + s * 0.03, m - s * 0.3], [m - s * 0.02, m - s * 0.18], [m + s * 0.04, m - s * 0.05]]); x.stroke();
  },
  nuvens(x, s, r, c) {
    glow(x, c, s * 0.08, 1);
    for (let i = 0; i < 12; i++) { x.globalAlpha = 0.12 + r() * 0.2; x.beginPath(); x.ellipse(s * r(), s * r(), s * (0.12 + r() * 0.15), s * (0.05 + r() * 0.06), 0, 0, TAU); x.fill(); }
  },
  estrelas(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.003);
    const pts: [number, number][] = [];
    for (let i = 0; i < 90; i++) { const px = r() * s, py = r() * s, z = r(); x.globalAlpha = 0.3 + z * 0.7; x.beginPath(); x.arc(px, py, s * 0.002 + z * s * 0.006, 0, TAU); x.fill(); if (z > 0.86) pts.push([px, py]); }
    x.globalAlpha = 0.25; if (pts.length > 2) { poly(x, pts.slice(0, 7)); x.stroke(); }
  },
  relogio(x, s, _r, c) {
    glow(x, c, s * 0.03, s * 0.012);
    const m = s / 2, R = s * 0.36;
    x.globalAlpha = 0.85; x.beginPath(); x.arc(m, m, R, 0, TAU); x.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; x.beginPath(); x.moveTo(m + Math.cos(a) * R * 0.85, m + Math.sin(a) * R * 0.85); x.lineTo(m + Math.cos(a) * R * 0.97, m + Math.sin(a) * R * 0.97); x.stroke(); }
    x.lineWidth = s * 0.016; x.beginPath(); x.moveTo(m, m); x.lineTo(m + R * 0.5, m - R * 0.2); x.stroke();
    x.lineWidth = s * 0.008; x.beginPath(); x.moveTo(m, m); x.lineTo(m - R * 0.1, m - R * 0.82); x.stroke();
  },
  ampulheta(x, s, r, c) {
    glow(x, c, s * 0.03, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.85;
    poly(x, [[m - s * 0.18, s * 0.16], [m + s * 0.18, s * 0.16], [m + s * 0.02, m], [m + s * 0.18, s * 0.84], [m - s * 0.18, s * 0.84], [m - s * 0.02, m]], true); x.stroke();
    x.globalAlpha = 0.6;
    for (let i = 0; i < 60; i++) { const k = r(); x.beginPath(); x.arc(m + (r() - 0.5) * s * 0.3 * k, s * 0.84 - k * s * 0.12, s * 0.004, 0, TAU); x.fill(); }
    x.beginPath(); x.moveTo(m, m); x.lineTo(m, s * 0.78); x.stroke();
  },
  portas(x, s, _r, c) {
    // elevator doors, closed, with the floor dial above (O Homem Que Mora em Mim)
    glow(x, c, s * 0.025, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 0.85;
    x.strokeRect(m - s * 0.22, s * 0.26, s * 0.44, s * 0.62);
    x.beginPath(); x.moveTo(m, s * 0.26); x.lineTo(m, s * 0.88); x.stroke();
    x.beginPath(); x.arc(m, s * 0.17, s * 0.07, Math.PI, TAU); x.stroke();
    x.lineWidth = s * 0.006; x.beginPath(); x.moveTo(m, s * 0.17); x.lineTo(m + s * 0.05, s * 0.12); x.stroke();
  },
  portasAbertas(x, s, _r, c) {
    glow(x, c, s * 0.05, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 0.85;
    x.strokeRect(m - s * 0.22, s * 0.26, s * 0.44, s * 0.62);
    x.globalAlpha = 0.5; x.fillRect(m - s * 0.14, s * 0.27, s * 0.28, s * 0.6);
    x.globalAlpha = 0.9; x.strokeRect(m - s * 0.22, s * 0.26, s * 0.08, s * 0.62); x.strokeRect(m + s * 0.14, s * 0.26, s * 0.08, s * 0.62);
  },
  espelho(x, s, _r, c) {
    // two profiles facing each other: the man and the man who lives in him
    glow(x, c, s * 0.025, s * 0.012);
    const prof = (dir: number) => {
      const m = s / 2 + dir * s * 0.02;
      x.beginPath();
      x.moveTo(m, s * 0.15);
      x.bezierCurveTo(m + dir * s * 0.16, s * 0.15, m + dir * s * 0.2, s * 0.3, m + dir * s * 0.17, s * 0.38);
      x.lineTo(m + dir * s * 0.22, s * 0.46); x.lineTo(m + dir * s * 0.17, s * 0.48);
      x.bezierCurveTo(m + dir * s * 0.19, s * 0.56, m + dir * s * 0.14, s * 0.6, m + dir * s * 0.1, s * 0.62);
      x.lineTo(m + dir * s * 0.12, s * 0.85);
      x.stroke();
    };
    x.globalAlpha = 0.85; prof(-1); x.globalAlpha = 0.45; prof(1);
  },
  coroas(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.01);
    for (let i = 0; i < 5; i++) {
      const cx = s * (0.15 + r() * 0.7), cy = s * (0.2 + r() * 0.6), w = s * (0.08 + r() * 0.06), a = (r() - 0.5) * 1.2;
      x.save(); x.translate(cx, cy); x.rotate(a); x.globalAlpha = 0.4 + r() * 0.5;
      poly(x, [[-w, w * 0.4], [-w, -w * 0.3], [-w * 0.5, w * 0.05], [0, -w * 0.5], [w * 0.5, w * 0.05], [w, -w * 0.3], [w, w * 0.4]], true); x.stroke();
      x.restore();
    }
  },
  livro(x, s, r, c) {
    glow(x, c, s * 0.03, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 0.85;
    x.beginPath(); x.moveTo(m, s * 0.32); x.quadraticCurveTo(m - s * 0.15, s * 0.26, m - s * 0.32, s * 0.3); x.lineTo(m - s * 0.32, s * 0.68); x.quadraticCurveTo(m - s * 0.15, s * 0.64, m, s * 0.7); x.closePath(); x.stroke();
    x.beginPath(); x.moveTo(m, s * 0.32); x.quadraticCurveTo(m + s * 0.15, s * 0.26, m + s * 0.32, s * 0.3); x.lineTo(m + s * 0.32, s * 0.68); x.quadraticCurveTo(m + s * 0.15, s * 0.64, m, s * 0.7); x.closePath(); x.stroke();
    x.globalAlpha = 0.35; x.lineWidth = s * 0.004;
    for (let i = 0; i < 8; i++) for (const d of [-1, 1]) { const y = s * (0.37 + i * 0.035); x.beginPath(); x.moveTo(m + d * s * 0.04, y); x.lineTo(m + d * s * (0.12 + r() * 0.15), y - s * 0.01); x.stroke(); }
  },
  lampada(x, s, _r, c) {
    glow(x, c, s * 0.12, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 1; x.beginPath(); x.arc(m, s * 0.48, s * 0.05, 0, TAU); x.fill();
    x.globalAlpha = 0.7; x.strokeRect(m - s * 0.1, s * 0.34, s * 0.2, s * 0.3);
    x.beginPath(); x.moveTo(m - s * 0.06, s * 0.34); x.lineTo(m, s * 0.26); x.lineTo(m + s * 0.06, s * 0.34); x.stroke();
    x.beginPath(); x.arc(m, s * 0.24, s * 0.03, 0, TAU); x.stroke();
  },
  mochila(x, s, _r, c) {
    glow(x, c, s * 0.04, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.8;
    x.beginPath(); x.roundRect(m - s * 0.17, s * 0.3, s * 0.34, s * 0.46, s * 0.08); x.stroke();
    x.beginPath(); x.arc(m, s * 0.3, s * 0.08, Math.PI, TAU); x.stroke();
    x.beginPath(); x.roundRect(m - s * 0.11, s * 0.5, s * 0.22, s * 0.16, s * 0.03); x.stroke();
    x.shadowBlur = s * 0.15; x.globalAlpha = 1; x.beginPath(); x.arc(m, s * 0.42, s * 0.03, 0, TAU); x.fill();
  },
  trem(x, s, r, c) {
    glow(x, c, s * 0.03, s * 0.01);
    x.globalAlpha = 0.7;
    x.beginPath(); x.moveTo(0, s * 0.7); x.lineTo(s, s * 0.7); x.moveTo(0, s * 0.74); x.lineTo(s, s * 0.74); x.stroke();
    for (let i = 0; i < 3; i++) {
      const x0 = s * (0.08 + i * 0.3);
      x.strokeRect(x0, s * 0.5, s * 0.26, s * 0.18);
      for (let k = 0; k < 3; k++) { x.globalAlpha = 0.4 + r() * 0.5; x.fillRect(x0 + s * (0.03 + k * 0.075), s * 0.54, s * 0.05, s * 0.05); }
      x.globalAlpha = 0.7;
    }
    x.beginPath(); x.arc(s * 0.85, s * 0.3, s * 0.06, 0, TAU); x.stroke(); // the station clock
  },
  radio(x, s, _r, c) {
    glow(x, c, s * 0.02, s * 0.008);
    const m = s / 2;
    x.globalAlpha = 0.85;
    poly(x, [[m - s * 0.12, s * 0.85], [m, s * 0.3], [m + s * 0.12, s * 0.85]]); x.stroke();
    for (let k = 1; k <= 5; k++) { x.globalAlpha = 0.9 - k * 0.15; x.beginPath(); x.arc(m, s * 0.3, s * 0.06 * k, -Math.PI * 0.85, -Math.PI * 0.15); x.stroke(); }
  },
  brasa(x, s, r, c) {
    glow(x, c, s * 0.08, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 1; x.beginPath(); x.ellipse(m, s * 0.55, s * 0.08, s * 0.06, 0, 0, TAU); x.fill();
    x.globalAlpha = 0.6;
    for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(m + (r() - 0.5) * s * 0.4, s * (0.15 + r() * 0.4), s * (0.003 + r() * 0.006), 0, TAU); x.fill(); }
    // the tongs of the seraph
    x.globalAlpha = 0.55; x.lineWidth = s * 0.008;
    x.beginPath(); x.moveTo(m + s * 0.05, s * 0.52); x.lineTo(m + s * 0.38, s * 0.22); x.moveTo(m + s * 0.07, s * 0.58); x.lineTo(m + s * 0.4, s * 0.28); x.stroke();
  },
  cordeiro(x, s, r, c) {
    glow(x, c, s * 0.03, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 0.8;
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; x.beginPath(); x.arc(m + Math.cos(a) * s * 0.14, s * 0.5 + Math.sin(a) * s * 0.08, s * 0.045, 0, TAU); x.stroke(); }
    x.beginPath(); x.ellipse(m + s * 0.2, s * 0.42, s * 0.06, s * 0.045, -0.3, 0, TAU); x.stroke();
    for (const lx of [-0.09, -0.03, 0.05, 0.11]) { x.beginPath(); x.moveTo(m + s * lx, s * 0.58); x.lineTo(m + s * lx, s * 0.72); x.stroke(); }
    x.globalAlpha = 0.3; x.beginPath(); x.arc(m + s * 0.2, s * 0.42, s * 0.12, 0, TAU); x.stroke(); // halo
    void r;
  },
  areia(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.008);
    const m = s / 2;
    x.globalAlpha = 0.75;
    poly(x, [[m - s * 0.18, s * 0.62], [m - s * 0.18, s * 0.42], [m, s * 0.28], [m + s * 0.18, s * 0.42], [m + s * 0.18, s * 0.62]]); x.stroke();
    x.globalAlpha = 0.5;
    for (let i = 0; i < 120; i++) { const px = m + (r() - 0.5) * s * 0.6, py = s * (0.62 + r() * 0.25); x.beginPath(); x.arc(px, py, s * 0.003, 0, TAU); x.fill(); }
  },
  rocha(x, s, _r, c) {
    glow(x, c, s * 0.03, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.85;
    poly(x, [[m - s * 0.15, s * 0.6], [m - s * 0.15, s * 0.42], [m, s * 0.3], [m + s * 0.15, s * 0.42], [m + s * 0.15, s * 0.6]]); x.stroke();
    poly(x, [[m - s * 0.35, s * 0.86], [m - s * 0.25, s * 0.62], [m + s * 0.28, s * 0.6], [m + s * 0.38, s * 0.86]], true); x.globalAlpha = 0.4; x.fill();
  },
  po(x, s, r, c) {
    glow(x, c, s * 0.01, 1);
    for (let i = 0; i < 700; i++) { const a = r() * TAU * 3, d = r() * s * 0.42; x.globalAlpha = 0.15 + r() * 0.5; x.beginPath(); x.arc(s / 2 + Math.cos(a + d * 0.02) * d, s / 2 + Math.sin(a + d * 0.02) * d, s * (0.001 + r() * 0.004), 0, TAU); x.fill(); }
  },
  veu(x, s, r, c) {
    // the curtain torn from top to bottom (Mateus 27:51)
    glow(x, c, s * 0.03, s * 0.006);
    const m = s / 2;
    x.globalAlpha = 0.5;
    for (let i = 0; i < 18; i++) {
      const x0 = s * (0.08 + i * 0.047), side = x0 < m ? -1 : 1;
      x.beginPath(); x.moveTo(x0, s * 0.05);
      x.quadraticCurveTo(x0 + side * s * 0.05 * (i % 3), s * 0.5, x0 + side * s * (0.05 + Math.abs(x0 - m) / s * 0.3), s * 0.95); x.stroke();
    }
    x.globalAlpha = 1; x.lineWidth = s * 0.012;
    let y = s * 0.05, px = m;
    x.beginPath(); x.moveTo(px, y);
    while (y < s * 0.95) { y += s * 0.05; px = m + (r() - 0.5) * s * 0.05; x.lineTo(px, y); }
    x.stroke();
  },
  barco(x, s, _r, c) {
    glow(x, c, s * 0.025, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.85;
    x.beginPath(); x.moveTo(m - s * 0.25, s * 0.6); x.quadraticCurveTo(m, s * 0.72, m + s * 0.25, s * 0.6); x.closePath(); x.stroke();
    x.beginPath(); x.moveTo(m, s * 0.62); x.lineTo(m, s * 0.22); x.lineTo(m + s * 0.16, s * 0.54); x.closePath(); x.stroke();
    x.globalAlpha = 0.5;
    for (let k = 0; k < 4; k++) { x.beginPath(); for (let i = 0; i <= 40; i++) { const px = (i / 40) * s, py = s * (0.74 + k * 0.05) + Math.sin(i * 0.6 + k) * s * 0.015; if (i) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); }
  },
  coracao(x, s, _r, c) {
    glow(x, c, s * 0.05, s * 0.012);
    const m = s / 2;
    x.globalAlpha = 0.85;
    x.beginPath(); x.moveTo(m, s * 0.72);
    x.bezierCurveTo(m - s * 0.38, s * 0.48, m - s * 0.18, s * 0.18, m, s * 0.36);
    x.bezierCurveTo(m + s * 0.18, s * 0.18, m + s * 0.38, s * 0.48, m, s * 0.72);
    x.stroke();
  },
  gotas(x, s, r, c) {
    glow(x, c, s * 0.02, 1);
    for (let i = 0; i < 26; i++) {
      const px = s * r(), py = s * r(), d = s * (0.012 + r() * 0.02);
      x.globalAlpha = 0.4 + r() * 0.5;
      x.beginPath(); x.moveTo(px, py - d * 2); x.quadraticCurveTo(px + d, py, px, py + d); x.quadraticCurveTo(px - d, py, px, py - d * 2); x.fill();
    }
  },
  sol(x, s, _r, c) {
    glow(x, c, s * 0.12, s * 0.01);
    const m = s / 2;
    x.globalAlpha = 0.9; x.beginPath(); x.arc(m, s * 0.62, s * 0.12, Math.PI, TAU); x.fill();
    x.globalAlpha = 0.45;
    for (let i = 0; i < 13; i++) { const a = Math.PI + (i / 12) * Math.PI; x.beginPath(); x.moveTo(m + Math.cos(a) * s * 0.16, s * 0.62 + Math.sin(a) * s * 0.16); x.lineTo(m + Math.cos(a) * s * 0.4, s * 0.62 + Math.sin(a) * s * 0.4); x.stroke(); }
    x.beginPath(); x.moveTo(0, s * 0.62); x.lineTo(s, s * 0.62); x.stroke();
  },
  monte(x, s, _r, c) {
    glow(x, c, s * 0.03, s * 0.01);
    x.globalAlpha = 0.8;
    poly(x, [[0, s * 0.8], [s * 0.3, s * 0.4], [s * 0.42, s * 0.5], [s * 0.6, s * 0.25], [s, s * 0.8]]); x.stroke();
    x.globalAlpha = 0.25; x.fill();
  },
  onda(x, s, _r, c) {
    glow(x, c, s * 0.02, s * 0.01);
    for (let k = 0; k < 6; k++) {
      x.globalAlpha = 0.25 + k * 0.1;
      x.beginPath();
      for (let i = 0; i <= 60; i++) { const px = (i / 60) * s, py = s * (0.25 + k * 0.1) + Math.sin(i * 0.35 + k * 1.3) * s * 0.03 * (1 + k * 0.3); if (i) x.lineTo(px, py); else x.moveTo(px, py); }
      x.stroke();
    }
  },
  vela(x, s, r, c) {
    glow(x, c, s * 0.08, s * 0.01);
    for (let i = 0; i < 7; i++) {
      const px = s * (0.15 + i * 0.12), hgt = s * (0.12 + r() * 0.15), base = s * 0.75;
      x.globalAlpha = 0.6; x.strokeRect(px - s * 0.02, base - hgt, s * 0.04, hgt);
      x.globalAlpha = 1; x.beginPath(); x.ellipse(px, base - hgt - s * 0.03, s * 0.012, s * 0.028, 0, 0, TAU); x.fill();
    }
  },
  cidade(x, s, r, c) {
    glow(x, c, s * 0.02, s * 0.008);
    let px = 0;
    x.globalAlpha = 0.7;
    while (px < s) {
      const w = s * (0.05 + r() * 0.08), hgt = s * (0.15 + r() * 0.4);
      x.strokeRect(px, s * 0.85 - hgt, w, hgt);
      for (let k = 0; k < 6; k++) if (r() > 0.5) { x.globalAlpha = 0.9; x.fillRect(px + w * 0.3, s * 0.85 - hgt + k * s * 0.05 + s * 0.02, w * 0.25, s * 0.02); x.globalAlpha = 0.7; }
      px += w + s * 0.01;
    }
  },
};

export const MOTIFS = Object.keys(M);

/** Paint up to four motifs into the 2x2 deep atlas. Returns which tiles were filled. */
export function paintDeep(canvas: HTMLCanvasElement, names: string[], colors: string[], seed: number) {
  const x = canvas.getContext("2d")!;
  const s = canvas.width / 2;
  x.clearRect(0, 0, canvas.width, canvas.height);
  const r = rng(seed);
  const filled: boolean[] = [];
  for (let k = 0; k < 4; k++) {
    const name = names[k];
    const p = name ? M[name] : undefined;
    filled.push(!!p);
    if (!p) continue;
    x.save();
    x.translate((k % 2) * s, Math.floor(k / 2) * s);
    x.beginPath(); x.rect(0, 0, s, s); x.clip();
    p(x, s, r, colors[k % colors.length]);
    x.restore();
    x.shadowBlur = 0; x.globalAlpha = 1;
  }
  return filled;
}

/** The sky the water reflects (equirect upper hemisphere: top = zenith, bottom = horizon). */
export function paintSky(canvas: HTMLCanvasElement, p: Palette, weather: Weather, seed: number) {
  const x = canvas.getContext("2d")!;
  const W = canvas.width, H = canvas.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, p.skyTop); g.addColorStop(1, p.skyHorizon);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(seed);
  const cloudy = weather === "chuva" || weather === "tempestade" || weather === "nevoa" || weather === "cinzas";
  if (!cloudy) {
    for (let i = 0; i < 420; i++) {
      const y = Math.pow(r(), 0.7) * H * 0.85, b = r();
      x.fillStyle = `rgba(255,${235 + b * 20 | 0},${200 + b * 55 | 0},${0.35 + b * 0.65})`;
      x.fillRect(r() * W, y, b > 0.92 ? 2 : 1, b > 0.92 ? 2 : 1);
    }
  }
  // cloud banks
  for (let i = 0; i < (cloudy ? 40 : 10); i++) {
    const cx = r() * W, cy = H * (0.45 + r() * 0.5), rw = W * (0.05 + r() * 0.12), rh = H * (0.04 + r() * 0.08);
    const cg = x.createRadialGradient(cx, cy, 0, cx, cy, rw);
    cg.addColorStop(0, cloudy ? "rgba(60,64,72,0.55)" : "rgba(120,100,90,0.18)"); cg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = cg; x.beginPath(); x.ellipse(cx, cy, rw, rh, 0, 0, TAU); x.fill();
  }
  // the glow of the horizon, toward the lamp
  const hg = x.createRadialGradient(W * 0.62, H, 0, W * 0.62, H, W * 0.35);
  hg.addColorStop(0, p.lamp + "88"); hg.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = hg; x.fillRect(0, 0, W, H);
}
