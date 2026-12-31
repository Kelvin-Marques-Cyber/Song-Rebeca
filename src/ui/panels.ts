/**
 * Overlays: the start screen (a tap unlocks sound), the verse reader (opened from the tv), the
 * settings sheet (narration, quality, intro replay, offline download, credits) and short notices.
 */
import type { Verse } from "../data/types";
import { BIBLE_LABEL } from "./tvscreen";
import { h, icon } from "./dom";

export class StartScreen {
  readonly el: HTMLElement;
  private btn: HTMLButtonElement;
  constructor(parent: HTMLElement, resume: string | null, onStart: () => void, extra?: HTMLElement) {
    this.btn = h("button", { class: "start-btn", type: "button" }, h("span", { class: "start-ring", "aria-hidden": "true" }), h("span", { class: "start-label" }, "Pôr o disco para tocar")) as HTMLButtonElement;
    this.el = h("div", { class: "start" },
      h("p", { class: "start-kicker" }, "um álbum em 43 canções"),
      h("h1", { class: "start-title" }, "Entre Mares"),
      this.btn,
      h("p", { class: "start-hint" }, resume ? `Continuar em “${resume}”` : "Melhor com fones de ouvido"));
    if (extra) this.el.append(extra);
    parent.append(this.el);
    this.btn.addEventListener("click", () => { this.el.classList.add("is-out"); window.setTimeout(() => this.el.remove(), 1400); onStart(); }, { once: true });
    window.setTimeout(() => this.btn.focus({ preventScroll: true }), 50);
  }
}

export class VerseReader {
  readonly el: HTMLDialogElement;
  private ref: HTMLElement;
  private text: HTMLElement;
  private why: HTMLElement;
  private listenBtn: HTMLButtonElement;
  private verse: Verse | null = null;
  onListen: (v: Verse) => void = () => {};

  constructor(parent: HTMLElement) {
    this.ref = h("p", { class: "vr-ref" });
    this.text = h("blockquote", { class: "vr-text" });
    this.why = h("p", { class: "vr-why" });
    this.listenBtn = h("button", { class: "vr-listen", type: "button" }, "Ouvir") as HTMLButtonElement;
    const close = h("button", { class: "vr-close", type: "button", "aria-label": "Fechar" }) as HTMLButtonElement;
    close.innerHTML = icon.close;
    this.el = h("dialog", { class: "verse-reader", "aria-label": "Versículo" },
      close, this.ref, this.text, this.why, h("div", { class: "vr-foot" }, h("span", { class: "vr-label" }, BIBLE_LABEL), this.listenBtn)) as HTMLDialogElement;
    parent.append(this.el);
    close.addEventListener("click", () => this.el.close());
    this.el.addEventListener("click", (e) => { if (e.target === this.el) this.el.close(); });
    this.listenBtn.addEventListener("click", () => { if (this.verse) this.onListen(this.verse); });
  }

  open(v: Verse, note?: string) {
    this.verse = v;
    this.ref.textContent = v.ref;
    this.text.textContent = v.text;
    this.why.textContent = note ?? "";
    this.why.hidden = !note;
    if (!this.el.open) this.el.showModal();
  }
}

export interface SettingsHooks {
  narration: boolean;
  quality: string;
  onNarration(on: boolean): void;
  onQuality(q: string): void;
  onIntro(): void;
  onDownload(progress: (done: number, total: number) => void): Promise<void>;
  cached(): Promise<number>;
  total: number;
  /** "Instalar como app" (it hides itself when the app is installed or the browser cannot) */
  install?: HTMLButtonElement;
}

export class Settings {
  readonly el: HTMLDialogElement;
  private dlBtn: HTMLButtonElement;
  private dlState: HTMLElement;
  constructor(parent: HTMLElement, private hk: SettingsHooks) {
    const narr = h("input", { type: "checkbox", id: "set-narr" }) as HTMLInputElement;
    narr.checked = hk.narration;
    narr.addEventListener("change", () => hk.onNarration(narr.checked));
    const qual = h("select", { id: "set-q" },
      h("option", { value: "auto" }, "Automática"), h("option", { value: "alta" }, "Alta"), h("option", { value: "media" }, "Média"), h("option", { value: "baixa" }, "Leve (celulares simples)")) as HTMLSelectElement;
    qual.value = hk.quality;
    qual.addEventListener("change", () => hk.onQuality(qual.value));
    const intro = h("button", { type: "button", class: "set-btn" }, "Rever a abertura") as HTMLButtonElement;
    intro.addEventListener("click", () => { this.el.close(); hk.onIntro(); });
    this.dlBtn = h("button", { type: "button", class: "set-btn" }, "Baixar o álbum para ouvir sem internet") as HTMLButtonElement;
    this.dlState = h("p", { class: "set-dl-state", "aria-live": "polite" });
    this.dlBtn.addEventListener("click", () => void this.download());
    const close = h("button", { class: "vr-close", type: "button", "aria-label": "Fechar" }) as HTMLButtonElement;
    close.innerHTML = icon.close;
    this.el = h("dialog", { class: "settings", "aria-label": "Ajustes" },
      close,
      h("h2", {}, "Ajustes"),
      h("label", { class: "set-row", for: "set-narr" }, h("span", {}, "Narrar os versículos (abaixa a música enquanto lê)"), narr),
      h("label", { class: "set-row", for: "set-q" }, h("span", {}, "Qualidade da imagem"), qual),
      h("div", { class: "set-row" }, intro),
      h("div", { class: "set-row set-col" }, this.dlBtn, this.dlState),
      ...(hk.install ? [h("div", { class: "set-row set-install" }, hk.install)] : []),
      h("div", { class: "set-about" },
        h("p", {}, "Músicas: Kelvin. Dedicado a Rebeca Teles."),
        h("p", {}, `Textos bíblicos: ${BIBLE_LABEL}. Cada passagem foi escolhida para a mensagem da sua canção.`),
        h("p", {}, "Letras: as oficiais, quando existiam; nas demais, transcritas do próprio áudio, sem completar o que não se entende."),
        h("p", { class: "set-keys" }, "Atalhos: espaço toca/pausa · ← → avança 5 s · N próxima · P anterior · L letra · F tela cheia"))) as HTMLDialogElement;
    parent.append(this.el);
    close.addEventListener("click", () => this.el.close());
    this.el.addEventListener("click", (e) => { if (e.target === this.el) this.el.close(); });
  }

  async open() {
    if (!this.el.open) this.el.showModal();
    const n = await this.hk.cached();
    this.dlState.textContent = n >= this.hk.total ? "Todas as faixas já estão guardadas neste aparelho." : n > 0 ? `${n} de ${this.hk.total} faixas guardadas neste aparelho.` : "";
  }

  private async download() {
    this.dlBtn.disabled = true;
    try {
      await this.hk.onDownload((d, t) => { this.dlState.textContent = `Guardando ${d} de ${t}…`; });
      this.dlState.textContent = "Pronto: o álbum inteiro toca sem internet.";
    } catch {
      this.dlState.textContent = "Não foi possível guardar tudo agora (sem conexão ou sem espaço). As faixas já guardadas continuam.";
    } finally { this.dlBtn.disabled = false; }
  }
}

export class Notice {
  readonly el: HTMLElement;
  private timer = 0;
  constructor(parent: HTMLElement) { this.el = h("div", { class: "notice", role: "status", "aria-live": "polite" }); parent.append(this.el); }
  show(text: string, ms = 4200) {
    this.el.textContent = text;
    this.el.classList.add("is-on");
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.el.classList.remove("is-on"), ms);
  }
}
