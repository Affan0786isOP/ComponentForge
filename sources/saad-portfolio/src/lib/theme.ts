// Radial reveal adapted from PULSE-2.1 src/lib/useSystemTheme.ts at 0b4160f.
import { syncFavicon } from './favicon';
import { pulseIcon } from './native-state-icons';
type Theme = 'light' | 'dark';
type RadialTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
};
type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => RadialTransition;
};
const storageKey = 'saad-portfolio-theme';

export function initThemeToggle(button: HTMLButtonElement): void {
  const root = document.documentElement;
  const doc = document as TransitionDocument;
  let desired: Theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
  let active: RadialTransition | undefined;
  let generation = 0;

  function sync(): void {
    const dark = root.dataset.theme === 'dark';
    syncFavicon(dark);
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    // Browser chrome follows the selected palette, never the OS appearance.
    const chrome = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const color = dark ? chrome?.dataset.darkColor : chrome?.dataset.lightColor;
    if (chrome && color) chrome.content = color;
    document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.setAttribute('content', dark ? 'dark' : 'light');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.querySelector('[data-theme-icon="moon"]')?.toggleAttribute('hidden', dark);
    button.querySelector('[data-theme-icon="sun"]')?.toggleAttribute('hidden', !dark);
  }
  function apply(): void {
    root.dataset.theme = desired;
    try { localStorage.setItem(storageKey, desired); } catch { /* Theme still works in this tab. */ }
    sync();
    if (!active) pulseIcon(button);
  }
  function resync(): void {
    let stored: Theme;
    try { stored = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light'; }
    catch { return; }
    if (stored === desired && root.dataset.theme === stored) return;
    ++generation;
    active?.skipTransition();
    active = undefined;
    desired = stored;
    root.dataset.theme = stored;
    sync();
  }
  sync();
  button.hidden = false;
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) resync();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) resync();
  });

  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
    if (!event.matches || !active) return;
    ++generation;
    active.skipTransition();
    active = undefined;
    apply();
  });

  button.addEventListener('click', async (event) => {
    desired = desired === 'dark' ? 'light' : 'dark';
    const id = ++generation;
    if (active) {
      active.skipTransition();
      active = undefined;
      apply();
      return;
    }
    if (event.detail === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        typeof doc.startViewTransition !== 'function') {
      apply();
      return;
    }
    const rect = button.getBoundingClientRect();
    const x = event.detail === 0 ? rect.left + rect.width / 2 : event.clientX;
    const y = event.detail === 0 ? rect.top + rect.height / 2 : event.clientY;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    let transition: RadialTransition | undefined;
    try {
      transition = doc.startViewTransition(() => {
        if (id === generation) apply();
      });
      active = transition;
      // Attach rejection handling immediately, including interrupted transitions.
      const finished = transition.finished.catch(() => {});
      await transition.ready;
      if (id !== generation) return;
      root.animate({
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
      }, {
        duration: 900,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)',
      });
      await finished;
      if (id === generation) pulseIcon(button);
    } catch {
      transition?.skipTransition();
      if (id === generation) apply();
    } finally {
      if (id === generation) active = undefined;
    }
  });
}
