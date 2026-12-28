/**
 * Without WebGL2: the same album, player, lyrics and verses over a hand-drawn Canvas 2D picture
 * (the record seen from above, water rising in it, and the swimmer going round).
 */
import { Player } from "./audio/player";
import type { TrackDetail, TrackInfo, Verse } from "./data/types";
import { Controls } from "./ui/controls";
import { h } from "./ui/dom";
import { PHRASES, NAME } from "./ui/intro";
import { LyricsView } from "./ui/lyrics";
import { Notice, StartScreen } from "./ui/panels";
import { Strip } from "./ui/strip";
import { BIBLE_LABEL } from "./ui/tvscreen";

export async function runFallback(canvas: HTMLCanvasElement, ui: HTMLElement, tracks: TrackInfo[], base: string) {
  document.documentElement.classList.add("no-webgl");
  const ctx = canvas.getContext("2d")!;
  const player = new Player(tracks, base);
  const hud = h("div", { class: "hud is-hidden" });
  ui.append(hud);
  const lyrics = new LyricsView(hud);
  const controls = new Controls(hud, player);
  new Strip(hud, tracks, base, player);
  const notice = new Notice(ui);
  const tv = h("aside", { class: "fb-tv", "aria-live": "polite" });
  hud.append(tv);
  const phrase = h("p", { class: "intro-phrase" });
  ui.append(phrase);
  lyrics.onSeek = (t) => player.seek(t);
  controls.onLyrics = () => hud.classList.toggle("lyrics-off");
  let detail: TrackDetail | null = null;
  let accent = "#c9a45a", deep = "#05303a", shallow = "#1b6a70";
  player.addEventListener("track", async (e) => {
    const n = (e as CustomEvent<number>).detail;
    try {
      detail = await fetch(`${base}data/tracks/${String(n).padStart(2, "0")}.json`).then((r) => r.json());
      lyrics.set(tracks[n].title, detail);
      accent = detail!.comp.palette.accent; deep = detail!.comp.palette.deep; shallow = detail!.comp.palette.shallow;
    } catch { notice.show("Não consegui abrir os dados desta faixa."); }
  });
  notice.show("Este navegador não tem WebGL 2: mostrando a versão desenhada.", 6000);

  let introT = -1;
  new StartScreen(ui, null, () => { player.unlock(); introT = 0; void player.load(9, true); });

  let W = 1, H = 1, dpr = 1;
  const resize = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; };
  addEventListener("resize", resize); resize();
  let last = performance.now(), ang = 0, shown = -1, verseShown: Verse | null = null;
  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (introT >= 0 && introT < 34) {
      introT += dt;
      const i = Math.min(5, Math.floor((introT - 2) / 5.4));
      if (i !== shown && introT > 2) { shown = i; phrase.textContent = i < 5 ? PHRASES[i] : NAME; phrase.className = `intro-phrase is-in${i === 5 ? " is-name" : ""}`; }
      if (introT >= 34) { phrase.remove(); hud.classList.remove("is-hidden"); }
    }
    const b = player.sample(dt);
    const rise = introT < 0 ? 0 : Math.min(1, introT / 22);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createRadialGradient(W * 0.55, H * 0.4, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    g.addColorStop(0, "#2a1a10"); g.addColorStop(1, "#050302");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const cx = W * (W > H ? 0.58 : 0.5), cy = H * (W > H ? 0.42 : 0.33), R = Math.min(W, H) * 0.27;
    // plinth and record
    ctx.fillStyle = "#3a2112"; ctx.fillRect(cx - R * 1.35, cy - R * 0.85, R * 2.7, R * 1.75);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.55);
    ctx.fillStyle = "#b8893d"; ctx.beginPath(); ctx.arc(0, 0, R * 1.04, 0, 7); ctx.fill();
    const wg = ctx.createRadialGradient(-R * 0.3, -R * 0.3, 5, 0, 0, R);
    wg.addColorStop(0, rise > 0.2 ? shallow : "#222"); wg.addColorStop(1, rise > 0.2 ? deep : "#0a0a0a");
    ctx.fillStyle = wg; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(0, 0, R * (0.38 + k * 0.045) + Math.sin(now / 500 + k) * R * 0.006 * rise, 0, 7); ctx.stroke(); }
    ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(0, 0, R * 0.32, 0, 7); ctx.fill();
    // the swimmer going round
    if (rise > 0.8) {
      ang -= dt * 0.5 * (1 + b.level * 0.2);
      const sx = Math.cos(ang) * R * 0.66, sy = Math.sin(ang) * R * 0.66, dir = ang - Math.PI / 2;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(dir);
      const L = R * 0.2, stroke = Math.sin(now / 230);
      ctx.fillStyle = "#a36d49";
      ctx.fillRect(-L * 0.06, -L * 0.75 - stroke * L * 0.2, L * 0.06, L * 0.4); ctx.fillRect(0, -L * 0.75 + stroke * L * 0.2, L * 0.06, L * 0.4);
      ctx.fillStyle = "#e0101c"; ctx.fillRect(-L * 0.12, -L * 0.35, L * 0.24, L * 0.45);
      ctx.fillStyle = "#18233f"; ctx.beginPath(); ctx.arc(0, -L * 0.45, L * 0.1, 0, 7); ctx.fill();
      ctx.fillStyle = "#a36d49"; ctx.fillRect(-L * 0.09, L * 0.1, L * 0.07, L * 0.5 + stroke * L * 0.05); ctx.fillRect(L * 0.02, L * 0.1, L * 0.07, L * 0.5 - stroke * L * 0.05);
      ctx.restore();
    }
    ctx.restore();
    const t = player.time;
    lyrics.update(t); controls.update();
    const v = detail?.verses.filter((x) => x.at <= t).pop() ?? null;
    if (v !== verseShown) { verseShown = v; tv.replaceChildren(...(v ? [h("p", {}, v.text), h("p", { class: "fb-ref" }, v.ref), h("p", { class: "fb-lab" }, BIBLE_LABEL)] : [])); }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
