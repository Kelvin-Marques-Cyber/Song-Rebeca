/**
 * The record player behind the scene: one <audio> element routed through Web Audio
 * (music gain for narration ducking → analyser → speakers). Playlist with shuffle and
 * repeat, persistence in localStorage, Media Session controls, and background caching of
 * each song once it plays so the album keeps working offline.
 */
import type { TrackInfo } from "../data/types";

export type Repeat = "off" | "all" | "one";

export interface Bands { level: number; bass: number; mid: number; high: number; beat: number }

const LS = { volume: "em.volume", last: "em.last", shuffle: "em.shuffle", repeat: "em.repeat" };
const AUDIO_CACHE = "em-audio";

export class Player extends EventTarget {
  readonly audio = new Audio();
  ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private musicGain: GainNode | null = null;
  private freq = new Uint8Array(1024);
  private wave = new Uint8Array(2048);
  readonly bands: Bands = { level: 0, bass: 0, mid: 0, high: 0, beat: 0 };
  private bassAvg = 0;
  private lastBeat = 0;
  index = -1;
  shuffle = false;
  repeat: Repeat = "all";
  private order: number[] = [];
  private errors = 0;
  private duckTarget = 1;

  constructor(readonly tracks: TrackInfo[], private base: string) {
    super();
    this.audio.preload = "metadata";
    this.audio.crossOrigin = "anonymous";
    const vol = Number(localStorage.getItem(LS.volume));
    this.audio.volume = Number.isFinite(vol) && localStorage.getItem(LS.volume) !== null ? Math.min(1, Math.max(0, vol)) : 0.85;
    this.shuffle = localStorage.getItem(LS.shuffle) === "1";
    const rep = localStorage.getItem(LS.repeat) as Repeat | null;
    if (rep === "off" || rep === "all" || rep === "one") this.repeat = rep;
    this.rebuildOrder();
    const a = this.audio;
    a.addEventListener("ended", () => this.onEnded());
    a.addEventListener("play", () => this.emit("play"));
    a.addEventListener("pause", () => this.emit("pause"));
    a.addEventListener("playing", () => { this.errors = 0; this.cacheCurrent(); });
    a.addEventListener("timeupdate", () => this.saveLast());
    a.addEventListener("loadedmetadata", () => this.emit("meta"));
    a.addEventListener("error", () => this.onError());
    this.setupMediaSession();
  }

  private emit(type: string, detail?: unknown) { this.dispatchEvent(new CustomEvent(type, { detail })); }

  /** Must run inside a user gesture (browsers keep audio locked until then). */
  unlock() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const src = ctx.createMediaElementSource(this.audio);
    const gain = ctx.createGain();
    const an = ctx.createAnalyser();
    an.fftSize = 2048; an.smoothingTimeConstant = 0.72;
    src.connect(gain); gain.connect(an); an.connect(ctx.destination);
    this.ctx = ctx; this.analyser = an; this.musicGain = gain;
    this.freq = new Uint8Array(an.frequencyBinCount);
    this.wave = new Uint8Array(an.fftSize);
  }

  get current(): TrackInfo | undefined { return this.tracks[this.index]; }
  get time() { return this.audio.currentTime || 0; }
  get duration() { const d = this.audio.duration; return Number.isFinite(d) && d > 0 ? d : this.current?.duration ?? 0; }
  get playing() { return !this.audio.paused && !this.audio.ended; }
  get volume() { return this.audio.volume; }

  url(t: TrackInfo) { return this.base + t.audio; }

  /** Load track i (and start it when `play`). `at` resumes inside the song. */
  async load(i: number, play = true, at = 0) {
    const n = this.tracks.length;
    i = ((i % n) + n) % n;
    const changed = i !== this.index;
    this.index = i;
    const t = this.tracks[i];
    if (changed || !this.audio.src) {
      this.audio.src = this.url(t);
      this.audio.load();
      this.emit("track", i);
    }
    if (at > 0) {
      const seekWhenReady = () => { try { this.audio.currentTime = at; } catch { /* not seekable yet */ } };
      if (this.audio.readyState >= 1) seekWhenReady(); else this.audio.addEventListener("loadedmetadata", seekWhenReady, { once: true });
    }
    this.updateMediaSession();
    if (play) await this.play();
  }

  async play() {
    if (this.index < 0) return this.load(0);
    this.unlock();
    try { await this.audio.play(); }
    catch (e) { if ((e as DOMException).name !== "AbortError") this.emit("blocked", e); }
  }
  pause() { this.audio.pause(); }
  toggle() { return this.playing ? (this.pause(), undefined) : this.play(); }

  next(user = true) {
    if (this.repeat === "one" && !user) return this.load(this.index);
    const pos = this.order.indexOf(this.index);
    if (!user && this.repeat === "off" && pos === this.order.length - 1) { this.pause(); this.emit("album-end"); return; }
    return this.load(this.order[(pos + 1) % this.order.length]);
  }
  prev() {
    if (this.time > 3) { this.seek(0); return; }
    const pos = this.order.indexOf(this.index);
    return this.load(this.order[(pos - 1 + this.order.length) % this.order.length]);
  }
  seek(t: number) {
    const d = this.duration;
    if (!d) return;
    this.audio.currentTime = Math.min(d - 0.05, Math.max(0, t));
    this.emit("seek", this.audio.currentTime);
  }
  setVolume(v: number) {
    this.audio.volume = Math.min(1, Math.max(0, v));
    localStorage.setItem(LS.volume, String(this.audio.volume));
    this.emit("volume", this.audio.volume);
  }
  setShuffle(on: boolean) {
    this.shuffle = on;
    localStorage.setItem(LS.shuffle, on ? "1" : "0");
    this.rebuildOrder();
    this.emit("mode");
  }
  cycleRepeat() {
    this.repeat = this.repeat === "all" ? "one" : this.repeat === "one" ? "off" : "all";
    localStorage.setItem(LS.repeat, this.repeat);
    this.emit("mode");
  }
  /** Lower the music while the narrator reads a verse. */
  duck(on: boolean) {
    this.duckTarget = on ? 0.32 : 1;
    if (this.musicGain && this.ctx) this.musicGain.gain.setTargetAtTime(this.duckTarget, this.ctx.currentTime, on ? 0.25 : 0.6);
  }

  /** The last track and position, as saved. */
  static lastPlayed(): { index: number; time: number } | null {
    try {
      const v = JSON.parse(localStorage.getItem(LS.last) ?? "null");
      if (v && Number.isInteger(v.index)) return { index: v.index, time: Number(v.time) || 0 };
    } catch { /* corrupt entry */ }
    return null;
  }

  private saveTick = 0;
  private saveLast() {
    const now = performance.now();
    if (now - this.saveTick < 2000) return;
    this.saveTick = now;
    localStorage.setItem(LS.last, JSON.stringify({ index: this.index, time: Math.floor(this.time) }));
  }

  private rebuildOrder() {
    const n = this.tracks.length;
    this.order = [...Array(n).keys()];
    if (this.shuffle) {
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [this.order[i], this.order[j]] = [this.order[j], this.order[i]]; }
      // keep the current song first so shuffling never interrupts it
      if (this.index >= 0) { const k = this.order.indexOf(this.index); this.order.splice(k, 1); this.order.unshift(this.index); }
    }
  }

  private onEnded() {
    this.emit("ended", this.index);
    void this.next(false);
  }

  private onError() {
    const err = this.audio.error;
    if (!err || !this.audio.src) return;
    this.errors++;
    this.emit("error", { index: this.index, code: err.code, offline: !navigator.onLine });
    // skip a broken song, but never loop forever through an album that cannot play (offline)
    if (this.errors < 3 && navigator.onLine) setTimeout(() => void this.next(false), 2500);
  }

  /** Put the song in the offline cache once it plays (range responses cannot be cached by the SW). */
  private async cacheCurrent() {
    if (!("caches" in window) || !this.current) return;
    try {
      const c = await caches.open(AUDIO_CACHE);
      const url = new URL(this.url(this.current), location.href).href;
      if (!(await c.match(url))) await c.add(url);
    } catch { /* storage full or offline: streaming still works */ }
  }

  /** Download every song for offline listening. Calls `progress(done, total)`. */
  async cacheAll(progress: (done: number, total: number) => void) {
    const c = await caches.open(AUDIO_CACHE);
    let done = 0;
    for (const t of this.tracks) {
      const url = new URL(this.url(t), location.href).href;
      if (!(await c.match(url))) {
        try { await c.add(url); } catch (e) { progress(done, this.tracks.length); throw e; }
      }
      progress(++done, this.tracks.length);
    }
  }
  static async cachedCount(tracks: TrackInfo[], base: string) {
    if (!("caches" in window)) return 0;
    const c = await caches.open(AUDIO_CACHE);
    let n = 0;
    for (const t of tracks) if (await c.match(new URL(base + t.audio, location.href).href)) n++;
    return n;
  }

  /** Frequency bands, 0..1, for the scene. Smoothed; `beat` decays after each detected kick. */
  sample(dt: number): Bands {
    const b = this.bands;
    if (!this.analyser || !this.playing) {
      const k = Math.min(1, dt * 3);
      b.level += (0 - b.level) * k; b.bass += (0 - b.bass) * k; b.mid += (0 - b.mid) * k; b.high += (0 - b.high) * k; b.beat *= Math.exp(-dt * 6);
      return b;
    }
    const an = this.analyser;
    an.getByteFrequencyData(this.freq);
    an.getByteTimeDomainData(this.wave);
    const sr = this.ctx!.sampleRate, binHz = sr / an.fftSize;
    const band = (lo: number, hi: number) => {
      const a = Math.max(1, Math.floor(lo / binHz)), z = Math.min(this.freq.length - 1, Math.ceil(hi / binHz));
      let s = 0; for (let i = a; i <= z; i++) s += this.freq[i];
      return s / ((z - a + 1) * 255);
    };
    let rms = 0;
    for (let i = 0; i < this.wave.length; i++) { const v = (this.wave[i] - 128) / 128; rms += v * v; }
    rms = Math.sqrt(rms / this.wave.length);
    const bass = band(30, 160), mid = band(300, 2200), high = band(4000, 12000);
    const k = Math.min(1, dt * 9);
    b.bass += (Math.min(1, bass * 1.35) - b.bass) * k;
    b.mid += (Math.min(1, mid * 1.6) - b.mid) * k;
    b.high += (Math.min(1, high * 2.4) - b.high) * k;
    b.level += (Math.min(1, rms * 2.6) - b.level) * Math.min(1, dt * 6);
    // kick: bass above its running average
    this.bassAvg += (bass - this.bassAvg) * Math.min(1, dt * 1.5);
    const now = this.time;
    if (bass > this.bassAvg * 1.28 + 0.04 && now - this.lastBeat > 0.28) { this.lastBeat = now; b.beat = 1; }
    else b.beat *= Math.exp(-dt * 5);
    return b;
  }

  private setupMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const h: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => void this.play()], ["pause", () => this.pause()],
      ["previoustrack", () => void this.prev()], ["nexttrack", () => void this.next()],
      ["seekto", (d) => { if (d.seekTime != null) this.seek(d.seekTime); }],
      ["seekbackward", (d) => this.seek(this.time - (d.seekOffset ?? 10))],
      ["seekforward", (d) => this.seek(this.time + (d.seekOffset ?? 10))],
    ];
    for (const [a, fn] of h) { try { ms.setActionHandler(a, fn); } catch { /* unsupported action */ } }
  }
  private updateMediaSession() {
    if (!("mediaSession" in navigator) || !this.current) return;
    const t = this.current;
    const art = t.cover ? [{ src: new URL(this.base + t.cover, location.href).href, sizes: "320x320", type: "image/webp" }]
      : [{ src: new URL(this.base + "icons/icon-512.png", location.href).href, sizes: "512x512", type: "image/png" }];
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: "Entre Mares", artwork: art });
  }
}
