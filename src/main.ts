/**
 * Entry point. For now: the scene and a demonstration timeline of the transformation
 * (lamp → needle → spin → glints → water → ocean column → swimmer). `?t=40` jumps ahead,
 * `?q=baixa|media|alta` forces a quality tier.
 */
import * as THREE from "three";
import "./styles.css";
import { detectTier, FrameGovernor, TIERS } from "./quality";
import { World, type Bands } from "./scene/world";

const canvas = document.getElementById("stage") as HTMLCanvasElement;
const params = new URLSearchParams(location.search);

const probe = document.createElement("canvas").getContext("webgl2");
const tierName = (params.get("q") as keyof typeof TIERS) || detectTier(probe);
const q = TIERS[tierName] ?? TIERS.media;

// tv picture: a canvas the tv shader samples
const tvCanvas = document.createElement("canvas");
tvCanvas.width = 640; tvCanvas.height = 480;
const tvTex = new THREE.CanvasTexture(tvCanvas);
tvTex.colorSpace = THREE.SRGBColorSpace;
function drawTv(text: string, ref: string) {
  const x = tvCanvas.getContext("2d")!;
  const g = x.createRadialGradient(320, 240, 40, 320, 240, 420);
  g.addColorStop(0, "#1c2a2c"); g.addColorStop(1, "#070b0c");
  x.fillStyle = g; x.fillRect(0, 0, 640, 480);
  x.fillStyle = "#e9dcb8"; x.textAlign = "center";
  x.font = "34px 'VT323', monospace";
  const words = text.split(" "); let line = ""; let y = 170;
  for (const w of words) {
    if (x.measureText(line + w).width > 520) { x.fillText(line.trim(), 320, y); y += 40; line = ""; }
    line += w + " ";
  }
  x.fillText(line.trim(), 320, y);
  x.fillStyle = "#c9a45a"; x.font = "28px 'VT323', monospace";
  x.fillText(ref, 320, y + 64);
  tvTex.needsUpdate = true;
}
drawTv("Ele tornará a apiedar-se de nós; sujeitará as nossas iniquidades, e tu lançarás todos os seus pecados nas profundezas do mar.", "Miquéias 7:19");

const world = new World(canvas, q, tvTex);
const ctl = { demo: true, t: 0 };
Object.assign(window as object, { __em: world, __ctl: ctl });

const gov = new FrameGovernor();
let needResize = true;
function resize() {
  needResize = false;
  world.resize(window.innerWidth, window.innerHeight, gov.scale);
}
window.addEventListener("resize", () => { needResize = true; });
resize();

// ---- demonstration timeline (replaced by the intro director)
const st = world.state;
const ramp = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
function demo(t: number) {
  st.fade = ramp(t, 0, 2.5);
  st.lamp = 0.15 + 0.85 * ramp(t, 0.5, 3.5);
  st.tv = t > 2 ? 1 : 0;
  st.arm = ramp(t, 3, 6);
  st.motor = t > 4;
  st.glint = ramp(t, 7, 10) * (1 - 0.6 * ramp(t, 16, 20));
  st.liquid = ramp(t, 11, 16);
  st.portal = ramp(t, 14, 19);
  st.rise = ramp(t, 18, 27);
  st.swimmer = ramp(t, 26, 33);
  st.grooveR = 0.146;
}

const bands: Bands = { level: 0, bass: 0, mid: 0, high: 0, beat: 0 };
let last = performance.now();
let t = Number(params.get("t") ?? 0);
let running = true;
document.addEventListener("visibilitychange", () => { running = !document.hidden; last = performance.now(); if (running) requestAnimationFrame(frame); });

function frame(now: number) {
  if (!running) return;
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (needResize) resize();               // before drawing, never between draw and present
  t += dt;
  ctl.t = t;
  if (ctl.demo) demo(t);
  // a gentle fake pulse until the player is wired
  bands.level = 0.35 + 0.15 * Math.sin(t * 2.1);
  bands.bass = 0.3 + 0.3 * Math.max(0, Math.sin(t * 4.2));
  bands.high = 0.2;
  world.update(t, dt, bands);
  world.render(t);
  if (gov.sample(dt)) needResize = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
