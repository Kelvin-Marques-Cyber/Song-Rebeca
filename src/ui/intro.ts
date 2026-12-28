/**
 * The opening (≈33 s). The study wakes up, the needle drops, and while five sentences appear
 * one by one the record turns to water, the deep opens, the ocean rises and the swimmer comes up
 * from below. Then her name is written in light that rises out of the water, and falls back into
 * it as a rain of glyphs. Skippable; replayable from the settings.
 */
import type { World } from "../scene/world";
import { h } from "./dom";

export const PHRASES = [
  "Entre a imensidão dos mares, Deus alcançou uma donzela cujo espírito Ele mesmo se encarregou de moldar.",
  "Em seu coração, fez habitar o prazer de entoar louvores Àquele que dá voz aos oceanos.",
  "Há nela uma beleza que nasceu onde os olhos humanos jamais poderiam contemplar.",
  "E aquilo que a graça cultivou em seu interior transbordou para além de sua própria aparência.",
  "Essa donzela, tão singular entre as obras da providência, tem nome.",
];
export const NAME = "Rebeca Teles";

// [start, end] of each sentence on the intro clock (s)
const SLOTS: [number, number][] = [[4.2, 9.8], [10.2, 15.0], [15.4, 19.8], [20.2, 25.0], [25.4, 28.6]];
const NAME_AT = 29.0, NAME_HOLD = 32.6, NAME_FALL = 34.2, DONE_AT = 35.4;
export const NEEDLE_AT = 3.6;

/** A soft warm point of light, drawn once and stamped for every mote. */
const GLOW = (() => {
  const c = document.createElement("canvas"); c.width = c.height = 32;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "rgba(255,246,222,1)"); g.addColorStop(0.25, "rgba(255,214,150,0.75)"); g.addColorStop(1, "rgba(255,170,80,0)");
  x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  return c;
})();

const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

interface Mote { sx: number; sy: number; tx: number; ty: number; delay: number; x: number; y: number; vx: number; vy: number; size: number; hue: number; glyph: string; phase: number; landed: boolean }

export class Intro {
  readonly el: HTMLElement;
  private phraseEl: HTMLElement;
  private nameEl: HTMLElement;
  private skipBtn: HTMLButtonElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private t = 0;
  private shown = -1;
  private motes: Mote[] = [];
  private needleDone = false;
  private nameBuilt = false;
  active = false;
  private w = 1; private h = 1; private dpr = 1;

  constructor(private world: World, parent: HTMLElement, private hooks: { needle(): void; done(skipped: boolean): void; maxMotes: number }) {
    this.canvas = h("canvas", { class: "intro-motes", "aria-hidden": "true" });
    this.ctx = this.canvas.getContext("2d")!;
    this.phraseEl = h("p", { class: "intro-phrase", "aria-live": "polite" });
    this.nameEl = h("h1", { class: "intro-name", "aria-live": "polite" });
    this.skipBtn = h("button", { class: "intro-skip", type: "button" }, "Pular abertura") as HTMLButtonElement;
    this.skipBtn.addEventListener("click", () => this.skip());
    this.el = h("div", { class: "intro", hidden: true }, this.canvas, this.phraseEl, this.nameEl, this.skipBtn);
    parent.append(this.el);
    window.addEventListener("resize", () => this.resize());
  }

  private resize() {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * this.dpr); this.canvas.height = Math.round(this.h * this.dpr);
    if (this.nameBuilt && this.t < NAME_HOLD) this.buildName(true);
  }

  start() {
    this.t = 0; this.shown = -1; this.needleDone = false; this.nameBuilt = false; this.motes = [];
    this.active = true;
    this.el.hidden = false;
    this.el.classList.remove("is-out");
    this.phraseEl.textContent = ""; this.nameEl.textContent = ""; this.nameEl.classList.remove("is-lit", "is-fall");
    this.resize();
    const st = this.world.state;
    Object.assign(st, { lamp: 0.04, motor: false, arm: 0, glint: 0, liquid: 0, portal: 0, rise: 0, swimmer: 0, ascii: 0, fade: 0, tv: 0 });
    this.world.emergence = 0;
    this.skipBtn.focus({ preventScroll: true });
  }

  skip() {
    if (!this.active) return;
    if (!this.needleDone) { this.needleDone = true; this.hooks.needle(); }
    this.finish(true);
  }

  private finish(skipped: boolean) {
    this.active = false;
    const st = this.world.state;
    Object.assign(st, { lamp: 1, motor: true, arm: 1, glint: 0.25, liquid: 1, portal: 1, rise: 1, swimmer: 1, fade: 1, tv: 1, ascii: 0 });
    this.el.classList.add("is-out");
    window.setTimeout(() => { if (!this.active) this.el.hidden = true; }, 1200);
    this.hooks.done(skipped);
  }

  /** Advance the intro clock; drives the scene state while active. */
  update(dt: number) {
    if (!this.active) return;
    this.t += dt;
    const t = this.t, st = this.world.state;
    st.fade = ramp(t, 0.2, 2.6);
    st.lamp = 0.04 + 0.96 * (ramp(t, 0.6, 3.0) ** 1.6) * (t < 3.0 ? 0.85 + 0.15 * Math.sin(t * 31) * Math.sin(t * 13) : 1);
    st.tv = t > 2.4 ? 1 : 0;
    st.arm = ramp(t, 1.4, NEEDLE_AT);
    st.motor = t > 1.2;
    if (!this.needleDone && t >= NEEDLE_AT) { this.needleDone = true; this.hooks.needle(); }
    st.glint = ramp(t, 4.6, 8.5) * (1 - 0.75 * ramp(t, 13, 17));
    st.liquid = ramp(t, 9.5, 14.5);
    st.portal = ramp(t, 12.5, 17.5);
    st.rise = ramp(t, 17.0, 24.5);
    st.swimmer = ramp(t, 22.5, 27.5);
    st.ascii = 0.18 * Math.max(0, 1 - Math.abs(t - (NAME_FALL + 0.6)) / 1.2);
    // sentences
    let idx = -1;
    for (let i = 0; i < SLOTS.length; i++) if (t >= SLOTS[i][0] && t < SLOTS[i][1]) idx = i;
    if (idx !== this.shown) {
      this.shown = idx;
      if (idx >= 0) this.showPhrase(PHRASES[idx]);
      else this.phraseEl.classList.add("is-out");
    }
    // her name
    if (!this.nameBuilt && t >= NAME_AT) this.buildName(false);
    if (t >= NAME_HOLD - 1.6) this.nameEl.classList.add("is-lit");
    if (t >= NAME_FALL && !this.nameEl.classList.contains("is-fall")) { this.nameEl.classList.add("is-fall"); this.release(); }
    this.drawMotes(dt);
    if (t >= DONE_AT) this.finish(false);
  }

  private showPhrase(text: string) {
    const el = this.phraseEl;
    el.classList.remove("is-out");
    el.replaceChildren();
    const words = text.split(" ");
    words.forEach((w, i) => {
      const s = h("span", { class: "w" }, w);
      s.style.setProperty("--d", `${(i * 0.075).toFixed(3)}s`);
      el.append(s, " ");
    });
    void el.offsetWidth;
    el.classList.add("is-in");
  }

  /** Sample the name's letterforms and launch the motes from the water. */
  private buildName(reflow: boolean) {
    this.nameBuilt = true;
    this.nameEl.textContent = NAME;
    const rect = this.nameEl.getBoundingClientRect();
    const fontSize = parseFloat(getComputedStyle(this.nameEl).fontSize);
    const off = document.createElement("canvas");
    const W = Math.ceil(rect.width), H = Math.ceil(rect.height);
    if (W < 4 || H < 4) return;
    off.width = W; off.height = H;
    const o = off.getContext("2d")!;
    o.fillStyle = "#fff"; o.textAlign = "center"; o.textBaseline = "middle";
    o.font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    o.fillText(NAME, W / 2, H / 2 + fontSize * 0.04);
    const data = o.getImageData(0, 0, W, H).data;
    const pts: [number, number][] = [];
    const step = Math.max(2, Math.round(Math.sqrt((W * H * 0.22) / this.hooks.maxMotes)));
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 140) pts.push([rect.left + x, rect.top + y]);
    const rec = this.world.recordScreen(this.w, this.h);
    if (reflow && this.motes.length === pts.length) { pts.forEach((p, i) => { this.motes[i].tx = p[0]; this.motes[i].ty = p[1]; }); return; }
    const glyphs = ".·:;+*≈~";
    this.motes = pts.map(([tx, ty]) => {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * rec.r * 0.9;
      const sx = rec.x + Math.cos(a) * r, sy = rec.y + Math.sin(a) * r * 0.35;
      return { sx, sy, tx, ty, delay: ((tx - rect.left) / Math.max(1, rect.width)) * 0.9 + Math.random() * 0.5, x: sx, y: sy, vx: 0, vy: 0,
        size: 0.8 + Math.random() * 1.3, hue: Math.random(), glyph: glyphs[Math.floor(Math.random() * glyphs.length)], phase: Math.random() * 6.28, landed: false };
    });
  }

  /** The name lets go: each mote falls back into the sea. */
  private release() {
    const rec = this.world.recordScreen(this.w, this.h);
    for (const m of this.motes) {
      m.vx = (rec.x - m.x) * (0.6 + Math.random() * 0.5) + (Math.random() - 0.5) * 40;
      m.vy = -40 - Math.random() * 80;
      m.sx = rec.x + (Math.random() - 0.5) * rec.r * 1.4; m.sy = rec.y + (Math.random() - 0.5) * rec.r * 0.4; // where it lands
    }
  }

  private drawMotes(dt: number) {
    const c = this.ctx, d = this.dpr;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!this.motes.length) return;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.globalCompositeOperation = "lighter";
    const t = this.t;
    const falling = t >= NAME_FALL;
    c.font = "10px VT323, monospace"; c.textAlign = "center"; c.textBaseline = "middle";
    for (const m of this.motes) {
      if (m.landed) continue;
      let alpha: number, x: number, y: number, size = m.size;
      if (!falling) {
        const k = Math.min(1, Math.max(0, (t - NAME_AT - m.delay) / 1.9));
        if (k <= 0) continue;
        const e = 1 - Math.pow(1 - k, 3);
        // rise from the water on an arc, then settle into the letter
        const cx = (m.sx + m.tx) / 2 + Math.sin(m.phase) * 40, cy = Math.min(m.sy, m.ty) - 60 - 40 * Math.cos(m.phase);
        x = (1 - e) * (1 - e) * m.sx + 2 * (1 - e) * e * cx + e * e * m.tx;
        y = (1 - e) * (1 - e) * m.sy + 2 * (1 - e) * e * cy + e * e * m.ty;
        x += Math.sin(t * 2 + m.phase) * 0.6 * e; y += Math.cos(t * 1.7 + m.phase) * 0.6 * e;
        alpha = Math.min(1, k * 3) * (0.55 + 0.45 * Math.sin(t * 4 + m.phase * 3));
        m.x = x; m.y = y;
      } else {
        m.vy += 520 * dt;
        m.vx *= Math.exp(-dt * 0.8);
        m.x += m.vx * dt * 0.6 + (m.sx - m.x) * dt * 1.2; m.y += m.vy * dt;
        x = m.x; y = m.y; alpha = 0.85; size *= 0.9;
        if (m.y >= m.sy && m.vy > 0) {
          m.landed = true;
          this.world.splashAtScreen(m.x, m.sy, this.w, this.h, 0.00025);
          continue;
        }
      }
      c.globalAlpha = Math.max(0, Math.min(1, alpha));
      if (falling) {
        c.fillStyle = m.hue > 0.5 ? "#dfe9ff" : "#ffe8c4";
        c.fillText(m.glyph, x, y);
      } else {
        const r = size * 3.2;
        c.drawImage(GLOW, x - r, y - r, r * 2, r * 2);
      }
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
  }

  get clock() { return this.t; }
}
