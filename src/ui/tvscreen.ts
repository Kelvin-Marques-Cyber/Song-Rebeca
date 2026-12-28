/**
 * What the television shows: a channel card when the song changes, then the passages chosen for
 * that song, each at its moment, with book, chapter and verse and the translation's name. The
 * picture is a canvas the CRT shader samples; a tap on the set opens the verse for reading.
 */
import * as THREE from "three";
import type { TrackInfo, Verse } from "../data/types";
import type { TV } from "../scene/tv";

export const BIBLE_LABEL = "Almeida 1911 · domínio público · ortografia atualizada";

export class TvScreen {
  readonly canvas = document.createElement("canvas");
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private verses: Verse[] = [];
  private track: TrackInfo | null = null;
  private shownVerse = -2;
  private cardUntil = 0;
  private dirty = true;
  private accent = "#c9a45a";
  private tv: TV | null = null;
  onVerse: (v: Verse | null) => void = () => {};

  constructor() {
    this.canvas.width = 640; this.canvas.height = 480;
    this.ctx = this.canvas.getContext("2d")!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.generateMipmaps = false;
    this.drawIdle();
  }

  attach(tv: TV) { this.tv = tv; }

  /** A new song: change channel, show its card, then wait for its first verse. */
  setTrack(t: TrackInfo, verses: Verse[], now: number) {
    this.track = t;
    this.verses = [...verses].sort((a, b) => a.at - b.at);
    this.accent = t.accent;
    this.shownVerse = -2;
    this.cardUntil = now + 4.5;
    this.tv?.channelChange(now, 0.7);
    this.drawCard();
  }

  /** The verse on screen at song time t (or null). */
  current(t: number): Verse | null {
    const i = this.indexAt(t);
    return i >= 0 ? this.verses[i] : null;
  }

  private indexAt(t: number) {
    let idx = -1;
    for (let i = 0; i < this.verses.length; i++) if (t >= this.verses[i].at) idx = i;
    if (idx >= 0) {
      const next = this.verses[idx + 1];
      const until = next ? next.at : this.verses[idx].at + 40;
      if (t > until - 0.2 || t > this.verses[idx].at + 40) idx = next && t >= next.at ? idx + 1 : -1;
    }
    return idx;
  }

  update(songT: number, now: number) {
    if (now < this.cardUntil) { if (this.dirty) { this.dirty = false; this.texture.needsUpdate = true; } return; }
    const i = this.indexAt(songT);
    if (i !== this.shownVerse) {
      const first = this.shownVerse === -2;
      this.shownVerse = i;
      if (!first || i >= 0) this.tv?.channelChange(now, i >= 0 ? 0.35 : 0.25);
      if (i >= 0) this.drawVerse(this.verses[i]); else this.drawIdle();
      this.onVerse(i >= 0 ? this.verses[i] : null);
    }
    if (this.dirty) { this.dirty = false; this.texture.needsUpdate = true; }
  }

  private bg() {
    const x = this.ctx;
    const g = x.createRadialGradient(320, 230, 30, 320, 240, 430);
    g.addColorStop(0, "#1a2526"); g.addColorStop(1, "#050809");
    x.fillStyle = g; x.fillRect(0, 0, 640, 480);
  }

  drawIdle() {
    const x = this.ctx;
    this.bg();
    // a quiet station ident: the sea line and the name of the album
    x.strokeStyle = "rgba(201,164,90,0.55)"; x.lineWidth = 2;
    x.beginPath();
    for (let i = 0; i <= 120; i++) { const px = 170 + i * 2.5, py = 250 + Math.sin(i * 0.22) * 8 * Math.sin(i * 0.05); if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.stroke();
    x.fillStyle = "rgba(233,220,184,0.8)"; x.textAlign = "center";
    x.font = "40px VT323, monospace";
    x.fillText("ENTRE  MARES", 320, 210);
    x.font = "24px VT323, monospace"; x.fillStyle = "rgba(233,220,184,0.45)";
    x.fillText(this.track ? `CANAL ${String(this.track.n + 1).padStart(2, "0")}` : "", 320, 300);
    this.dirty = true;
  }

  private drawCard() {
    const x = this.ctx, t = this.track!;
    this.bg();
    x.textAlign = "center";
    x.fillStyle = this.accent; x.font = "112px VT323, monospace";
    x.fillText(String(t.n + 1).padStart(2, "0"), 320, 220);
    x.fillStyle = "rgba(233,220,184,0.9)"; x.font = "34px VT323, monospace";
    this.wrap(t.title.toUpperCase(), 320, 290, 540, 38, 2);
    x.fillStyle = "rgba(233,220,184,0.4)"; x.font = "22px VT323, monospace";
    x.fillText("CANAL", 320, 110);
    this.dirty = true;
  }

  private drawVerse(v: Verse) {
    const x = this.ctx;
    this.bg();
    x.textAlign = "center";
    // fit the passage: shrink the type until it fits in the safe area of the curved glass
    let size = 34, lines: string[] = [];
    for (; size >= 20; size -= 2) {
      x.font = `${size}px VT323, monospace`;
      lines = this.layout(v.text, 520);
      if (lines.length * size * 1.18 <= 300) break;
    }
    const lh = size * 1.18;
    let y = 240 - ((lines.length - 1) * lh) / 2 - 18;
    x.fillStyle = "rgba(236,226,196,0.95)";
    for (const l of lines) { x.fillText(l, 320, y); y += lh; }
    x.fillStyle = this.accent; x.font = "30px VT323, monospace";
    x.fillText(v.ref, 320, y + 18);
    x.fillStyle = "rgba(233,220,184,0.38)"; x.font = "18px VT323, monospace";
    x.fillText(BIBLE_LABEL.toUpperCase(), 320, 446);
    this.dirty = true;
  }

  private layout(text: string, maxW: number) {
    const x = this.ctx, words = text.split(/\s+/), out: string[] = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (x.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test;
    }
    if (line) out.push(line);
    return out;
  }

  private wrap(text: string, cx: number, y: number, maxW: number, lh: number, max: number) {
    const lines = this.layout(text, maxW).slice(0, max);
    lines.forEach((l, i) => this.ctx.fillText(l, cx, y + i * lh));
  }
}
