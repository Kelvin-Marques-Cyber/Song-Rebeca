/**
 * Transport bar: previous / play / next, the needle-groove progress bar (drag, click, arrow keys),
 * times, shuffle, repeat, volume, lyrics toggle (small screens), fullscreen and settings.
 */
import type { Player } from "../audio/player";
import { fmtTime, h, icon } from "./dom";

function btn(cls: string, label: string, svg: string) {
  const b = h("button", { class: `cb ${cls}`, type: "button", "aria-label": label, title: label }) as HTMLButtonElement;
  b.innerHTML = svg;
  return b;
}

export class Controls {
  readonly el: HTMLElement;
  private playBtn: HTMLButtonElement;
  private shufBtn: HTMLButtonElement;
  private repBtn: HTMLButtonElement;
  private volBtn: HTMLButtonElement;
  private volRange: HTMLInputElement;
  private bar: HTMLElement;
  private fill: HTMLElement;
  private knob: HTMLElement;
  private cur: HTMLElement;
  private dur: HTMLElement;
  private titleEl: HTMLElement;
  private dragging = false;
  private lastVol = 0.85;
  onSettings: () => void = () => {};
  onLyrics: () => void = () => {};

  constructor(parent: HTMLElement, private player: Player) {
    const prev = btn("prev", "Faixa anterior", icon.prev);
    this.playBtn = btn("play", "Tocar", icon.play);
    const next = btn("next", "Próxima faixa", icon.next);
    this.shufBtn = btn("shuf", "Ordem aleatória", icon.shuffle);
    this.repBtn = btn("rep", "Repetir", icon.repeat);
    this.volBtn = btn("vol", "Silenciar", icon.vol);
    this.volRange = h("input", { class: "vol-range", type: "range", min: 0, max: 1, step: 0.01, "aria-label": "Volume" }) as HTMLInputElement;
    const lyr = btn("lyr", "Mostrar ou ocultar a letra", icon.lyrics);
    const full = btn("full", "Tela cheia", icon.full);
    const gear = btn("gear", "Ajustes", icon.gear);
    this.fill = h("div", { class: "pb-fill" });
    this.knob = h("div", { class: "pb-knob" });
    this.bar = h("div", { class: "pb", role: "slider", tabindex: "0", "aria-label": "Posição na música", "aria-valuemin": 0, "aria-valuemax": 0, "aria-valuenow": 0 },
      h("div", { class: "pb-groove" }), this.fill, this.knob);
    this.cur = h("span", { class: "t-cur" }, "0:00");
    this.dur = h("span", { class: "t-dur" }, "0:00");
    this.titleEl = h("p", { class: "now-title" });
    this.el = h("div", { class: "controls" },
      h("div", { class: "c-transport" }, prev, this.playBtn, next),
      h("div", { class: "c-progress" }, this.titleEl, h("div", { class: "pb-row" }, this.cur, this.bar, this.dur)),
      h("div", { class: "c-modes" }, this.shufBtn, this.repBtn, h("div", { class: "c-vol" }, this.volBtn, this.volRange), lyr, full, gear));
    parent.append(this.el);

    prev.addEventListener("click", () => void player.prev());
    next.addEventListener("click", () => void player.next());
    this.playBtn.addEventListener("click", () => void player.toggle());
    this.shufBtn.addEventListener("click", () => player.setShuffle(!player.shuffle));
    this.repBtn.addEventListener("click", () => player.cycleRepeat());
    this.volRange.value = String(player.volume);
    this.volRange.addEventListener("input", () => player.setVolume(Number(this.volRange.value)));
    this.volBtn.addEventListener("click", () => {
      if (player.volume > 0.001) { this.lastVol = player.volume; player.setVolume(0); } else player.setVolume(this.lastVol || 0.85);
    });
    lyr.addEventListener("click", () => this.onLyrics());
    gear.addEventListener("click", () => this.onSettings());
    full.addEventListener("click", () => {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void document.documentElement.requestFullscreen?.().catch(() => {});
    });
    if (!document.documentElement.requestFullscreen) full.hidden = true;

    // progress: pointer drag + keys
    const seekAt = (clientX: number) => {
      const r = this.bar.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      return k * player.duration;
    };
    this.bar.addEventListener("pointerdown", (e) => {
      this.dragging = true; this.bar.setPointerCapture(e.pointerId);
      this.show(seekAt(e.clientX));
    });
    this.bar.addEventListener("pointermove", (e) => { if (this.dragging) this.show(seekAt(e.clientX)); });
    const end = (e: PointerEvent) => { if (!this.dragging) return; this.dragging = false; player.seek(seekAt(e.clientX)); };
    this.bar.addEventListener("pointerup", end);
    this.bar.addEventListener("pointercancel", () => { this.dragging = false; });
    this.bar.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 30 : 5;
      if (e.key === "ArrowRight") { player.seek(player.time + step); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { player.seek(player.time - step); e.preventDefault(); }
      else if (e.key === "Home") { player.seek(0); e.preventDefault(); }
      else if (e.key === "End") { player.seek(player.duration - 1); e.preventDefault(); }
    });

    for (const ev of ["play", "pause", "mode", "volume", "track", "meta"]) player.addEventListener(ev, () => this.sync());
    this.sync();
  }

  private show(t: number) {
    const d = this.player.duration || 1;
    const k = Math.min(1, Math.max(0, t / d));
    this.fill.style.transform = `scaleX(${k})`;
    this.knob.style.left = `${k * 100}%`;
    this.cur.textContent = fmtTime(t);
  }

  sync() {
    const p = this.player;
    const playing = p.playing;
    this.playBtn.innerHTML = playing ? icon.pause : icon.play;
    this.playBtn.setAttribute("aria-label", playing ? "Pausar" : "Tocar");
    this.playBtn.title = playing ? "Pausar" : "Tocar";
    this.shufBtn.setAttribute("aria-pressed", String(p.shuffle));
    this.repBtn.setAttribute("aria-pressed", String(p.repeat !== "off"));
    this.repBtn.dataset.mode = p.repeat;
    this.repBtn.title = p.repeat === "one" ? "Repetindo esta faixa" : p.repeat === "all" ? "Repetindo o álbum" : "Sem repetição";
    this.repBtn.setAttribute("aria-label", this.repBtn.title);
    const v = p.volume;
    this.volBtn.innerHTML = v < 0.001 ? icon.mute : icon.vol;
    if (Number(this.volRange.value) !== v) this.volRange.value = String(v);
    this.volRange.style.setProperty("--v", String(v));
    const t = p.current;
    this.titleEl.textContent = t ? `${String(t.n + 1).padStart(2, "0")} · ${t.title}` : "";
    this.dur.textContent = fmtTime(p.duration);
    this.bar.setAttribute("aria-valuemax", String(Math.round(p.duration)));
  }

  update() {
    if (this.dragging) return;
    const p = this.player;
    this.show(p.time);
    this.bar.setAttribute("aria-valuenow", String(Math.round(p.time)));
    this.bar.setAttribute("aria-valuetext", `${fmtTime(p.time)} de ${fmtTime(p.duration)}`);
  }
}
