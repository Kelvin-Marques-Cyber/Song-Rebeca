/**
 * Synced lyrics: the current line lit (word by word when the timing has words), the lines before
 * and after faintly visible, smooth autoscroll, instrumental passages marked, click a line to
 * jump there. Scroll by hand to read ahead; it returns to the song after a few seconds.
 */
import type { LyricLine, TrackDetail } from "../data/types";
import { h } from "./dom";

const GAP = 7; // seconds without singing that count as an instrumental passage

export class LyricsView {
  readonly el: HTMLElement;
  private head: HTMLElement;
  private note: HTMLElement;
  private viewport: HTMLElement;
  private list: HTMLElement;
  private gapEl: HTMLElement;
  private lines: LyricLine[] = [];
  private nodes: HTMLElement[] = [];
  private words: HTMLElement[][] = [];
  private cur = -2;
  private manualOffset = 0;
  private manualUntil = 0;
  private lastY = 0;
  onSeek: (t: number) => void = () => {};

  constructor(parent: HTMLElement) {
    this.head = h("p", { class: "lyr-head" });
    this.note = h("p", { class: "lyr-note" });
    this.list = h("div", { class: "lyr-list", role: "list" });
    this.gapEl = h("div", { class: "lyr-gap", "aria-hidden": "true" }, h("span", {}, "♪"), h("i", {}), h("i", {}), h("i", {}));
    this.viewport = h("div", { class: "lyr-view" }, this.list, this.gapEl);
    this.el = h("section", { class: "lyrics", "aria-label": "Letra" }, this.head, this.viewport, this.note);
    parent.append(this.el);
    this.viewport.addEventListener("wheel", (e) => { this.nudge(e.deltaY); e.preventDefault(); }, { passive: false });
    let ty = 0;
    this.viewport.addEventListener("touchstart", (e) => { ty = e.touches[0].clientY; }, { passive: true });
    this.viewport.addEventListener("touchmove", (e) => { const y = e.touches[0].clientY; this.nudge(ty - y); ty = y; }, { passive: true });
  }

  private nudge(dy: number) {
    this.manualOffset -= dy;
    this.manualUntil = performance.now() + 4000;
    this.place(false);
  }

  set(title: string, d: TrackDetail | null) {
    this.head.textContent = title;
    this.lines = d?.lines ?? [];
    this.note.textContent = d ? d.lyricsNote : "";
    this.list.replaceChildren();
    this.nodes = []; this.words = [];
    this.cur = -2; this.manualOffset = 0;
    this.el.classList.toggle("is-empty", this.lines.length === 0);
    if (!this.lines.length) {
      this.note.textContent = "";                 // the honest note is the message itself
      this.list.append(h("p", { class: "lyr-none" }, d ? d.lyricsNote : "Carregando a letra…"));
      return;
    }
    let stanza = this.lines[0].stanza;
    this.lines.forEach((ln, i) => {
      const p = h("p", { class: "ln", role: "listitem", tabindex: "-1", "data-i": i });
      if (ln.stanza !== stanza) { p.classList.add("new-stanza"); stanza = ln.stanza; }
      const ws: HTMLElement[] = [];
      if (ln.w && ln.w.length) {
        ln.w.forEach((w, k) => { const s = h("span", { class: "wd" }, w[0]); ws.push(s); p.append(s); if (k < ln.w!.length - 1) p.append(" "); });
      } else p.textContent = ln.text;
      if (ln.approx) p.classList.add("approx");
      p.addEventListener("click", () => this.onSeek(Math.max(0, ln.s - 0.15)));
      this.list.append(p);
      this.nodes.push(p); this.words.push(ws);
    });
  }

  /** Index of the line being sung at time t, or -1 before the first line. */
  private find(t: number) {
    const L = this.lines;
    let lo = 0, hi = L.length - 1, ans = -1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (L[m].s <= t + 0.08) { ans = m; lo = m + 1; } else hi = m - 1; }
    return ans;
  }

  update(t: number) {
    if (!this.lines.length) { this.gapEl.classList.remove("is-on"); return; }
    const i = this.find(t);
    const L = this.lines;
    // instrumental: before the first line, or a long silence after a line ended
    const inGap = i < 0 ? L[0].s - t > 3 : t > L[i].e + 1.2 && (i + 1 >= L.length ? t - L[i].e > 2 : L[i + 1].s - L[i].e > GAP && L[i + 1].s - t > 2.2);
    this.gapEl.classList.toggle("is-on", inGap);
    this.el.classList.toggle("in-gap", inGap);
    if (i !== this.cur) {
      if (this.cur >= 0 && this.nodes[this.cur]) this.nodes[this.cur].classList.remove("is-on");
      this.nodes.forEach((n, k) => n.classList.toggle("is-past", k < i));
      if (i >= 0) this.nodes[i].classList.add("is-on");
      this.cur = i;
      this.place(true);
    }
    // word by word
    if (i >= 0) {
      const ws = this.words[i], w = L[i].w;
      if (w && ws.length) for (let k = 0; k < ws.length; k++) {
        const [, s, e] = w[k];
        const p = t <= s ? 0 : t >= e ? 1 : (t - s) / Math.max(0.05, e - s);
        ws[k].style.setProperty("--p", p.toFixed(3));
        ws[k].classList.toggle("is-sung", p >= 1);
      }
    }
    if (this.manualOffset !== 0 && performance.now() > this.manualUntil) { this.manualOffset = 0; this.place(true); }
  }

  /** Keep the current line at ~38% of the viewport height. */
  private place(animate: boolean) {
    const vh = this.viewport.clientHeight;
    const n = this.nodes[Math.max(0, this.cur)];
    const y = n ? n.offsetTop + n.offsetHeight / 2 : 0;
    const target = Math.round(vh * 0.38 - y + this.manualOffset);
    if (target === this.lastY) return;
    this.lastY = target;
    this.list.style.transition = animate ? "" : "none";
    this.list.style.transform = `translate3d(0, ${target}px, 0)`;
  }

  relayout() { this.lastY = NaN; this.place(false); }
}
