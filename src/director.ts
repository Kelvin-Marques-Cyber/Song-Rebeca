/**
 * The director gives every song its own picture. On a track change it loads the song's
 * composition and eases the ocean, the sky, the deep, the lamp and the weather toward it; while
 * the song plays it fires the timed events (tied to lyric lines by the build) and reacts subtly to
 * the music's energy. The record, the sea and the swimmer stay; everything around them changes.
 */
import * as THREE from "three";
import type { Bands } from "./audio/player";
import type { Composition, SceneEvent, TrackDetail, TrackInfo } from "./data/types";
import { P } from "./scene/fx";
import { paintDeep, paintSky } from "./scene/motifs";
import { OCEAN } from "./scene/ocean";
import type { World } from "./scene/world";

const col = (h: string) => new THREE.Color(h);

const WEATHER_FX: Record<string, { rain: number; type: number | null; rate: number; color: string; flash?: boolean }> = {
  calma: { rain: 0, type: null, rate: 0, color: "#ffffff" },
  chuva: { rain: 0.65, type: P.rain, rate: 90, color: "#bcd4e6" },
  tempestade: { rain: 1, type: P.rain, rate: 160, color: "#c6d6ea", flash: true },
  neve: { rain: 0, type: P.snow, rate: 26, color: "#f4f8ff" },
  brasas: { rain: 0, type: P.ember, rate: 22, color: "#ff8a3a" },
  petalas: { rain: 0, type: P.petal, rate: 5, color: "#ffe3ec" },
  nevoa: { rain: 0, type: P.dust, rate: 8, color: "#b9c7c9" },
  poeira: { rain: 0, type: P.dust, rate: 14, color: "#e3c99a" },
  estrelas: { rain: 0, type: P.spark, rate: 10, color: "#fff2cf" },
  faiscas: { rain: 0, type: P.spark, rate: 24, color: "#ffd27a" },
  cinzas: { rain: 0, type: P.snow, rate: 16, color: "#9a948e" },
};

interface Targets {
  deep: THREE.Color; shallow: THREE.Color; foam: THREE.Color; abyss: THREE.Color; scatter: THREE.Color; bio: THREE.Color; lamp: THREE.Color;
  amp: number; freq: number; chop: number; speed: number; swirl: number; bioAmt: number; rain: number; lampI: number; mirror: number; scarlet: number; skyMix: number;
}

export class Director {
  comp: Composition | null = null;
  detail: TrackDetail | null = null;
  private tg: Targets;
  private events: SceneEvent[] = [];
  private evIdx = 0;
  private lastSongT = 0;
  private emitAcc = 0;
  private flash = 0;
  private flashNext = 0;
  private surge = 0;
  private calm = 0;
  private bioPulse = 0;
  private scarlet = 0;
  private dawn = 0;
  private dark = 0;
  private asciiPulse = 0;
  private layerBoost = [0, 0, 0, 0];
  private baseSpin = [0, 0, 0, 0];
  private acts: SceneEvent[] = [];
  private ready = false;

  constructor(private world: World) {
    const u = world.ocean.uniforms;
    this.tg = {
      deep: (u.uDeep.value as THREE.Color).clone(), shallow: (u.uShallow.value as THREE.Color).clone(), foam: (u.uFoam.value as THREE.Color).clone(),
      abyss: (u.uAbyss.value as THREE.Color).clone(), scatter: (u.uScatter.value as THREE.Color).clone(), bio: (u.uBioCol.value as THREE.Color).clone(),
      lamp: col("#ffb36b"), amp: 0.0035, freq: 26, chop: 3.2, speed: 0.55, swirl: 0.12, bioAmt: 0.15, rain: 0, lampI: 1, mirror: 0, scarlet: 0, skyMix: 0.55,
    };
  }

  /** Apply a song (instantly when `snap`, e.g. the first one). */
  setTrack(t: TrackInfo, d: TrackDetail, snap = false) {
    this.detail = d;
    const c = d.comp;
    this.comp = c;
    const p = c.palette, tg = this.tg;
    tg.deep.set(p.deep); tg.shallow.set(p.shallow); tg.foam.set(p.foam); tg.abyss.set(p.abyss); tg.scatter.set(p.scatter); tg.bio.set(p.bio);
    tg.lamp.set(p.lamp);
    tg.amp = c.waves.amp; tg.freq = c.waves.freq; tg.chop = c.waves.chop; tg.speed = c.waves.speed; tg.swirl = c.waves.swirl;
    tg.bioAmt = c.bio; tg.rain = WEATHER_FX[c.weather]?.rain ?? 0; tg.lampI = c.lamp; tg.mirror = 0; tg.scarlet = 0;
    tg.skyMix = c.weather === "estrelas" || c.weather === "calma" ? 0.6 : 0.45;
    this.events = [...c.events].sort((a, b) => a.at - b.at);
    this.evIdx = 0; this.lastSongT = 0;
    this.flash = 0; this.surge = 0; this.calm = 0; this.scarlet = 0; this.dawn = 0; this.dark = 0; this.layerBoost = [0, 0, 0, 0];
    const w = this.world;
    // sky & deep pictures
    paintSky(w.ocean.skyCanvas, p, c.weather, t.n * 7919 + 13);
    w.ocean.skyTex.needsUpdate = true;
    const filled = paintDeep(w.ocean.deepCanvas, c.deep, [p.accent, p.bio, p.scatter, p.foam], t.n * 104729 + 7);
    w.ocean.deepTex.needsUpdate = true;
    const u = w.ocean.uniforms;
    const layers = u.uLayers.value as THREE.Vector4[];
    const tints = u.uLayerTint.value as THREE.Color[];
    const depthOf = [0.05, 0.11, 0.19, 0.3];
    for (let k = 0; k < 4; k++) {
      layers[k].set(depthOf[k], 0.9 + k * 0.35, filled[k] ? 0.75 - k * 0.12 : 0, (k % 2 ? -1 : 1) * (0.015 + k * 0.01) * (c.weather === "tempestade" ? 2 : 1));
      this.baseSpin[k] = Math.abs(layers[k].w);
      tints[k].set(k === 0 ? p.accent : k === 1 ? p.bio : p.scatter).multiplyScalar(1.4 - k * 0.2);
    }
    // the label of the record carries the song
    w.tt.label.draw(t.title, t.n + 1, p.accent, "#efe1b8");
    w.swimSpeed = 0.058 * c.swim.speed;
    w.swimCycle = 1.45 * c.swim.cycle;
    w.swimMode = c.swim.mode ?? "nado";
    w.swimBeats = 0;
    w.twinOn = 0;
    // the song's own stage: its things rise from the water as the last song's sink away
    w.accent.set(p.accent);
    w.songDur = t.duration;
    w.stage.set(c.stage ?? [], t.n * 7717 + 3);
    this.acts = c.events.filter((e) => e.kind === "act");
    if (snap) this.snapAll();
    this.ready = true;
  }

  private snapAll() {
    const u = this.world.ocean.uniforms, tg = this.tg;
    (u.uDeep.value as THREE.Color).copy(tg.deep); (u.uShallow.value as THREE.Color).copy(tg.shallow); (u.uFoam.value as THREE.Color).copy(tg.foam);
    (u.uAbyss.value as THREE.Color).copy(tg.abyss); (u.uScatter.value as THREE.Color).copy(tg.scatter); (u.uBioCol.value as THREE.Color).copy(tg.bio);
    u.uWaveAmp.value = tg.amp; u.uWaveFreq.value = tg.freq; u.uChop.value = tg.chop; u.uWaveSpeed.value = tg.speed; u.uSwirl.value = tg.swirl;
    u.uBio.value = tg.bioAmt; u.uRain.value = tg.rain;
    this.world.lampSpot.color.copy(tg.lamp); this.world.lampPoint.color.copy(tg.lamp);
  }

  /** Per frame. `songT` is the playback position, `t` the scene clock. */
  update(t: number, dt: number, songT: number, bands: Bands, intro: boolean) {
    if (!this.ready || !this.comp) return;
    const w = this.world, u = w.ocean.uniforms, tg = this.tg, c = this.comp;
    // a seek backwards replays the events from there
    if (songT < this.lastSongT - 0.5) { this.evIdx = 0; while (this.evIdx < this.events.length && this.events[this.evIdx].at < songT) this.evIdx++; this.scarlet = 0; this.dawn = 0; this.dark = 0; w.twinOn = 0; }
    this.lastSongT = songT;
    // story beats of the stage and of the swimmer: how many of each have come by now (so seeks agree)
    w.songT = songT;
    const beats = w.stage.beats;
    for (let i = 0; i < beats.length; i++) beats[i] = 0;
    let sb = 0;
    for (const e of this.acts) if (e.at <= songT) { const v = e.value ?? 0; if (v < 0) sb++; else if (v < beats.length) beats[v]++; }
    w.swimBeats = sb;
    while (this.evIdx < this.events.length && this.events[this.evIdx].at <= songT) this.fire(this.events[this.evIdx++], t);
    // decays
    this.flash *= Math.exp(-dt * 7);
    this.surge *= Math.exp(-dt * 0.35);
    this.calm *= Math.exp(-dt * 0.25);
    this.bioPulse *= Math.exp(-dt * 0.5);
    this.asciiPulse *= Math.exp(-dt * 1.5);
    for (let k = 0; k < 4; k++) this.layerBoost[k] *= Math.exp(-dt * 0.2);
    { const L = u.uLayers.value[2] as THREE.Vector4; const to = Math.sign(L.w || 1) * this.baseSpin[2]; L.w += (to - L.w) * Math.min(1, dt * 0.15); }
    // storms throw their own lightning
    if (WEATHER_FX[c.weather]?.flash && t > this.flashNext) { this.flashNext = t + 6 + Math.random() * 10; this.flash = Math.max(this.flash, 0.7 + Math.random() * 0.3); }
    const k = Math.min(1, dt * 0.45);   // slow: a song change is a tide, not a cut
    const lc = (name: "uDeep" | "uShallow" | "uFoam" | "uAbyss" | "uScatter" | "uBioCol", to: THREE.Color) => (u[name].value as THREE.Color).lerp(to, k);
    lc("uDeep", tg.deep); lc("uShallow", tg.shallow); lc("uFoam", tg.foam); lc("uAbyss", tg.abyss); lc("uScatter", tg.scatter); lc("uBioCol", tg.bio);
    const energy = intro ? 0.3 : bands.level;
    const ampT = tg.amp * (1 + this.surge * 1.6) * (1 - this.calm * 0.85) * (1 + bands.bass * 0.22);
    u.uWaveAmp.value += (ampT - (u.uWaveAmp.value as number)) * Math.min(1, dt * 1.5);
    u.uWaveFreq.value += (tg.freq - (u.uWaveFreq.value as number)) * k;
    u.uChop.value += (tg.chop * (1 + this.surge * 0.4) - (u.uChop.value as number)) * k;
    u.uWaveSpeed.value += (tg.speed * (1 + energy * 0.25) - (u.uWaveSpeed.value as number)) * k;
    u.uSwirl.value += (tg.swirl - (u.uSwirl.value as number)) * k;
    u.uBio.value += (Math.min(1.2, tg.bioAmt + this.bioPulse + bands.high * 0.15 * tg.bioAmt) - (u.uBio.value as number)) * Math.min(1, dt * 2);
    u.uRain.value += (tg.rain * (0.7 + 0.3 * energy) - (u.uRain.value as number)) * k;
    u.uFlash.value = this.flash;
    u.uMirror.value += ((this.calm > 0.3 ? this.calm : 0) - (u.uMirror.value as number)) * Math.min(1, dt);
    this.scarletTick(dt);
    u.uScarlet.value = this.scarlet;
    u.uSkyMix.value += (tg.skyMix - (u.uSkyMix.value as number)) * k;
    // the deep: symbols brighten at their moment
    const layers = u.uLayers.value as THREE.Vector4[];
    for (let i = 0; i < 4; i++) {
      const base = layers[i].z > 0 ? 0.75 - i * 0.12 : 0;
      if (base > 0) layers[i].z = Math.min(1, base + this.layerBoost[i] * 0.6);
    }
    // the lamp: song brightness, dimmed or warmed by events, breathing with the music
    w.lampSpot.color.lerp(tg.lamp, k); w.lampPoint.color.lerp(tg.lamp, k);
    (u.uLampCol.value as THREE.Color).copy(w.lampSpot.color).multiplyScalar(1.2);
    if (!intro) {
      const lampT = tg.lampI * (1 - this.dark * 0.55) * (1 + this.dawn * 0.25) * (0.97 + bands.level * 0.06) + this.flash * 0.4;
      w.state.lamp += (lampT - w.state.lamp) * Math.min(1, dt * 1.2);
      w.state.ascii += (this.asciiPulse * 0.35 - w.state.ascii) * Math.min(1, dt * 3);
    }
    w.twinOn += ((tg.mirror) - w.twinOn) * Math.min(1, dt * 0.5);
    this.weather(t, dt, bands);
  }

  private scarletTick(dt: number) {
    // Isaías 1:18 — the water turns scarlet, then white as snow
    if (this.tg.scarlet > 0) this.scarlet += (1 - this.scarlet) * Math.min(1, dt * 0.6);
    else this.scarlet += (0 - this.scarlet) * Math.min(1, dt * 0.35);
  }

  private fire(e: SceneEvent, t: number) {
    const v = e.value ?? 1;
    switch (e.kind) {
      case "flash": this.flash = Math.max(this.flash, v); break;
      case "surge": this.surge = Math.max(this.surge, v); break;
      case "calm": this.calm = Math.max(this.calm, v); break;
      case "bio": this.bioPulse = Math.max(this.bioPulse, v); break;
      case "scarlet": this.tg.scarlet = 1; break;
      case "white": this.tg.scarlet = 0; this.tg.foam.set("#ffffff"); this.whiteout(t); break;
      case "mirror": this.tg.mirror = v; break;
      case "symbol": { const i = Math.max(0, Math.min(3, Math.round(v))); this.layerBoost[i] = 1; break; }
      case "lamp": this.tg.lampI = v; break;
      case "ascii": this.asciiPulse = Math.max(this.asciiPulse, v); break;
      case "dawn": this.dawn = v; break;
      case "dark": this.dark = v; break;
      case "rain": this.tg.rain = v; break;
      case "snow": this.burst(P.snow, 90, "#f4f8ff", t); break;
      case "embers": this.burst(P.ember, 60, "#ff8a3a", t); break;
      case "petals": this.burst(P.petal, 24, "#ffe3ec", t); break;
      case "sparks": this.burst(P.spark, 50, "#ffd27a", t); break;
      case "doors": this.layerBoost[1] = 1; this.layerBoost[0] = 0; break;
      case "clock": { const L = this.world.ocean.uniforms.uLayers.value[2] as THREE.Vector4; L.w = -Math.sign(L.w || 1) * this.baseSpin[2] * 3; break; }
    }
  }

  private whiteout(t: number) { this.burst(P.snow, 120, "#ffffff", t); }

  /** Particles falling into (or rising from) the column. */
  private burst(type: number, n: number, color: string, t: number) {
    const fx = this.world.fx, c = this.world.ocean.center, colr = col(color);
    const level = this.world.ocean.uniforms.uLevel.value as number;
    for (let i = 0; i < n; i++) this.spawn(fx, type, c, level, colr, t);
  }

  private spawn(fx: World["fx"], type: number, c: THREE.Vector3, level: number, colr: THREE.Color, t: number) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * OCEAN.R * 0.95;
    const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r, waterY = c.y + level;
    const p = new THREE.Vector3(x, waterY, z), v = new THREE.Vector3();
    let life = 3, size = 0.0015;
    switch (type) {
      case P.rain: p.y = waterY + 0.18 + Math.random() * 0.12; v.set(0.004, -0.55 - Math.random() * 0.2, 0.002); life = 0.7; size = 0.0007; break;
      case P.snow: p.y = waterY + 0.12 + Math.random() * 0.2; v.set((Math.random() - 0.5) * 0.004, -0.025 - Math.random() * 0.02, (Math.random() - 0.5) * 0.004); life = 12; size = 0.0012 + Math.random() * 0.001; break;
      case P.ember: p.y = waterY + 0.002; v.set((Math.random() - 0.5) * 0.01, 0.03 + Math.random() * 0.04, (Math.random() - 0.5) * 0.01); life = 3 + Math.random() * 2; size = 0.0011 + Math.random() * 0.0008; break;
      case P.petal: p.y = waterY + 0.1 + Math.random() * 0.15; v.set((Math.random() - 0.5) * 0.02, -0.03, (Math.random() - 0.5) * 0.02); life = 16; size = 0.004 + Math.random() * 0.002; break;
      case P.dust: p.y = waterY + 0.004 + Math.random() * 0.03; life = 6 + Math.random() * 4; size = 0.0016 + Math.random() * 0.002; break;
      case P.spark: p.y = waterY + 0.01 + Math.random() * 0.12; v.set(0, 0.004, 0); life = 1.5 + Math.random() * 2; size = 0.0012 + Math.random() * 0.0012; break;
    }
    fx.emit(type, p, v, t, life, size, colr);
    if (type === P.rain && Math.random() < 0.15) this.world.dropAt(t + life * 0.8, x - c.x, z - c.z, 0.00035);
  }

  private weather(t: number, dt: number, bands: Bands) {
    const c = this.comp!;
    const wf = WEATHER_FX[c.weather];
    if (!wf || wf.type === null || this.world.state.rise < 0.6) return;
    const q = this.world.quality;
    const budget = q.particles / 3500;           // fewer on small GPUs
    this.emitAcc += dt * wf.rate * c.intensity * budget * (0.8 + bands.level * 0.4);
    const fx = this.world.fx, cc = this.world.ocean.center, level = this.world.ocean.uniforms.uLevel.value as number, colr = col(wf.color);
    let n = Math.floor(this.emitAcc);
    this.emitAcc -= n;
    n = Math.min(n, 40);
    for (let i = 0; i < n; i++) this.spawn(fx, wf.type, cc, level, colr, t);
  }
}
