/**
 * Entre Mares — entry point. Boots the scene (WebGL2, or the canvas fallback), the record player,
 * the director, the intro and the interface, then runs one frame loop that pauses with the tab.
 */
import "./styles.css";
import { registerSW } from "virtual:pwa-register";
import { Player } from "./audio/player";
import { VinylNoise } from "./audio/vinyl";
import { Narrator } from "./audio/narrator";
import type { TrackDetail, TrackInfo } from "./data/types";
import { Director } from "./director";
import { detectTier, forDevice, FrameGovernor, TIERS, type Quality } from "./quality";
import { World } from "./scene/world";
import { Controls } from "./ui/controls";
import { h } from "./ui/dom";
import { Intro } from "./ui/intro";
import { LyricsView } from "./ui/lyrics";
import { Notice, Settings, StartScreen, VerseReader } from "./ui/panels";
import { Installer } from "./ui/install";
import { Strip } from "./ui/strip";
import { TvScreen } from "./ui/tvscreen";
import { TvGlass } from "./ui/tvglass";

const BASE = import.meta.env.BASE_URL;
const FIRST_TRACK = 9; // As Águas Iluminadas: the song the opening is played on
const params = new URLSearchParams(location.search);
const canvas = document.getElementById("stage") as HTMLCanvasElement;
const ui = document.getElementById("ui")!;

function pickQuality(): Quality {
  const forced = params.get("q") ?? localStorage.getItem("em.quality");
  if (forced && forced in TIERS) return forDevice(TIERS[forced as keyof typeof TIERS]);
  const probe = document.createElement("canvas").getContext("webgl2");
  return forDevice(TIERS[detectTier(probe)]);
}

async function getJSON<T>(path: string): Promise<T> {
  const r = await fetch(BASE + path);
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.json() as Promise<T>;
}

async function boot() {
  const webgl2 = !!document.createElement("canvas").getContext("webgl2");
  const tracks = await getJSON<TrackInfo[]>("data/tracks.json");
  if (!webgl2 || params.has("fallback")) {
    const { runFallback } = await import("./fallback");
    return runFallback(canvas, ui, tracks, BASE);
  }
  const q = pickQuality();
  const tvScreen = new TvScreen();
  const world = new World(canvas, q, tvScreen.texture);
  tvScreen.attach(world.tv);
  const director = new Director(world);
  const player = new Player(tracks, BASE);
  const narrator = new Narrator(player, BASE);
  Object.assign(window as object, { __em: world, __player: player, __director: director });

  // ---------------------------------------------------------------- interface
  const hud = h("div", { class: "hud is-hidden" });
  ui.append(hud);
  const lyrics = new LyricsView(hud);
  const controls = new Controls(hud, player);
  const strip = new Strip(hud, tracks, BASE, player);
  const notice = new Notice(ui);
  const reader = new VerseReader(ui);
  reader.onListen = (v) => void narrator.read(v);
  lyrics.onSeek = (t) => player.seek(t);
  controls.onLyrics = () => hud.classList.toggle("lyrics-off");

  /** The scene makes room for the controls and the album strip (and, on phones, part of the lyrics). */
  // on a wide screen the lyrics stand left of the record: never wider than the room the record leaves
  const tall = window.matchMedia("(orientation: portrait), (max-aspect-ratio: 1/1)");
  let lyrMax = -1;
  function fitLyrics() {
    let px = 460;
    if (!tall.matches) {
      const rec = world.recordScreen(window.innerWidth, window.innerHeight);
      px = Math.max(260, Math.min(460, Math.round(rec.x - rec.r * 1.04 - lyrics.el.offsetLeft - 18)));
    }
    if (Math.abs(px - lyrMax) < 4) return;
    lyrMax = px;
    hud.style.setProperty("--lyr-max", `${px}px`);
    lyrics.relayout();                       // lines may wrap differently at the new width
  }

  function frameForHud() {
    if (hud.classList.contains("is-hidden")) return;
    const top = controls.el.getBoundingClientRect().top;
    const portrait = window.innerHeight > window.innerWidth * 1.05;
    world.setInset((window.innerHeight - top) * (portrait ? 0.85 : 0.55));
  }

  const details = new Map<number, TrackDetail>();
  async function detail(n: number) {
    let d = details.get(n);
    if (!d) { d = await getJSON<TrackDetail>(`data/tracks/${String(n).padStart(2, "0")}.json`); details.set(n, d); }
    return d;
  }
  let shownTrack = -1;
  async function showTrack(n: number, snap = false) {
    shownTrack = n;
    const t = tracks[n];
    document.title = `${t.title} · Entre Mares`;
    document.documentElement.style.setProperty("--accent", t.accent);
    lyrics.set(t.title, null);
    try {
      const d = await detail(n);
      if (shownTrack !== n) return;
      director.setTrack(t, d, snap);
      lyrics.set(t.title, d);
      tvScreen.setTrack(t, d.verses, world.t);
      void detail((n + 1) % tracks.length).catch(() => {});   // warm the next song's data
    } catch {
      notice.show("Não consegui abrir os dados desta faixa. Verifique a conexão.");
    }
  }
  player.addEventListener("track", (e) => void showTrack((e as CustomEvent<number>).detail));
  player.addEventListener("error", (e) => {
    const d = (e as CustomEvent<{ offline: boolean }>).detail;
    notice.show(d.offline ? "Sem internet: esta faixa ainda não foi guardada no aparelho." : "Esta faixa não carregou; seguindo para a próxima.");
  });
  player.addEventListener("blocked", () => notice.show("Toque em ▶ para continuar."));
  player.addEventListener("album-end", () => notice.show("Fim do álbum."));

  // ---------------------------------------------------------------- intro
  let vinyl: VinylNoise | null = null;
  // the dedication always opens on As Águas Iluminadas, whatever was playing last time
  const first = FIRST_TRACK;
  const intro = new Intro(world, ui, {
    maxMotes: q.name === "alta" ? 2600 : q.name === "media" ? 1700 : 900,
    needle: () => { vinyl?.drop(); void player.load(first, true, 0); },
    done: () => { hud.classList.remove("is-hidden"); vinyl?.level(0.1, 3); lyrics.relayout(); frameForHud(); },
  });
  // the enlarged verse pane keeps off the lyrics (while they are shown), the controls and the sleeves
  const glass = new TvGlass(hud, () => world.tvRect(window.innerWidth, window.innerHeight), () => {
    const keep = [controls.el.getBoundingClientRect(), strip.el.getBoundingClientRect()];
    if (!hud.classList.contains("lyrics-off")) keep.push(lyrics.el.getBoundingClientRect());
    return keep;
  }, () => {
    const r = world.recordScreen(window.innerWidth, window.innerHeight);
    return [new DOMRect(r.x - r.r, r.y - r.r * 1.1, r.r * 2, r.r * 1.9)];   // the column of water, standing up
  });
  glass.onOpen = (v) => reader.open(v);
  tvScreen.onVerse = (v) => { glass.show(intro.active ? null : v); if (v && narrator.enabled && !intro.active) void narrator.read(v); };

  const installer = new Installer(ui);
  const settings = new Settings(ui, {
    install: installer.button("set-btn"),
    narration: narrator.enabled,
    quality: localStorage.getItem("em.quality") ?? "auto",
    total: tracks.length,
    onNarration: (on) => narrator.setEnabled(on),
    onQuality: (v) => {
      if (v === "auto") localStorage.removeItem("em.quality"); else localStorage.setItem("em.quality", v);
      world.setQuality(forDevice(v === "auto" ? TIERS[detectTier(document.createElement("canvas").getContext("webgl2"))] : TIERS[v as keyof typeof TIERS]));
      needResize = true;
    },
    onIntro: () => { narrator.stop(); hud.classList.add("is-hidden"); world.setInset(0); intro.start(); player.pause(); },
    onDownload: (p) => player.cacheAll(p),
    cached: () => Player.cachedCount(tracks, BASE),
  });
  controls.onSettings = () => void settings.open();

  // the tv: tap to read the verse on screen
  canvas.addEventListener("click", (e) => {
    const r = world.tvRect(window.innerWidth, window.innerHeight);
    if (e.clientX < r.x || e.clientX > r.x + r.w || e.clientY < r.y || e.clientY > r.y + r.h) return;
    const v = tvScreen.current(player.time);
    if (v) reader.open(v);
    else notice.show("A televisão mostra as passagens bíblicas ao longo da música.");
  });

  // behind the start screen: the study in the dark, lit by the amp
  Object.assign(world.state, { lamp: 0.06, fade: 0.55, motor: false, arm: 0 });
  await showTrack(first, true);

  new StartScreen(ui, null, () => {
    player.unlock();
    if (player.ctx) { vinyl = new VinylNoise(player.ctx); vinyl.level(1, 0.5); }
    intro.start();
    if (params.has("skip")) intro.skip();
  }, installer.button("start-install"));

  // ---------------------------------------------------------------- keys
  window.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.querySelector("dialog[open]")) return;
    const k = e.key.toLowerCase();
    const onBar = !!(e.target as HTMLElement).closest?.(".pb");
    if (k === " ") { if (!(e.target instanceof HTMLButtonElement)) { void player.toggle(); e.preventDefault(); } }
    else if (k === "arrowright" && !onBar) player.seek(player.time + 5);
    else if (k === "arrowleft" && !onBar) player.seek(player.time - 5);
    else if (k === "n") void player.next();
    else if (k === "p") void player.prev();
    else if (k === "l") hud.classList.toggle("lyrics-off");
    else if (k === "v") { const v = tvScreen.current(player.time); if (v) reader.open(v); }
    else if (k === "f") { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); }
  });

  // ---------------------------------------------------------------- loop
  const gov = new FrameGovernor();
  let needResize = true;
  const resize = () => { needResize = false; world.resize(window.innerWidth, window.innerHeight, gov.scale); lyrics.relayout(); frameForHud(); glass.place(); fitLyrics(); };
  window.addEventListener("resize", () => { needResize = true; });
  let lastNow = performance.now(), t = 0, running = !document.hidden;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    lastNow = performance.now();
    if (running) requestAnimationFrame(frame);
  });
  function frame(now: number) {
    if (!running) return;
    if (needResize) resize();                 // before drawing, never between draw and present
    const dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    t += dt;
    intro.update(dt);
    const bands = player.sample(dt);
    const songT = player.time;
    world.introHold = intro.active;
    director.update(t, dt, songT, bands, intro.active);
    const d = player.duration;
    if (d > 0 && player.index >= 0) world.state.grooveR = 0.146 - 0.082 * Math.min(1, songT / d);
    world.update(t, dt, bands);
    world.render(t);
    lyrics.update(songT);
    controls.update();
    tvScreen.update(songT, t);
    glass.place(); fitLyrics();
    if (gov.sample(dt)) needResize = true;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  if ("serviceWorker" in navigator && import.meta.env.PROD) registerSW({ immediate: true, onOfflineReady: () => notice.show("Pronto para abrir sem internet.") });
}

boot().catch((err) => {
  console.error(err);
  ui.append(h("p", { class: "fatal" }, "Não foi possível abrir Entre Mares neste navegador. Tente recarregar a página."));
});
