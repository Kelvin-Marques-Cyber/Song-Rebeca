/**
 * World: assembles the study, the turntable, the television, the ocean and the swimmer, lights
 * them with the filament lamp, frames the camera for the current aspect ratio, and advances the
 * transformation (record → water → ocean column → swimmer) from a small state object that the
 * intro and the director animate.
 */
import * as THREE from "three";
import { Pipeline } from "./pipeline";
import { Room } from "./room";
import { Turntable } from "./turntable";
import { vinylUniforms } from "./turntable";
import { TV } from "./tv";
import { OCEAN, Ocean } from "./ocean";
import { Swimmer } from "./swimmer";
import { FX, P } from "./fx";
import { glyphAtlas, softDot } from "./textures";
import { Stage, type StageCtx } from "./stage";
import { ACTORS } from "./actors";
import type { SwimMode } from "../data/types";
import type { Quality } from "../quality";

/** 1.79 m of swimmer (fingertips to toes, arms forward) become 8.5 cm on the record. */
const SWIM_SCALE = 0.085 / 1.79;

export interface Bands { level: number; bass: number; mid: number; high: number; beat: number }

/** Everything the intro / director animate. All values 0..1 unless noted. */
export class SceneState {
  lamp = 0.15;         // filament brightness
  motor = false;       // platter spinning
  arm = 0;             // tonearm over the record
  glint = 0;           // light motes between the grooves
  liquid = 0;          // record surface turns liquid
  portal = 0;          // the deep ocean seen through the record
  rise = 0;            // water column height (fraction of OCEAN.H)
  swimmer = 0;         // swimmer presence (0 hidden, 0..1 rising from the deep, 1 swimming)
  ascii = 0;           // ASCII veil
  fade = 0;            // global fade from black
  tv = 0;              // tv power
  grooveR = 0.146;     // stylus radius (follows playback progress)
  exposure = 1;
}

export interface Layout { portrait: boolean; aspect: number }

export class World {
  readonly pipe: Pipeline;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(32, 1, 0.03, 30);
  readonly room: Room;
  readonly tt: Turntable;
  readonly tv: TV;
  readonly ocean: Ocean;
  readonly swimmer: Swimmer;
  readonly twin: Swimmer;
  readonly fx: FX;
  readonly state = new SceneState();
  readonly lampSpot: THREE.SpotLight;
  readonly lampPoint: THREE.PointLight;
  readonly oceanLight: THREE.PointLight;
  readonly ampLight: THREE.PointLight;
  readonly hemi: THREE.HemisphereLight;
  swimRadius = 0.098;
  swimMode: SwimMode = "nado";   // how she is in this song (or that she is not in it)
  swimBeats = 0;                  // her own story beats ("afunda": odd = going under, even = lifted)
  swimCycle = 1.45;
  private sink = 0;
  readonly stage: Stage;
  songT = 0; songDur = 1;
  introHold = false;              // during the dedication only she rises from the record, whatever the song
  readonly accent = new THREE.Color("#e7c27d");
  private sctx!: StageCtx;
  private swimLocal = new THREE.Vector3();
  private hasSwim = false;
  swimTheta = Math.PI * 0.75;
  swimSpeed = 0.058;      // m/s along the path (≈ 0.83 body lengths per second)
  twinOn = 0;             // mirrored inner swimmer (O Homem que Mora em Mim)
  private tmp = new THREE.Vector3();
  private lookTarget = new THREE.Vector3();
  private layout: Layout = { portrait: false, aspect: 16 / 9 };
  private camBase = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 30, fx: 0.5, fy: 0.5 };
  private sway = 0;
  private lastT = 0;
  emergence = 0;
  private dropQueue: { at: number; x: number; z: number; amp: number }[] = [];

  constructor(canvas: HTMLCanvasElement, private q: Quality, tvPicture: THREE.Texture) {
    const glyphs = glyphAtlas();
    this.pipe = new Pipeline(canvas, q, glyphs);
    const r = this.pipe.renderer;
    this.scene.background = new THREE.Color(0x020101);
    this.scene.environment = this.buildEnv(r);
    this.room = new Room({ books: q.books });
    this.scene.add(this.room.group);
    this.tt = new Turntable();
    this.scene.add(this.tt.group);
    this.tv = new TV(tvPicture);
    this.scene.add(this.tv.group);
    this.ocean = new Ocean(q);
    this.swimmer = new Swimmer();
    this.swimmer.body.scale.setScalar(SWIM_SCALE);
    this.scene.add(this.swimmer.group);
    this.twin = this.swimmer.twin();
    this.twin.body.scale.setScalar(SWIM_SCALE);
    this.twin.group.visible = false;
    this.scene.add(this.twin.group);
    this.scene.add(this.ocean.island);
    this.fx = new FX(q.particles, q.dust, { dot: softDot(), glyphs, petal: petalTexture() });
    this.stage = new Stage(this.fx, ACTORS);
    this.scene.add(this.stage.root);
    this.fx.scene.add(this.stage.glowRoot);

    // light: the filament lamp is the key, everything else is a whisper
    this.lampSpot = new THREE.SpotLight(0xffa458, 0, 0, 0.95, 0.85, 2);
    this.lampSpot.castShadow = q.shadow > 0;
    this.lampSpot.shadow.mapSize.set(q.shadow || 512, q.shadow || 512);
    this.lampSpot.shadow.bias = -0.0002; this.lampSpot.shadow.normalBias = 0.004;
    this.lampSpot.shadow.camera.near = 0.05; this.lampSpot.shadow.camera.far = 3;
    this.lampSpot.shadow.radius = 4;
    this.scene.add(this.lampSpot, this.lampSpot.target);
    this.lampPoint = new THREE.PointLight(0xff9a4a, 0, 0, 2);
    this.scene.add(this.lampPoint);
    this.oceanLight = new THREE.PointLight(0x4fb8c0, 0, 0.45, 2);
    this.scene.add(this.oceanLight);
    this.ampLight = new THREE.PointLight(0xff7a30, 0.02, 0.6, 2);
    this.scene.add(this.ampLight);
    this.hemi = new THREE.HemisphereLight(0x3a2618, 0x070403, 0.35);
    this.scene.add(this.hemi);
    this.applyLayout({ portrait: false, aspect: 16 / 9 });
  }

  /** A dark warm room for reflections: one hot bulb, the faint glow of the shelves, the cool tv. */
  private buildEnv(r: THREE.WebGLRenderer) {
    const s = new THREE.Scene();
    const box = new THREE.Mesh(new THREE.BoxGeometry(8, 5, 8), new THREE.MeshBasicMaterial({ color: 0x0b0705, side: THREE.BackSide }));
    s.add(box);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb070).multiplyScalar(7) }));
    bulb.position.set(1.4, 1.4, -0.9);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5a3018).multiplyScalar(0.6) }));
    glow.position.set(0, 1.0, -3.9);
    const tv = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6a88c0).multiplyScalar(1.2) }));
    tv.position.set(2.4, 0.6, 0.3); tv.lookAt(0, 0.4, 0);
    const window = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.25), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd0a0).multiplyScalar(1.5) }));
    window.position.set(-1.2, 2.4, 1.2); window.lookAt(0, 0, 0);
    s.add(bulb, glow, tv, window);
    const pm = new THREE.PMREMGenerator(r);
    const env = pm.fromScene(s, 0.035).texture;
    pm.dispose();
    return env;
  }

  /** Arrange the set and the camera for the screen shape. */
  applyLayout(l: Layout) {
    this.layout = l;
    const portrait = l.portrait;
    const amp = this.room.amp, lamp = this.room.lamp.group, vase = this.room.vase, tv = this.tv.group;
    if (!portrait) {
      this.tt.group.position.set(0, 0, 0);
      amp.position.set(-0.03, 0, -0.34); amp.rotation.y = 0.04;
      lamp.position.set(0.37, 0, -0.29);
      vase.position.set(-0.42, 0, -0.24);
      tv.position.set(0.64, 0, -0.2); tv.rotation.y = -0.42; tv.scale.setScalar(1);
      const a = l.aspect;
      // wider screens: pull back a little and keep the turntable centred-left of the lyric column
      this.camBase.target.set(0.16, 0.07, -0.12);
      this.camBase.pos.set(0.12, 0.8, 1.02 + Math.max(0, 1.75 - a) * 0.4);
      this.camBase.fov = 31;
      this.camBase.fx = 0.6; this.camBase.fy = 0.5;
    } else {
      // the reference composition: amp behind, lamp right, flowers left, the tv above on the shelf
      this.tt.group.position.set(0, 0, 0);
      amp.position.set(0.0, 0, -0.33); amp.rotation.y = 0;
      lamp.position.set(0.33, 0, -0.27);
      vase.position.set(-0.36, 0, -0.27);
      // phones: the tv stands on the amplifier behind the turntable and the camera looks down from higher up,
      // so screen, record and the lyrics below all fit one tall frame (found by search at 360×800 and 412×915)
      tv.position.set(-0.03, 0.15, -0.4); tv.rotation.y = 0.0; tv.scale.setScalar(1.0);
      this.camBase.target.set(0, 0.16, -0.2);
      const tall = Math.max(0, 0.5 - l.aspect);   // 9:20 phones are the tallest
      this.camBase.pos.set(0, 1.5 + tall * 0.6, 0.6 + tall * 0.3);
      this.camBase.fov = 34;
      this.camBase.fx = 0.5; this.camBase.fy = 0.3;
    }
    this.tt.group.updateMatrixWorld(true);
    const c = new THREE.Vector3(0, this.tt.recordY, 0);
    this.tt.group.localToWorld(c);
    this.ocean.place(c);
    this.stage.place(c);
    vinylUniforms.uCenter.value.set(c.x, c.z);
    this.ocean.island.position.set(c.x, c.y, c.z);
    // lamp light from the globe
    const bulb = this.room.lamp.bulbPos.clone();
    lamp.updateMatrixWorld(true);
    lamp.localToWorld(bulb);
    this.lampSpot.position.copy(bulb);
    this.lampSpot.target.position.set(c.x - 0.05, 0, c.z + 0.05);
    this.lampPoint.position.copy(bulb);
    this.oceanLight.position.set(c.x, c.y + 0.12, c.z);
    amp.updateMatrixWorld(true);
    this.ampLight.position.copy(amp.localToWorld(new THREE.Vector3(0, 0.13, 0)));
    this.fx.aimBeam(bulb, new THREE.Vector3(c.x - 0.05, 0.0, c.z + 0.08));
    this.ocean.uniforms.uLampPos.value.copy(bulb);
    tv.updateMatrixWorld(true);
    this.ocean.uniforms.uTvPos.value.copy(this.tv.screenWorld());
    this.tv.screenMat.uniforms.uLampDir.value.copy(bulb.clone().sub(this.tv.screenWorld()).normalize());
  }

  resize(w: number, h: number, scale: number) {
    const portrait = h > w * 1.05;
    const aspect = w / h;
    if (portrait !== this.layout.portrait || Math.abs(aspect - this.layout.aspect) > 0.02) this.applyLayout({ portrait, aspect });
    this.pipe.resize(w, h, scale);
    this.frameCamera(w, h);
  }

  /** Debug / cinematic: look from `pos` at `target` (world). Pass null to return to the layout camera. */
  closeUp(pos: THREE.Vector3 | null, target?: THREE.Vector3) {
    this.closeCam = pos ? { pos: pos.clone(), target: target!.clone() } : null;
  }
  private closeCam: { pos: THREE.Vector3; target: THREE.Vector3 } | null = null;

  /** Room the interface takes at the bottom of the screen (CSS px): the composition is framed in what is left. */
  setInset(bottom: number, snap = false) {
    this.insetTarget = Math.max(0, bottom);
    if (snap) { this.inset = this.insetTarget; this.frameCamera(this.vw, this.vh); }
  }
  private inset = 0;
  private insetTarget = 0;
  private vw = 1;
  private vh = 1;

  /** The layout camera sees the scene as if the screen were only the part above the inset (w × (h − inset)),
   *  with the target at (fx, fy) of that part; the rest of the screen extends the same frustum (off-axis). */
  private frameCamera(w: number, h: number) {
    this.vw = w; this.vh = h;
    const cb = this.camBase;
    const vh = Math.max(h * 0.35, h - this.inset);
    const tx = cb.fx * w, ty = cb.fy * vh;
    const fullW = 2 * Math.max(tx, w - tx), fullH = 2 * Math.max(ty, h - ty);
    const fovRad = (cb.fov * Math.PI) / 180;
    this.camera.fov = (2 * Math.atan(Math.tan(fovRad / 2) * (fullH / vh)) * 180) / Math.PI;
    this.camera.aspect = fullW / fullH;
    this.camera.setViewOffset(fullW, fullH, fullW / 2 - tx, fullH / 2 - ty, w, h);
    this.camera.updateProjectionMatrix();
  }

  /** Screen-space rectangle (CSS px) of the tv picture, for the reading overlay hit area. */
  tvRect(w: number, h: number) {
    const s = this.tv.screenSize;
    const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
      const p = new THREE.Vector3(sx * s.w / 2, sy * s.h / 2, 0.01);
      this.tv.screen.localToWorld(p);
      p.project(this.camera);
      return { x: (p.x * 0.5 + 0.5) * w, y: (1 - (p.y * 0.5 + 0.5)) * h };
    });
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  }

  /** Screen-space centre and radius of the record (for the intro particles). */
  recordScreen(w: number, h: number) {
    const c = this.ocean.center.clone().project(this.camera);
    const e = this.ocean.center.clone().add(new THREE.Vector3(OCEAN.R, 0, 0)).project(this.camera);
    return { x: (c.x * 0.5 + 0.5) * w, y: (1 - (c.y * 0.5 + 0.5)) * h, r: Math.abs(e.x - c.x) * 0.5 * w };
  }

  update(t: number, dt: number, bands: Bands) {
    const st = this.state;
    if (Math.abs(this.insetTarget - this.inset) > 0.5) {         // glide the framing when the interface comes and goes
      this.inset += (this.insetTarget - this.inset) * Math.min(1, dt * 2.2);
      this.frameCamera(this.vw, this.vh);
    }
    const u = this.ocean.uniforms;
    // lamp and its breathing filament
    const flick = 1 + Math.sin(t * 13.1) * 0.006 + Math.sin(t * 7.3) * 0.008;
    const lamp = st.lamp * flick;
    this.lampSpot.intensity = 1.5 * lamp;
    this.lampPoint.intensity = 0.55 * lamp;
    this.room.lamp.filament.emissiveIntensity = 2 + 16 * lamp;
    this.room.lamp.glass.emissiveIntensity = 0.08 + 0.35 * lamp;
    for (const hb of this.room.hanging) hb.filament.emissiveIntensity = 1 + 7 * lamp;
    this.hemi.intensity = 0.12 + 0.3 * lamp;
    this.fx.beamMat.uniforms.uI.value = 0.035 * lamp;
    // turntable
    this.tt.motorOn = st.motor;
    this.tt.armEngaged = st.arm;
    this.tt.grooveR = st.grooveR;
    this.tt.update(dt, t);
    vinylUniforms.uGlint.value = st.glint;
    vinylUniforms.uLiquid.value = st.liquid;
    vinylUniforms.uLevel.value = bands.level;
    // ocean
    const level = OCEAN.H * easeInOut(st.rise);
    u.uRise.value = st.rise > 0 ? Math.max(0.001, st.rise) : 0;
    u.uLevel.value = Math.max(0.0006, level);
    u.uPortal.value = st.portal;
    u.uBass.value = bands.bass; u.uHigh.value = bands.high; u.uEnergy.value = bands.level;
    const island = level + 0.0025;
    this.tt.setIsland(st.rise > 0 ? island : 0);
    this.ocean.island.scale.set(1, Math.max(0.0001, st.rise > 0 ? island : 0.0001), 1);
    this.ocean.island.visible = st.rise > 0.01;
    this.oceanLight.intensity = 0.06 * st.rise * (1 + bands.bass * 0.4);
    this.oceanLight.color.copy(u.uShallow.value as THREE.Color);
    this.room.update(t, bands.level, bands.bass);
    this.ampLight.intensity = 0.04 + bands.level * 0.05;
    // swimmer
    this.updateSwimmer(t, dt, bands, level);
    this.updateStage(t, dt, bands, level);
    // tv
    this.tv.power(st.tv > 0.5);
    this.tv.update(t, dt, 0.6);
    // camera: a slow breathing drift, never a shake
    this.sway += dt;
    const cb = this.camBase;
    this.camera.position.copy(this.closeCam?.pos ?? cb.pos).add(this.tmp.set(Math.sin(this.sway * 0.07) * 0.012, Math.sin(this.sway * 0.05) * 0.006, 0).multiplyScalar(this.closeCam ? 0.1 : 1));
    this.lookTarget.copy(this.closeCam?.target ?? cb.target);
    this.camera.lookAt(this.lookTarget);
    this.camera.updateMatrixWorld();
    // particles that wait for their moment (droplets landing => ripples)
    for (let i = this.dropQueue.length - 1; i >= 0; i--) {
      const d = this.dropQueue[i];
      if (t >= d.at) { this.ocean.ripple(d.x, d.z, t, d.amp); this.dropQueue.splice(i, 1); }
    }
    this.lastT = t;
  }

  private updateStage(t: number, dt: number, bands: Bands, level: number) {
    const u = this.ocean.uniforms, c = this.ocean.center;
    if (!this.sctx) {
      const v = new THREE.Vector3(), w = new THREE.Vector3();
      this.sctx = {
        t, dt, songT: 0, dur: 1, prog: 0, y: 0, rise: 0, amp: 0, flash: 0, bands, swim: null, hold: false,
        accent: this.accent, bio: u.uBioCol.value as THREE.Color, foam: u.uFoam.value as THREE.Color, lamp: this.lampSpot.color, shallow: u.uShallow.value as THREE.Color,
        ripple: (x, z, amp = 0.0012) => this.ocean.ripple(x, z, this.sctx.t, amp),     // ripples are column-local
        height: (x, z) => this.ocean.heightAt(x, z),
        emit: (type, x, y, z, vx, vy, vz, life, size, col) => this.fx.emit(type, v.set(c.x + x, c.y + y, c.z + z), w.set(vx, vy, vz), this.sctx.t, life, size, col),
      };
    }
    const k = this.sctx;
    k.t = t; k.dt = dt; k.bands = bands; k.y = level; k.rise = this.state.rise;
    k.songT = this.songT; k.dur = Math.max(1, this.songDur); k.prog = Math.min(1, Math.max(0, this.songT / k.dur));
    k.amp = u.uWaveAmp.value as number; k.flash = u.uFlash.value as number;
    k.swim = this.hasSwim ? this.swimLocal : null;
    k.hold = this.introHold;
    this.stage.update(k, this.camera);
  }

  private updateSwimmer(t: number, dt: number, bands: Bands, level: number) {
    const st = this.state;
    const sw = this.swimmer, c = this.ocean.center;
    const mode = this.swimMode;
    const want = mode === "ausente" && !this.introHold ? 0 : st.swimmer;
    const present = st.rise > 0.55 && (want > 0.001 || this.emergence > 0.01);
    sw.group.visible = present;
    const u = this.ocean.uniforms;
    this.hasSwim = false;
    if (!present) { u.uSwimB.value.w = 0; u.uSwimB.value.z = 0; this.twin.group.visible = false; this.emergence = Math.min(this.emergence, want); return; }
    // she rises from the deep when her song comes, and goes back down into it when a song has no place for her
    this.emergence += (want - this.emergence) * Math.min(1, dt * (want > this.emergence ? 0.6 : 0.45));
    const e = this.emergence;
    const S = SWIM_SCALE;
    // "afunda": at her odd beats she goes under (still swimming, slower), at the even ones she is lifted
    const sinkTo = mode === "afunda" && this.swimBeats % 2 === 1 ? Math.max(0, level - 0.014) * 0.85 : 0;
    this.sink += (sinkTo - this.sink) * Math.min(1, dt * (sinkTo > this.sink ? 0.22 : 0.4));
    const sunk = level > 0.02 ? Math.min(1, this.sink / (level * 0.5)) : 0;
    const mSpeed = mode === "contra" ? 0.12 : mode === "lento" ? 0.6 : 1;   // against the current she barely moves
    const mCycle = mode === "contra" ? 0.62 : mode === "lento" ? 1.3 : 1;
    if (mode === "espiral") this.swimRadius = 0.098 + Math.sin(t * 0.045) * 0.02;
    else this.swimRadius += (0.098 - this.swimRadius) * Math.min(1, dt * 0.3);
    const speed = this.swimSpeed * mSpeed * (0.25 + 0.75 * smooth(e)) * (1 + bands.level * 0.08) * (1 - sunk * 0.6);
    this.swimTheta -= (speed / this.swimRadius) * dt;
    sw.cycle = (this.swimCycle * mCycle) / (0.85 + 0.15 * smooth(e)) * (1 + sunk * 0.8);
    sw.pose(dt * (0.4 + 0.6 * smooth(e)), bands.level);
    const th = this.swimTheta;
    const px = c.x + Math.cos(th) * this.swimRadius, pz = c.z + Math.sin(th) * this.swimRadius;
    const waterY = c.y + level;
    const bob = Math.sin(t * 2.2 + th * 3.0) * (u.uWaveAmp.value as number) * 0.35;
    // rising from the depth: starts low and pitched up, reaches the surface and levels out
    const depth = (1 - smooth(e)) * Math.max(0, level - 0.016) + this.sink;
    sw.group.position.set(px, waterY - 0.012 * S - depth + bob, pz);
    const dir = this.tmp.set(Math.sin(th), 0, -Math.cos(th));
    sw.group.rotation.set(0, 0, 0);
    sw.group.rotation.y = Math.atan2(dir.x, dir.z);
    sw.body.position.set(0, 0, 0.15 * S);
    sw.body.rotation.x = -(1 - smooth(e)) * 0.45 + sunk * 0.25 * Math.sin(t * 0.7);      // head up toward the light while rising
    sw.group.updateMatrixWorld(true);
    sw.probes();
    // wake & body foam uniforms (column-local)
    const head = sw.headWorld, feet = sw.feetWorld[0].clone().lerp(sw.feetWorld[1], 0.5);
    u.uSwimA.value.set(head.x - c.x, head.z - c.z, feet.x - c.x, feet.z - c.z);
    const atSurface = smooth(Math.min(1, e * 1.4 - 0.25)) * (1 - sunk);
    this.swimLocal.set(sw.group.position.x - c.x, sw.group.position.y - c.y, sw.group.position.z - c.z);
    this.hasSwim = e > 0.3;
    if (sunk > 0.3 && Math.random() < dt * 5) this.fx.emit(P.bubble, sw.mouthWorld.clone(), new THREE.Vector3(0, 0, 0), t, 2.2, 0.0007 + Math.random() * 0.0006, new THREE.Color(0.8, 0.95, 1));
    u.uSwimB.value.set(th, this.swimRadius, 0.35 * atSurface * (0.6 + 0.4 * Math.abs(Math.sin(t * 13))), atSurface);
    // stroke events: splashes, ripples, drips, bubbles
    const fx = this.fx;
    for (const ev of sunk < 0.4 ? sw.events : []) {
      if (atSurface < 0.3) break;
      const hand = sw.handWorld[ev.side < 0 ? 0 : 1];
      if (ev.kind === "entry") {
        this.ocean.ripple(hand.x - c.x, hand.z - c.z, t, 0.0011);
        for (let i = 0; i < 16; i++) {
          const v = new THREE.Vector3((Math.random() - 0.5) * 0.05, 0.05 + Math.random() * 0.09, (Math.random() - 0.5) * 0.05);
          fx.emit(P.droplet, new THREE.Vector3(hand.x, waterY + 0.001, hand.z), v, t, 0.6, 0.0011 + Math.random() * 0.0012, new THREE.Color(1.0, 0.95, 0.85));
        }
        for (let i = 0; i < 10; i++) {
          const v = new THREE.Vector3((Math.random() - 0.5) * 0.01, -0.004 - Math.random() * 0.01, (Math.random() - 0.5) * 0.01);
          fx.emit(P.bubble, new THREE.Vector3(hand.x, waterY - 0.004, hand.z), v, t, 1.4, 0.0008 + Math.random() * 0.0009, new THREE.Color(0.75, 0.95, 1.0));
        }
        fx.emit(P.foam, new THREE.Vector3(hand.x, waterY, hand.z), new THREE.Vector3(0, 0, 0), t, 1.4, 0.006, new THREE.Color(0.9, 0.95, 0.95));
      } else if (ev.kind === "exit") {
        for (let i = 0; i < 8; i++) {
          const v = new THREE.Vector3((Math.random() - 0.5) * 0.02, 0.02 + Math.random() * 0.03, (Math.random() - 0.5) * 0.02);
          const p0 = new THREE.Vector3(hand.x, waterY + 0.002, hand.z);
          fx.emit(P.droplet, p0, v, t, 0.8, 0.0008 + Math.random() * 0.0008, new THREE.Color(1.0, 0.95, 0.85));
        }
      } else if (ev.kind === "breath") {
        this.ocean.ripple(sw.mouthWorld.x - c.x, sw.mouthWorld.z - c.z, t, 0.0006);
      }
    }
    // exhaling between breaths: a thin stream of bubbles from the mouth
    if (atSurface > 0.3 && Math.abs(sw.breathing) < 0.2 && Math.random() < dt * 14) {
      const m = sw.mouthWorld;
      fx.emit(P.bubble, new THREE.Vector3(m.x, Math.min(m.y, waterY - 0.002), m.z), new THREE.Vector3(0, 0, 0), t, 1.2, 0.0005 + Math.random() * 0.0006, new THREE.Color(0.8, 0.95, 1.0));
    }
    // kick: white water at the heels
    if (atSurface > 0.3 && Math.random() < dt * 22) {
      const f = sw.feetWorld[Math.random() < 0.5 ? 0 : 1];
      fx.emit(P.foam, new THREE.Vector3(f.x, waterY, f.z), new THREE.Vector3((Math.random() - 0.5) * 0.004, 0, (Math.random() - 0.5) * 0.004), t, 0.9, 0.0035, new THREE.Color(0.92, 0.96, 0.96));
      if (Math.random() < 0.3) fx.emit(P.droplet, new THREE.Vector3(f.x, waterY + 0.001, f.z), new THREE.Vector3((Math.random() - 0.5) * 0.02, 0.02 + Math.random() * 0.03, (Math.random() - 0.5) * 0.02), t, 0.5, 0.0008, new THREE.Color(1, 0.96, 0.9));
    }
    // mirrored inner swimmer, upside down under her (the man who lives in me)
    const tw = this.twin;
    tw.group.visible = this.twinOn > 0.02;
    if (tw.group.visible) {
      tw.phase = sw.phase; tw.pose(0, bands.level);
      tw.group.position.set(px, waterY - 0.03 - this.twinOn * 0.008, pz);
      tw.group.rotation.set(0, sw.group.rotation.y, 0);
      tw.body.position.copy(sw.body.position);
      tw.body.rotation.set(0, 0, Math.PI);
    }
  }

  /** A drop landing on the water at a screen point (CSS px): ripple + a little spray. */
  splashAtScreen(x: number, y: number, w: number, h: number, amp = 0.0004) {
    const ndc = new THREE.Vector3((x / w) * 2 - 1, -(y / h) * 2 + 1, 0.5).unproject(this.camera);
    const o = this.camera.position, d = ndc.sub(o).normalize();
    const waterY = this.ocean.center.y + (this.ocean.uniforms.uLevel.value as number);
    if (Math.abs(d.y) < 1e-4) return;
    const k = (waterY - o.y) / d.y;
    if (k <= 0) return;
    const p = o.clone().addScaledVector(d, k);
    const lx = p.x - this.ocean.center.x, lz = p.z - this.ocean.center.z;
    const r = Math.hypot(lx, lz);
    if (r > OCEAN.R * 0.97 || r < OCEAN.islandR) return;
    this.ocean.ripple(lx, lz, this.lastT, amp);
    if (Math.random() < 0.35) {
      const v = new THREE.Vector3((Math.random() - 0.5) * 0.03, 0.03 + Math.random() * 0.04, (Math.random() - 0.5) * 0.03);
      this.fx.emit(P.droplet, new THREE.Vector3(p.x, waterY + 0.001, p.z), v, this.lastT, 0.5, 0.0008, new THREE.Color(0.9, 0.95, 1));
    }
  }

  /** Schedule a ripple where a falling particle will meet the water. */
  dropAt(at: number, x: number, z: number, amp: number) { this.dropQueue.push({ at, x, z, amp }); }

  render(t: number) {
    const { w, h } = this.pipe.bufferSize;
    const st = this.state;
    const cu = this.pipe.compMat.uniforms;
    cu.uAscii.value = st.ascii; cu.uFade.value = st.fade; cu.uExposure.value = st.exposure;
    this.ocean.frame(this.camera, this.pipe.rtScene.texture, this.pipe.rtScene.depthTexture!, w, h, t);
    const waterY = this.ocean.center.y + (this.ocean.uniforms.uLevel.value as number);
    this.fx.frame(this.camera, this.pipe.rtScene.depthTexture!, w, h, t, st.rise > 0.01 ? waterY : -10, this.ocean.center);
    this.pipe.render(this.scene, this.ocean.scene, this.fx.scene, this.camera, t);
  }

  setQuality(q: Quality) {
    this.q = q;
    this.pipe.setQuality(q);
    this.ocean.setQuality(q);
    this.lampSpot.castShadow = q.shadow > 0;
    if (q.shadow) { this.lampSpot.shadow.mapSize.set(q.shadow, q.shadow); this.lampSpot.shadow.map?.dispose(); this.lampSpot.shadow.map = null; }
  }
  get quality() { return this.q; }
  get t() { return this.lastT; }
}

function smooth(x: number) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }
function easeInOut(x: number) { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

function petalTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(32, 40, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(255,240,245,1)"); g.addColorStop(0.7, "rgba(240,190,210,0.95)"); g.addColorStop(1, "rgba(200,120,160,0)");
  x.fillStyle = g;
  x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(58, 18, 54, 50, 32, 60); x.bezierCurveTo(10, 50, 6, 18, 32, 4); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
