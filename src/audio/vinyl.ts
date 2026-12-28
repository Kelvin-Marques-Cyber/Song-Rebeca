/**
 * The sound of the record itself, synthesised: surface hiss, random crackles and pops, and the
 * soft thump of the needle meeting the groove. Plays under the music, loudest in the intro.
 */
export class VinylNoise {
  private out: GainNode;
  private hiss: GainNode;
  private running = false;
  private timer = 0;

  constructor(private ctx: AudioContext) {
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(ctx.destination);
    // filtered noise loop: the surface of an old record
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < len; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 0.9 + (Math.random() * 2 - 1) * 0.02; }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2400; bp.Q.value = 0.5;
    this.hiss = ctx.createGain(); this.hiss.gain.value = 0.18;
    src.connect(bp); bp.connect(this.hiss); this.hiss.connect(this.out);
    src.start();
  }

  /** Overall level, 0..1, with a gentle ramp. */
  level(v: number, ramp = 0.8) {
    this.out.gain.setTargetAtTime(v * 0.55, this.ctx.currentTime, ramp / 3);
    if (v > 0 && !this.running) { this.running = true; this.tick(); }
    if (v === 0) { this.running = false; clearTimeout(this.timer); }
  }

  /** The needle drops into the lead-in groove. */
  drop() {
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.4);
    for (let i = 0; i < 5; i++) this.pop(t + 0.02 + Math.random() * 0.25, 0.5);
  }

  private pop(at: number, amp: number) {
    const ctx = this.ctx;
    const n = Math.floor(ctx.sampleRate * (0.002 + Math.random() * 0.006));
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 900 + Math.random() * 2500;
    const g = ctx.createGain(); g.gain.value = amp * (0.3 + Math.random() * 0.7);
    s.connect(hp); hp.connect(g); g.connect(this.out);
    s.start(at);
  }

  private tick() {
    if (!this.running) return;
    const t = this.ctx.currentTime;
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) this.pop(t + Math.random() * 0.2, Math.random() < 0.08 ? 0.9 : 0.25);
    this.timer = window.setTimeout(() => this.tick(), 90 + Math.random() * 260);
  }
}
