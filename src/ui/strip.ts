/**
 * The album as a row of record sleeves along the bottom: cover, number, title, duration; the one
 * on the turntable is lifted, with a small needle mark. Songs without cover art get a sleeve
 * painted from their own palette.
 */
import type { Player } from "../audio/player";
import type { TrackInfo } from "../data/types";
import { fmtTime, h } from "./dom";

/** A painted sleeve: the song's sea seen from above, its number in the label. */
export function paintSleeve(t: TrackInfo, size = 160) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const x = c.getContext("2d")!;
  const [deep, shallow, accent] = t.colors;
  const g = x.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, "#15100c"); g.addColorStop(1, "#070605");
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  // the record
  const R = size * 0.42, cx = size / 2, cy = size / 2;
  const rg = x.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
  rg.addColorStop(0, shallow); rg.addColorStop(1, deep);
  x.fillStyle = rg; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fill();
  // waves as concentric grooves
  let seed = t.n * 9301 + 49297;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  x.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    const r = R * (0.36 + 0.62 * (i / 26));
    x.strokeStyle = `rgba(255,255,255,${0.03 + rnd() * 0.07})`;
    x.beginPath();
    for (let a = 0; a <= 64; a++) {
      const th = (a / 64) * Math.PI * 2;
      const rr = r + Math.sin(th * (3 + (i % 4)) + i) * size * 0.004;
      const px = cx + Math.cos(th) * rr, py = cy + Math.sin(th) * rr;
      if (a) x.lineTo(px, py); else x.moveTo(px, py);
    }
    x.stroke();
  }
  // lamp glint
  const gl = x.createRadialGradient(cx + R * 0.35, cy - R * 0.4, 0, cx + R * 0.35, cy - R * 0.4, R * 0.5);
  gl.addColorStop(0, "rgba(255,220,160,0.45)"); gl.addColorStop(1, "rgba(255,220,160,0)");
  x.fillStyle = gl; x.fillRect(0, 0, size, size);
  // label
  x.fillStyle = accent; x.beginPath(); x.arc(cx, cy, R * 0.3, 0, Math.PI * 2); x.fill();
  x.fillStyle = "rgba(20,14,8,0.85)";
  x.font = `600 ${Math.round(size * 0.13)}px "Cormorant Garamond", Georgia, serif`;
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText(String(t.n + 1).padStart(2, "0"), cx, cy + size * 0.005);
  return c.toDataURL("image/webp", 0.85);
}

export class Strip {
  readonly el: HTMLElement;
  private items: HTMLButtonElement[] = [];
  private current = -1;

  constructor(parent: HTMLElement, tracks: TrackInfo[], base: string, player: Player) {
    const list = h("ol", { class: "strip-list" });
    this.el = h("nav", { class: "strip", "aria-label": "Faixas do álbum" }, list);
    for (const t of tracks) {
      const img = h("img", { class: "sl-cover", alt: "", loading: "lazy", decoding: "async", width: 72, height: 72 }) as HTMLImageElement;
      img.src = t.cover ? base + t.cover : paintSleeve(t);
      const b = h("button", { class: "sl", type: "button", "aria-label": `${t.n + 1}. ${t.title}, ${fmtTime(t.duration)}` },
        h("span", { class: "sl-sleeve" }, img, h("span", { class: "sl-eq", "aria-hidden": "true" }, h("i"), h("i"), h("i"))),
        h("span", { class: "sl-n" }, String(t.n + 1).padStart(2, "0")),
        h("span", { class: "sl-title" }, t.title),
        h("span", { class: "sl-dur" }, fmtTime(t.duration))) as HTMLButtonElement;
      b.style.setProperty("--accent", t.accent);
      b.addEventListener("click", () => void player.load(t.n));
      list.append(h("li", {}, b));
      this.items.push(b);
    }
    parent.append(this.el);
    // a vertical wheel scrolls the row sideways
    this.el.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { this.el.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    player.addEventListener("track", (e) => this.mark((e as CustomEvent<number>).detail));
    player.addEventListener("play", () => this.el.classList.add("is-playing"));
    player.addEventListener("pause", () => this.el.classList.remove("is-playing"));
  }

  mark(i: number) {
    if (this.current >= 0) { this.items[this.current].classList.remove("is-current"); this.items[this.current].removeAttribute("aria-current"); }
    this.current = i;
    const b = this.items[i];
    if (!b) return;
    b.classList.add("is-current");
    b.setAttribute("aria-current", "true");
    const r = b.getBoundingClientRect(), s = this.el.getBoundingClientRect();
    if (r.left < s.left + 40 || r.right > s.right - 40) this.el.scrollTo({ left: b.offsetLeft - s.width / 2 + r.width / 2, behavior: "smooth" });
  }
}
