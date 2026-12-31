/**
 * Adaptive graphics quality. A tier is picked from the device, then the render scale follows the
 * measured frame time (down quickly when frames are slow, up slowly when there is headroom).
 */
export interface Quality {
  name: "alta" | "media" | "baixa";
  dprMax: number;
  msaa: number;
  shadow: number;          // shadow map size, 0 = off
  bloom: boolean;
  waterSteps: number;      // ray-march steps for the wave surface
  shafts: number;          // light-shaft samples inside the water
  particles: number;       // particle pool size
  dust: number;            // dust motes in the lamp beam
  books: number;
  pixels: number;          // most internal pixels per buffer (phones and tablets run out of memory past it)
}

export const TIERS: Record<Quality["name"], Quality> = {
  alta: { name: "alta", dprMax: 2, msaa: 4, shadow: 2048, bloom: true, waterSteps: 14, shafts: 6, particles: 6000, dust: 900, books: 520, pixels: 8.3e6 },
  media: { name: "media", dprMax: 1.5, msaa: 2, shadow: 1024, bloom: true, waterSteps: 10, shafts: 4, particles: 3500, dust: 500, books: 380, pixels: 8.3e6 },
  baixa: { name: "baixa", dprMax: 1, msaa: 0, shadow: 512, bloom: true, waterSteps: 7, shafts: 2, particles: 1800, dust: 220, books: 240, pixels: 8.3e6 },
};

/** Phones and tablets have 2-3 device pixels per CSS pixel: drawn at 1, the scene looks blurred. */
export const isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
/** iPhone, iPad (iPadOS says "Macintosh") and every browser on them, Chrome included, run on WebKit and Metal. */
export const isApple = () => /iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/**
 * The tier as this device should run it. On a phone the scene is drawn at up to 2 device pixels per
 * CSS pixel (sharp on a 3x screen) within a memory budget, and without MSAA: the denser grid already
 * smooths the edges, and Safari's multisampled targets with a depth texture are unreliable.
 */
export function forDevice(q: Quality): Quality {
  if (!isMobile()) return q;
  return { ...q, dprMax: q.name === "baixa" ? 1.5 : 2, msaa: 0, pixels: 2.1e6 };
}

export function detectTier(gl: WebGLRenderingContext | WebGL2RenderingContext | null): Quality["name"] {
  const saved = localStorage.getItem("em.quality");
  if (saved === "alta" || saved === "media" || saved === "baixa") return saved;
  if (!gl) return "baixa";
  const mobile = isMobile();
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
  const cores = navigator.hardwareConcurrency || 4;
  const weak = /Mali-G5|Mali-T|Adreno \(TM\) [3-5]|PowerVR|SwiftShader|llvmpipe|Intel.*HD Graphics [2-5]/i.test(gpu);
  // Apple GPUs are strong, and Safari reports neither the GPU nor the real core count
  if (mobile && isApple()) return "media";
  if (mobile) return weak || cores <= 4 ? "baixa" : "media";
  if (weak || /Intel/i.test(gpu)) return "media";
  return "alta";
}

/**
 * Tracks frame time and proposes render-scale changes. A drop that does not make frames faster is
 * undone, and the scale stays there from then on: the browser is holding the frame rate (an iPhone
 * in Low Power Mode runs at 30 Hz), not the GPU, so fewer pixels would only blur the picture.
 */
export class FrameGovernor {
  private acc = 0; private n = 0; private t = 0;
  private judge: { avg: number; scale: number } | null = null;
  scale = 1;
  constructor(private min = 0.55, private max = 1) {}
  /** Returns true when the scale changed. */
  sample(dt: number): boolean {
    if (dt > 1.0) return false;  // tab switch (a slow device still counts: 0.3 s frames must lower the scale)
    this.acc += dt; this.n++; this.t += dt;
    if (this.t < 3) return false;           // judge over 3 s: no see-saw
    const avg = this.acc / this.n;
    this.acc = 0; this.n = 0; this.t = 0;
    if (this.judge) {
      const j = this.judge; this.judge = null;
      if (avg > j.avg * 0.92) {               // no faster with fewer pixels: undo, and never try lower
        this.min = j.scale; this.scale = j.scale;
        return true;
      }
    }
    const old = this.scale;
    if (avg > 1 / 40) this.scale = Math.max(this.min, this.scale - 0.12);
    else if (avg > 1 / 52) this.scale = Math.max(this.min, this.scale - 0.05);
    else if (avg < 1 / 58 && this.scale < this.max) this.scale = Math.min(this.max, this.scale + 0.04);
    if (this.scale < old - 1e-3) this.judge = { avg, scale: old };
    return Math.abs(old - this.scale) > 1e-3;
  }
}
