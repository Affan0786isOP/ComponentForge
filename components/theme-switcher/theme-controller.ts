// Derived from Saad-Portfolio@cb6123eef83ece608fff6742f87d9faba01712c1,
// whose radial reveal was adapted from PULSE-2.1@0b4160f.
import { syncAdaptiveFavicon } from './adaptive-favicon';

export type Theme = 'light' | 'dark';
export type ThemeOrigin = { x: number; y: number };
export interface ThemeOptions {
  duration?: number;
  easing?: string;
  animate?: boolean;
  animateIcon?: boolean;
}
export interface ThemeController {
  getTheme(): Theme;
  setTheme(theme: Theme, origin?: ThemeOrigin): Promise<void>;
  bindToggle(button: HTMLButtonElement): () => void;
  destroy(): void;
}
type Transition = {
  ready: Promise<void>;
  finished: Promise<void>;
  updateCallbackDone?: Promise<void>;
  skipTransition(): void;
};
type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => Transition;
};
const instances = new WeakMap<Document, ThemeController>();
const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

export function createThemeController(options: ThemeOptions = {}): ThemeController {
  const doc = document as TransitionDocument;
  if (instances.has(doc)) throw new Error('ComponentForge: use one theme controller per document.');
  const win = window;
  const root = doc.documentElement;
  const storageKey = root.dataset.cfThemeStorage || 'componentforge-theme';
  const defaultTheme: Theme = root.dataset.cfThemeDefault === 'dark' ? 'dark' : 'light';
  const darkClass = root.dataset.cfThemeDarkClass?.trim();
  const favicon = root.dataset.cfThemeFavicon !== 'false';
  const chrome = root.dataset.cfThemeChrome !== 'false';
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = Number.isFinite(options.duration) ? Math.max(0, options.duration!) : 900;
  const easing = options.easing || 'cubic-bezier(0.22, 1, 0.36, 1)';
  const listeners = new AbortController();
  const buttons = new Map<HTMLButtonElement, () => void>();
  const pulses = new Map<HTMLButtonElement, Animation>();
  let active: Transition | undefined;
  let reveal: Animation | undefined;
  let generation = 0;
  let destroyed = false;

  function storedTheme(): Theme | undefined {
    try {
      const value = win.localStorage.getItem(storageKey);
      return isTheme(value) ? value : defaultTheme;
    } catch { return undefined; }
  }
  let desired = storedTheme() ?? (isTheme(root.dataset.theme) ? root.dataset.theme : defaultTheme);

  function syncButton(button: HTMLButtonElement): void {
    const dark = root.dataset.theme === 'dark';
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.querySelector('[data-theme-icon="moon"]')?.toggleAttribute('hidden', dark);
    button.querySelector('[data-theme-icon="sun"]')?.toggleAttribute('hidden', !dark);
  }
  function apply(theme: Theme, persist: boolean): void {
    root.dataset.theme = theme;
    if (darkClass && !/\s/.test(darkClass)) root.classList.toggle(darkClass, theme === 'dark');
    if (chrome) {
      const meta = doc.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      const color = theme === 'dark' ? meta?.dataset.darkColor : meta?.dataset.lightColor;
      if (meta && color) meta.content = color;
      doc.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.setAttribute('content', theme);
    }
    if (favicon) syncAdaptiveFavicon(doc, theme);
    if (persist) {
      try { win.localStorage.setItem(storageKey, theme); } catch { /* In-memory state still works. */ }
    }
    buttons.forEach((_cleanup, button) => syncButton(button));
  }
  function cancelPulses(): void {
    pulses.forEach(animation => animation.cancel());
    pulses.clear();
  }
  function pulse(): void {
    cancelPulses();
    if (options.animateIcon === false || motion.matches) return;
    buttons.forEach((_cleanup, button) => {
      const icon = button.querySelector<HTMLElement | SVGElement>('[data-theme-icon]:not([hidden])');
      if (!icon || typeof icon.animate !== 'function') return;
      const animation = icon.animate([
        { opacity: 0.65, transform: 'scale(.88) rotate(-12deg)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 220, easing: 'ease-out' });
      pulses.set(button, animation);
      void animation.finished.then(
        () => { if (pulses.get(button) === animation) pulses.delete(button); },
        () => { if (pulses.get(button) === animation) pulses.delete(button); },
      );
    });
  }
  function cancelTransition(): void {
    try { active?.skipTransition(); } catch { /* A completed transition is harmless. */ }
    reveal?.cancel();
    active = undefined;
    reveal = undefined;
    delete root.dataset.cfThemeTransition;
  }
  function resync(): void {
    const stored = storedTheme();
    if (!stored || (stored === desired && root.dataset.theme === stored)) return;
    ++generation;
    cancelTransition();
    cancelPulses();
    desired = stored;
    apply(stored, false);
  }
  async function setTheme(theme: Theme, origin?: ThemeOrigin): Promise<void> {
    if (destroyed || !isTheme(theme) || (theme === desired && root.dataset.theme === theme)) return;
    desired = theme;
    const id = ++generation;
    const interrupted = !!active;
    cancelTransition();
    cancelPulses();
    const immediate = interrupted || !origin || !Number.isFinite(origin.x) || !Number.isFinite(origin.y) ||
      options.animate === false || duration === 0 || motion.matches ||
      typeof doc.startViewTransition !== 'function' || typeof root.animate !== 'function' ||
      doc.visibilityState === 'hidden';
    if (immediate) {
      apply(theme, true);
      pulse();
      return;
    }
    const x = Math.min(win.innerWidth, Math.max(0, origin.x));
    const y = Math.min(win.innerHeight, Math.max(0, origin.y));
    const radius = Math.hypot(Math.max(x, win.innerWidth - x), Math.max(y, win.innerHeight - y));
    root.dataset.cfThemeTransition = '';
    try {
      const transition = doc.startViewTransition(() => {
        if (id === generation && !destroyed) apply(theme, true);
      });
      active = transition;
      // Observe all rejecting promises before awaiting any of them.
      const finished = transition.finished.catch(() => {});
      void transition.updateCallbackDone?.catch(() => {});
      await transition.ready;
      if (id !== generation || destroyed) return;
      reveal = root.animate({
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
      }, { duration, easing, pseudoElement: '::view-transition-new(root)' });
      await finished;
      if (id === generation && !destroyed) pulse();
    } catch {
      if (id === generation && !destroyed) {
        cancelTransition();
        apply(theme, true);
        pulse();
      }
    } finally {
      if (id === generation) cancelTransition();
    }
  }

  const controller: ThemeController = {
    getTheme: () => desired,
    setTheme,
    bindToggle(button) {
      if (destroyed) throw new Error('ComponentForge: theme controller was destroyed.');
      if (button.ownerDocument !== doc || buttons.has(button)) throw new Error('ComponentForge: invalid or already bound theme toggle.');
      const click = (event: MouseEvent) => {
        void setTheme(desired === 'dark' ? 'light' : 'dark', event.detail > 0
          ? { x: event.clientX, y: event.clientY } : undefined);
      };
      const cleanup = () => {
        if (buttons.get(button) !== cleanup) return;
        button.removeEventListener('click', click);
        pulses.get(button)?.cancel();
        pulses.delete(button);
        buttons.delete(button);
        button.hidden = true;
      };
      buttons.set(button, cleanup);
      syncButton(button);
      button.addEventListener('click', click);
      button.hidden = false;
      return cleanup;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ++generation;
      cancelTransition();
      cancelPulses();
      listeners.abort();
      buttons.forEach(cleanup => cleanup());
      instances.delete(doc);
    },
  };
  apply(desired, false);
  win.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) resync();
  }, { signal: listeners.signal });
  win.addEventListener('pageshow', event => {
    if (event.persisted) resync();
  }, { signal: listeners.signal });
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    cancelPulses();
    if (!active) return;
    ++generation;
    cancelTransition();
    apply(desired, true);
  }, { signal: listeners.signal });
  instances.set(doc, controller);
  return controller;
}
