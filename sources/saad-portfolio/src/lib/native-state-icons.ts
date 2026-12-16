// State changes come from successful native actions, not animation timers.
// Timers only clear short-lived visual feedback and never infer success.
const pulses = new WeakMap<HTMLElement, number>();

export function pulseIcon(control: HTMLElement): void {
  const previous = pulses.get(control);
  if (previous !== undefined) window.clearTimeout(previous);
  control.removeAttribute('data-icon-motion');
  // Restart a finite CSS animation on rapid repeated interactions.
  void control.getBoundingClientRect();
  control.setAttribute('data-icon-motion', '');
  pulses.set(control, window.setTimeout(() => {
    control.removeAttribute('data-icon-motion');
    pulses.delete(control);
  }, 260));
}

export function initDownloadFeedback(): void {
  const status = document.querySelector<HTMLElement>('[data-download-status]');
  const timers = new WeakMap<HTMLAnchorElement, number>();
  const mark = (link: HTMLAnchorElement) => {
    const previous = timers.get(link);
    if (previous !== undefined) window.clearTimeout(previous);
    link.removeAttribute('data-action-state');
    void link.getBoundingClientRect();
    link.dataset.actionState = 'initiated';
    timers.set(link, window.setTimeout(() => {
      delete link.dataset.actionState;
      timers.delete(link);
    }, 1200));
  };
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-download-feedback]')) {
    link.addEventListener('click', event => {
      // The desktop Save contact handler prevents the initial download; only
      // the explicit confirmation or a native mobile download gets feedback.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      mark(link);
      if (link.hasAttribute('data-confirm-download')) {
        const save = document.querySelector<HTMLAnchorElement>('[data-save-contact]');
        if (save) mark(save);
      }
      if (status) status.textContent = link.dataset.downloadFeedback === 'cv'
        ? 'CV download initiated.' : 'Contact download initiated.';
    });
  }
}
