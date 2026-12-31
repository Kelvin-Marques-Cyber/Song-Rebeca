/**
 * "Instalar como app". Chrome, Edge and Samsung Internet on Android (and Chrome/Edge on a computer)
 * hand the page a `beforeinstallprompt` event: the button replays it and the browser installs the
 * app. iPhone and iPad browsers (Safari, Chrome, Edge… all WebKit) never offer that event: there the
 * button shows the two taps of Share → "Adicionar à Tela de Início". Hidden once the app is installed.
 */
import { h } from "./dom";
import { isApple } from "../quality";

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

// The event can fire before the interface exists: listen from the moment this module loads.
let deferred: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e as InstallPromptEvent; changed(); });
// installed from this browser: its tab is still a tab, so remember it (no button there any more)
window.addEventListener("appinstalled", () => { deferred = null; try { localStorage.setItem("em.installed", "1"); } catch { /* private mode */ } changed(); });

/** Running from the home screen / as an installed app. */
export function isInstalled(): boolean {
  return matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)").matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

type Way = "prompt" | "ios" | "menu" | null;

/** How this browser installs the app, or null when it is installed already. */
function way(): Way {
  if (isInstalled()) return null;
  if (deferred) return "prompt";                       // offered again: it was uninstalled
  if (localStorage.getItem("em.installed") === "1") return null;
  if (isApple()) return "ios";
  // Firefox on Android and others: the browser menu has "Instalar" / "Adicionar à tela inicial"
  return /Android/i.test(navigator.userAgent) ? "menu" : null;
}

const SHARE = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>`;
const ADD = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`;
const MENU = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>`;

export class Installer {
  private sheet: HTMLDialogElement | null = null;
  constructor(private parent: HTMLElement) {}

  /** A button that installs the app; it hides itself whenever installing is not possible. */
  button(cls: string, label = "Instalar como app"): HTMLButtonElement {
    const b = h("button", { type: "button", class: cls }, label) as HTMLButtonElement;
    const sync = () => { b.hidden = way() === null; };
    sync(); listeners.add(sync);
    b.addEventListener("click", () => void this.install());
    return b;
  }

  async install() {
    const w = way();
    if (w === "prompt" && deferred) {
      const e = deferred; deferred = null;
      await e.prompt();
      const { outcome } = await e.userChoice.catch(() => ({ outcome: "dismissed" as const }));
      if (outcome === "dismissed") deferred = e;  // Chrome lets it be asked again later
      changed();
    } else if (w === "ios" || w === "menu") this.steps(w);
  }

  /** The taps for browsers that cannot install on their own. */
  private steps(w: "ios" | "menu") {
    this.sheet?.remove();
    const chromeIOS = /CriOS|EdgiOS|FxiOS/.test(navigator.userAgent);
    const where = chromeIOS ? "no alto da tela, ao lado do endereço" : "na barra de baixo do Safari";
    const step = (n: number, svg: string, text: string) => {
      const li = h("li", { class: "inst-step" }, h("span", { class: "inst-n" }, String(n)), h("span", { class: "inst-ico" }), h("span", {}, text));
      (li.querySelector(".inst-ico") as HTMLElement).innerHTML = svg;
      return li;
    };
    const list = w === "ios"
      ? [step(1, SHARE, `Toque em Compartilhar, ${where}.`), step(2, ADD, "Escolha “Adicionar à Tela de Início”."), step(3, ADD, "Toque em “Adicionar”. O Entre Mares aparece entre os seus apps.")]
      : [step(1, MENU, "Abra o menu do navegador (os três pontos)."), step(2, ADD, "Escolha “Instalar app” ou “Adicionar à tela inicial”.")];
    const close = h("button", { class: "vr-close", type: "button", "aria-label": "Fechar" }) as HTMLButtonElement;
    close.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`;
    const d = h("dialog", { class: "settings install-sheet", "aria-label": "Instalar como app" },
      close,
      h("h2", {}, "Instalar como app"),
      h("p", { class: "inst-lead" }, "Fica na tela inicial, abre em tela cheia e, com o álbum guardado, toca sem internet."),
      h("ol", { class: "inst-steps" }, ...list)) as HTMLDialogElement;
    close.addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => d.remove());
    this.parent.append(d);
    this.sheet = d;
    d.showModal();
  }
}
