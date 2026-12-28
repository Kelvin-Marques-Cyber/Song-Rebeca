/**
 * When the television in the scene is too small to read (a tall phone, a small window), the verse
 * comes up on an enlarged pane of the same CRT glass, by the set, at a size a person can read.
 * The pane never sits on the lyrics or the controls: it is placed by the set, moved clear of them,
 * and hidden when there is no room (the set's own screen still shows the verse, and a tap on the set
 * opens it). Its × puts it away until the next passage.
 */
import type { Verse } from "../data/types";
import { h } from "./dom";
import { BIBLE_LABEL } from "./tvscreen";

/** Below this on-screen width (CSS px) the set's screen is too small for a verse. */
const READABLE_TV_W = 300;
/** The pane is not worth showing narrower than this. */
const MIN_W = 240;
const MAX_W = 460;
const GAP = 10;

type Rect = { x: number; y: number; w: number; h: number };
type Spot = { x: number; y: number; w: number };

export class TvGlass {
  readonly el: HTMLElement;
  private text: HTMLElement;
  private ref: HTMLElement;
  private shown: Verse | null = null;
  private closed: Verse | null = null;
  private inputs = "";
  private spotNow: Spot | null = null;
  onOpen: (v: Verse) => void = () => {};

  /**
   * @param tvRect  where the set's screen is on screen, this frame
   * @param avoid   the boxes the pane must stay off (lyrics, controls, strip), this frame
   * @param spare   what it should rather not cover either (the little sea), when there is room
   */
  constructor(parent: HTMLElement, private tvRect: () => Rect, private avoid: () => DOMRect[], private spare: () => DOMRect[] = () => []) {
    this.text = h("p", { class: "tg-text" });
    this.ref = h("p", { class: "tg-ref" });
    const close = h("button", { class: "tg-close", type: "button", "aria-label": "Fechar a passagem" }) as HTMLButtonElement;
    const body = h("div", { class: "tg-body", role: "button", tabindex: 0, "aria-label": "Ler a passagem" },
      this.text, this.ref, h("p", { class: "tg-lab" }, BIBLE_LABEL));
    this.el = h("aside", { class: "tv-glass", "aria-live": "polite" }, close, body);
    close.addEventListener("click", (e) => { e.stopPropagation(); this.closed = this.shown; this.place(); });
    body.addEventListener("click", () => { if (this.shown) this.onOpen(this.shown); });
    body.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && this.shown) { e.preventDefault(); this.onOpen(this.shown); }
    });
    parent.append(this.el);
  }

  /** The tv changed what it shows (a verse, or nothing). A new passage brings the pane back. */
  show(v: Verse | null) {
    if (v !== this.shown) this.closed = null;
    this.shown = v;
    if (v) { this.text.textContent = `“${v.text}”`; this.ref.textContent = v.ref; }
    this.place();
  }

  /** Re-anchor to the set (called every frame: the camera glides when the hud comes and goes). */
  place() {
    const r = this.tvRect();
    const want = !!this.shown && this.closed !== this.shown && r.w < READABLE_TV_W;
    if (!want) { this.el.classList.remove("is-on"); return; }
    const boxes = this.avoid().filter((b) => b.width > 0 && b.height > 0);
    const soft = this.spare().filter((b) => b.width > 0 && b.height > 0);
    // only work the layout out again when something it depends on moved
    const q = (n: number) => Math.round(n / 4);
    const key = [q(r.x), q(r.y), q(r.w), innerWidth, innerHeight, this.shown?.ref,
      ...[...boxes, ...soft].map((b) => `${q(b.left)},${q(b.top)},${q(b.right)},${q(b.bottom)}`)].join("|");
    if (key !== this.inputs) {
      this.inputs = key;
      this.spotNow = this.spot(r, [...boxes, ...soft]) ?? (soft.length ? this.spot(r, boxes) : null);
      if (this.spotNow) {
        const s = this.spotNow;
        Object.assign(this.el.style, { left: `${s.x}px`, top: `${s.y}px`, width: `${s.w}px` });
      }
    }
    this.el.classList.toggle("is-on", !!this.spotNow);
  }

  /** Where the pane fits: by the set, clear of everything it must not cover; null if nowhere. */
  private spot(tv: Rect, boxes: DOMRect[]): Spot | null {
    const vw = window.innerWidth, vh = window.innerHeight;
    const w0 = Math.min(MAX_W, vw - 24);
    const heightAt = (w: number) => { this.el.style.width = `${w}px`; return this.el.offsetHeight || 140; };
    const cx = tv.x + tv.w / 2;
    const clear = (x: number, y: number, w: number, hh: number) =>
      y >= 6 && y + hh <= vh - 6 && x >= 6 && x + w <= vw - 6 &&
      !boxes.some((b) => x < b.right + GAP && x + w > b.left - GAP && y < b.bottom + GAP && y + hh > b.top - GAP);
    // candidates, best first: on the set, then beside what is in the way, then above it; then narrower
    for (const w of [w0, Math.max(MIN_W, Math.round(w0 * 0.8)), MIN_W]) {
      if (w > vw - 24) continue;
      const hh = heightAt(w);
      const xs = [cx - w / 2, ...boxes.map((b) => b.right + GAP + 2), vw - 12 - w];
      const ys = [tv.y - 8, tv.y + tv.h + 8, ...boxes.map((b) => b.top - GAP - 2 - hh), 12];
      for (const y0 of ys) for (const x0 of xs) {
        const x = Math.round(Math.min(vw - 12 - w, Math.max(12, x0)));
        const y = Math.round(Math.max(10, y0));
        if (clear(x, y, w, hh)) return { x, y, w };
      }
    }
    return null;
  }
}
