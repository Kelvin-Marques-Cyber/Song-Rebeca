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
}

export const TIERS: Record<Quality["name"], Quality> = {
  alta: { name: "alta", dprMax: 2, msaa: 4, shadow: 2048, bloom: true, waterSteps: 14, shafts: 6, particles: 6000, dust: 900, books: 520 },
  media: { name: "media", dprMax: 1.5, msaa: 2, shadow: 1024, bloom: true, waterSteps: 10, shafts: 4, particles: 3500, dust: 500, books: 380 },
  baixa: { name: "baixa", dprMax: 1, msaa: 0, shadow: 512, bloom: true, waterSteps: 7, shafts: 2, particles: 1800, dust: 220, books: 240 },
};

export function detectTier(gl: WebGLRenderingContext | WebGL2RenderingContext | null): Quality["name"] {
  const saved = localStorage.getItem("em.quality");
  if (saved === "alta" || saved === "media" || saved === "baixa") return saved;
  if (!gl) return "baixa";
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
  const ext = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
  const cores = navigator.hardwareConcurrency || 4;
  const weak = /Mali-G5|Mali-T|Adreno \(TM\) [3-5]|PowerVR|SwiftShader|llvmpipe|Intel.*HD Graphics [2-5]/i.test(gpu);
  if (mobile) return weak || cores <= 4 ? "baixa" : "media";
  if (weak || /Intel/i.test(gpu)) return "media";
  return "alta";
}

/** Tracks frame time and proposes render-scale changes. */
export class FrameGovernor {
  private acc = 0; private n = 0; private t = 0;
  scale = 1;
  constructor(private min = 0.55, private max = 1) {}
  /** Returns true when the scale changed. */
  sample(dt: number): boolean {
    if (dt > 1.0) return false;  // tab switch (a slow device still counts: 0.3 s frames must lower the scale)
    this.acc += dt; this.n++; this.t += dt;
    if (this.t < 3) return false;           // judge over 3 s: no see-saw
    const avg = this.acc / this.n;
    this.acc = 0; this.n = 0; this.t = 0;
    const old = this.scale;
    if (avg > 1 / 40) this.scale = Math.max(this.min, this.scale - 0.12);
    else if (avg > 1 / 52) this.scale = Math.max(this.min, this.scale - 0.05);
    else if (avg < 1 / 58 && this.scale < this.max) this.scale = Math.min(this.max, this.scale + 0.04);
    return Math.abs(old - this.scale) > 1e-3;
  }
}
