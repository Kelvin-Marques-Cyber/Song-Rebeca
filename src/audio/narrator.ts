/**
 * Optional pt-BR narration of the verses. Uses a pre-recorded file when the build shipped one
 * (narration/NN-k.m4a), otherwise the browser's own Portuguese voice. The music is ducked while
 * the verse is read. Off by default: the songs speak first.
 */
import type { Player } from "./player";
import type { Verse } from "../data/types";

const LS = "em.narration";

export class Narrator {
  enabled = localStorage.getItem(LS) === "1";
  private voice: SpeechSynthesisVoice | null = null;
  private el = new Audio();
  speaking = false;

  constructor(private player: Player, private base: string) {
    if ("speechSynthesis" in window) {
      const pick = () => {
        const vs = speechSynthesis.getVoices();
        this.voice = vs.find((v) => v.lang === "pt-BR" && /natural|neural|google/i.test(v.name)) ?? vs.find((v) => v.lang === "pt-BR") ?? vs.find((v) => v.lang.startsWith("pt")) ?? null;
      };
      pick();
      speechSynthesis.addEventListener?.("voiceschanged", pick);
    }
    this.el.addEventListener("ended", () => this.stopDuck());
    this.el.addEventListener("error", () => this.stopDuck());
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    localStorage.setItem(LS, on ? "1" : "0");
    if (!on) this.stop();
  }

  /** Read a verse aloud (reference first, then the text). */
  async read(v: Verse, file?: string) {
    this.stop();
    this.speaking = true;
    this.player.duck(true);
    if (file) {
      this.el.src = this.base + file;
      try { await this.el.play(); return; } catch { /* fall back to the synthetic voice */ }
    }
    if (!("speechSynthesis" in window)) { this.stopDuck(); return; }
    const u = new SpeechSynthesisUtterance(`${v.ref.replace(":", ", versículo ")}. ${v.text}`);
    u.lang = "pt-BR"; u.rate = 0.92; u.pitch = 0.95;
    if (this.voice) u.voice = this.voice;
    u.onend = () => this.stopDuck();
    u.onerror = () => this.stopDuck();
    speechSynthesis.speak(u);
  }

  stop() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    this.el.pause();
    this.stopDuck();
  }

  private stopDuck() {
    if (!this.speaking) return;
    this.speaking = false;
    this.player.duck(false);
  }
}
