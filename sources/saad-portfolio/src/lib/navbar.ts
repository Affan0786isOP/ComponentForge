// Adapted from The Home Studio SiteHeader and resizable-navbar at 0ed11ab.
// Keep one semantic sticky header; the expanded, linked baseline works without JS.
import { initNavbarGlass } from './navbar-glass';

export function initNavbar(): void {
  const header = document.querySelector<HTMLElement>('[data-resizable-navbar]');
  if (!header) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 48rem)');
  const trigger = document.querySelector<HTMLButtonElement>('#menu-toggle');
  const closeButton = document.querySelector<HTMLButtonElement>('#menu-close');
  const drawer = document.querySelector<HTMLDialogElement>('#mobile-navigation-drawer');

  const homeTitle = root.dataset.homeWordmark !== undefined
    ? document.querySelector<HTMLElement>('#profile-title') : null;

  function syncHomeWordmark(): void {
    if (!homeTitle) return;
    // Use the current transformed edge, not the nominal compact threshold.
    const title = homeTitle.getBoundingClientRect();
    // Desktop hands off at 40% coverage; retain the original mobile threshold.
    const handoffEdge = desktop.matches ? title.top + title.height * 0.4 : title.bottom;
    const visible = scrollY > 0 && handoffEdge <= header!.getBoundingClientRect().bottom;
    const next = visible ? 'visible' : 'hidden';
    if (root.dataset.homeWordmark !== next) root.dataset.homeWordmark = next;
  }
  function syncCompact(): void {
    const next = String(!reduced.matches && scrollY > 40);
    if (header!.dataset.navbarCompact !== next) header!.dataset.navbarCompact = next;
    syncHomeWordmark();
  }
  function syncClearance(): void {
    // Reserve the compact header's 10px lift plus an 8px focus/anchor margin.
    root.style.setProperty('--navbar-clearance', (header!.offsetHeight + 18) + 'px');
    root.style.setProperty('--navbar-height', header!.offsetHeight + 'px');
    syncHomeWordmark();
  }
  function syncActive(): void {
    const current = location.pathname.replace(/\/?$/, '/');
    for (const link of document.querySelectorAll<HTMLAnchorElement>('.desktop-nav a, .mobile-drawer nav a')) {
      const active = link.pathname.replace(/\/?$/, '/') === current;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  syncCompact();
  syncClearance();
  syncActive();
  window.addEventListener('scroll', syncCompact, { passive: true });
  window.addEventListener('pageshow', () => { syncCompact(); syncClearance(); syncActive(); });
  // Native cross-document snapshots already interpolate the live header's
  // bounds. Carry only the surface styling that the UA does not interpolate
  // (corner radius and outer shadow), not a second copy of the navbar.
  const routeSurfaceKey = 'portfolio-navbar-route-surface';
  type RouteTransition = { types?: Set<string>; ready: Promise<void>; finished: Promise<void> };
  type RouteEvent = Event & {
    viewTransition?: RouteTransition;
    activation?: { entry?: { url?: string | null } | null };
  };
  function surface() {
    const style = getComputedStyle(header!);
    return {
      radius: style.borderTopLeftRadius,
      // The snapshots already contain the inset rim. Recreate only the outer
      // shadow outside the clipped, interpolating surface.
      shadow: style.boxShadow.split(/,(?![^(]*\))/).filter(part => !/\binset\b/.test(part)).join(',').trim() || 'none',
    };
  }
  window.addEventListener('pageswap', raw => {
    const event = raw as RouteEvent;
    const destination = event.activation?.entry?.url;
    if (!event.viewTransition?.types?.has('portfolio-navigation') || !destination || reduced.matches) return;
    try {
      if (new URL(destination).origin !== location.origin) return;
      sessionStorage.setItem(routeSurfaceKey, JSON.stringify({ destination, ...surface() }));
    } catch { /* Native geometry still works if storage is unavailable. */ }
  });
  window.addEventListener('pagereveal', raw => {
    const transition = (raw as RouteEvent).viewTransition;
    if (!transition?.types?.has('portfolio-navigation') || reduced.matches) return;
    // Commit the real restored scroll state before capture, and keep the
    // ordinary 850ms spring disabled until the shared route motion finishes.
    root.dataset.routeCapture = '';
    delete root.dataset.homeWordmarkMotion;
    syncCompact();
    syncClearance();
    syncActive();
    try {
      const saved = sessionStorage.getItem(routeSurfaceKey);
      sessionStorage.removeItem(routeSurfaceKey);
      const from = saved ? JSON.parse(saved) as { destination: string; radius: string; shadow: string } : null;
      if (from?.destination === location.href &&
          CSS.supports('border-radius', from.radius) && CSS.supports('box-shadow', from.shadow)) {
        const to = surface();
        root.style.setProperty('--route-navbar-from-radius', from.radius);
        root.style.setProperty('--route-navbar-to-radius', to.radius);
        root.style.setProperty('--route-navbar-from-shadow', from.shadow);
        root.style.setProperty('--route-navbar-to-shadow', to.shadow);
        root.dataset.routeSurface = '';
      }
    } catch { /* Storage is optional; the UA still animates the captured boxes. */ }
    const release = () => {
      delete root.dataset.routeCapture;
      delete root.dataset.routeSurface;
      for (const name of ['from-radius', 'to-radius', 'from-shadow', 'to-shadow']) {
        root.style.removeProperty('--route-navbar-' + name);
      }
      syncCompact();
      syncClearance();
    };
    void transition.ready.catch(() => {});
    void transition.finished.then(release, release);
  });
  window.addEventListener('pageshow', () => { delete root.dataset.routeDeparture; });
  window.addEventListener('hashchange', syncActive);
  window.addEventListener('resize', syncClearance, { passive: true });
  reduced.addEventListener('change', syncCompact);
  if (typeof ResizeObserver === 'function') {
    const geometry = new ResizeObserver(syncClearance);
    geometry.observe(header);
    if (homeTitle) geometry.observe(homeTitle);
  }
  if (homeTitle) {
    const enableMotion = () => {
      if (!root.hasAttribute('data-home-wordmark-motion')) root.dataset.homeWordmarkMotion = '';
    };
    // Native scroll restoration in a new document (or a BFCache return) is immediate.
    window.addEventListener('wheel', enableMotion, { passive: true });
    window.addEventListener('touchmove', enableMotion, { passive: true });
    // A drag on the custom desktop Journey Thread is deliberate scrolling too.
    document.querySelector('[data-page-scrollbar]')?.addEventListener('pointerdown', () => { if (desktop.matches) enableMotion(); });
    window.addEventListener('keydown', event => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) enableMotion();
    });
    window.addEventListener('pagehide', () => { delete root.dataset.homeWordmarkMotion; });
    desktop.addEventListener('change', syncClearance);
    homeTitle.addEventListener('animationend', syncHomeWordmark);
    // The sticky bar moves by 10px while compacting. If scrolling stops mid-
    // transition, keep tracking its actual edge until that transform settles.
    let edgeFrame = 0;
    const updateMovingEdge = () => {
      syncHomeWordmark();
      edgeFrame = requestAnimationFrame(updateMovingEdge);
    };
    const followsEdge = (event: TransitionEvent) => event.target === header && event.propertyName === 'transform';
    header.addEventListener('transitionrun', event => {
      if (!followsEdge(event) || edgeFrame) return;
      edgeFrame = requestAnimationFrame(updateMovingEdge);
    });
    const stopTrackingEdge = (event: TransitionEvent) => {
      if (!followsEdge(event)) return;
      cancelAnimationFrame(edgeFrame);
      edgeFrame = 0;
      syncHomeWordmark();
    };
    header.addEventListener('transitionend', stopTrackingEdge);
    header.addEventListener('transitioncancel', stopTrackingEdge);
    window.addEventListener('pagehide', () => { cancelAnimationFrame(edgeFrame); edgeFrame = 0; });
  }
  initNavbarGlass(header);

  // If a browser's normal keyboard scroll leaves a focused control under the sticky
  // header, reveal the control without stealing focus or touching modal navigation.
  document.addEventListener('focusin', event => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || target.id === 'main' || header.contains(target) ||
        target.closest('dialog,.skip-link') || !target.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      if (document.activeElement !== target) return;
      const rect = target.getBoundingClientRect();
      const edge = header.getBoundingClientRect().bottom + 8;
      if (rect.top < edge && rect.height > 0 && rect.height < innerHeight - edge) {
        scrollBy({ top: rect.top - edge, behavior: 'instant' });
      }
    });
  });

  // Native dialog supplies modal focus containment, inert background and Escape.
  // If unsupported, the normal mobile links remain visible and functional.
  if (!trigger || !closeButton || !drawer || typeof drawer.showModal !== 'function') return;
  let previousOverflow: string | undefined;
  const restore = () => {
    trigger.setAttribute('aria-expanded', 'false');
    if (previousOverflow !== undefined) {
      document.body.style.overflow = previousOverflow;
      previousOverflow = undefined;
    }
  };
  const close = () => {
    if (drawer.open) drawer.close();
    restore();
  };
  trigger.addEventListener('click', () => {
    if (desktop.matches || drawer.open) return;
    try {
      drawer.showModal();
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      trigger.setAttribute('aria-expanded', 'true');
      closeButton.focus();
    } catch {
      // A failed enhancement must not remove the only navigation links.
      restore();
      header.removeAttribute('data-mobile-menu-ready');
      trigger.hidden = true;
      syncClearance();
    }
  });
  closeButton.addEventListener('click', close);
  drawer.addEventListener('close', () => { if (!drawer.open) restore(); });
  drawer.addEventListener('cancel', event => { event.preventDefault(); close(); });
  drawer.addEventListener('click', event => {
    if (event.target === drawer) {
      const rect = drawer.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) close();
    }
  });
  drawer.querySelectorAll<HTMLAnchorElement>('nav a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const samePage = link.pathname === location.pathname && link.hash;
      const crossPage = link.origin === location.origin && link.pathname !== location.pathname;
      // A top-layer drawer exit must not compete with the outgoing shared
      // snapshot. Keep the actual reading position when closing for navigation.
      const readingPosition = scrollY;
      const sharedRoute = crossPage && !reduced.matches &&
        CSS.supports('selector(:active-view-transition-type(portfolio-navigation))') &&
        'onpageswap' in window && !event.defaultPrevented &&
        (!link.target || link.target === '_self') && !link.hasAttribute('download');
      if (sharedRoute) {
        event.preventDefault();
        root.dataset.routeDeparture = '';
      }
      close();
      if (crossPage && scrollY !== readingPosition) scrollTo({ top: readingPosition, behavior: 'instant' });
      if (sharedRoute) {
        // Commit removal of the modal top layer before the UA captures the
        // outgoing document. Navigating in the click's same rendering turn
        // can leave Chromium with a stale modal snapshot and skip the route.
        const destination = link.href;
        let dispatched = false;
        const navigate = () => {
          if (dispatched) return;
          dispatched = true;
          location.assign(destination);
        };
        requestAnimationFrame(() => requestAnimationFrame(navigate));
        window.setTimeout(navigate, 100);
        return;
      }
      if (samePage) {
        const section = document.getElementById(link.hash.slice(1));
        if (section) {
          section.setAttribute('tabindex', '-1');
          requestAnimationFrame(() => section.focus({ preventScroll: true }));
        }
      }
    });
  });
  desktop.addEventListener('change', () => {
    if (desktop.matches && drawer.open) {
      close();
      (header.querySelector<HTMLElement>('.desktop-nav a[aria-current]') ?? header.querySelector<HTMLElement>('.desktop-nav a'))?.focus();
    }
    syncClearance();
  });
  header.dataset.mobileMenuReady = 'true';
  delete root.dataset.navPending;
  trigger.hidden = false;
  syncClearance();
}
