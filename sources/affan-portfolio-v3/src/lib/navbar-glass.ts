/*!
 * Liquid Glass — shared viewport-aware refraction for navigation and hero controls.
 *
 * The refraction field is a port of the fragment shader in liquid-glass-js
 * (https://github.com/dashersw/liquid-glass-js) — Copyright (c) 2025 Armagan
 * Amcalar, MIT. Permission is hereby granted, free of charge, to any person
 * obtaining a copy of that software to deal in it without restriction,
 * provided this notice travels with it; it is provided "as is", without
 * warranty of any kind. Keep this header on any copy or port.
 *
 * The port targets an SVG displacement filter fed by a live backdrop instead
 * of the library's html2canvas page snapshot.
 *
 * Adapted from stormaref/LiquidGlassSkill (MIT, Copyright (c) 2026 Aref Azizian).
 * Full notices: ../../docs/licenses/liquid-glass-MIT.txt.
 * Reference commit: a524ea8604061eeb01b3a471f7ce80562278f050.
 */
interface LiquidGlassConfig {
  edgeIntensity: number;
  rimIntensity: number;
  baseIntensity: number;
  edgeDistance: number;
  rimDistance: number;
  baseDistance: number;
  cornerBoost: number;
  rippleEffect: number;
  blurRadius: number;
  /** Center distortion ("Enable Center Warp"); off keeps the middle legible. */
  warp: boolean;
}

/** Hand-tuned in the library's demo controls; the tint (0.11) lives in CSS. */
const GLASS_PRESET: LiquidGlassConfig = {
  edgeIntensity: 0.015,
  rimIntensity: 0.028,
  baseIntensity: 0.05,
  edgeDistance: 0.5,
  rimDistance: 1.7,
  baseDistance: 0.2,
  cornerBoost: 0.06,
  rippleEffect: 0.26,
  blurRadius: 2,
  warp: false,
};

/**
 * Render the displacement map at 2x the element's CSS size. The rim refraction
 * lives in a 1-2px band; a 1x map lets the browser resample it into a wide
 * smear. Supersampling gives feImage enough source detail to keep the edge
 * lens crisp (verified against the reference library render).
 */
const SUPERSAMPLE = 2;

/**
 * Cap the baked map's longest (supersampled) edge. Refraction is edge-local, so
 * a tall board column doesn't need a full 2x map through its neutral middle;
 * this keeps the per-pixel bake and the data-URL size bounded for big surfaces.
 */
const MAX_MAP_EDGE = 1400;
type GlassQuality = 'full' | 'balanced' | 'efficient';
const mapBudget = { full: [SUPERSAMPLE, MAX_MAP_EDGE], balanced: [1.25, 1000], efficient: [1, 700] } as const;
function initialQuality(): GlassQuality {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency;
  // Coarse hints only: unknown devices retain the normal lens.
  if (memory !== undefined && memory <= 2 && cores > 0 && cores <= 4) return 'efficient';
  if (memory !== undefined && memory <= 4 && cores > 0 && cores <= 4) return 'balanced';
  return 'full';
}

/**
 * feGaussianBlur stdDeviation per unit of the config's blurRadius. The library
 * blurs in a 13-tap page-texture kernel that doesn't map 1:1 to an SVG
 * gaussian; this factor was fit so blurRadius 2 matches its frosting.
 */
const BLUR_STD_PER_RADIUS = 0.35;


const FILTER_PROPERTY = '--navbar-glass-filter';
const SVG_NS = 'http://www.w3.org/2000/svg';
const SETTLE_MS = 220;

function supportsRefraction(): boolean {
  // CSS.supports alone cannot distinguish engines that parse a URL but do not paint it.
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands;
  const chromium = brands?.length
    ? brands.some(({brand}) => /^(Chromium|Google Chrome|Microsoft Edge)$/i.test(brand))
    : /Chrome\//.test(navigator.userAgent) && !/CriOS\//.test(navigator.userAgent);
  return chromium && CSS.supports('backdrop-filter', 'url("#affan-navbar-glass")');
}

/** Build a size-specific live backdrop filter; the navbar retains its original defaults. */
function createFilter(w: number, h: number, radius: number, quality: GlassQuality, id = 'affan-navbar-glass', maxScale = Infinity): SVGSVGElement {
  const { mapUrl, scale } = buildDisplacementMap(w, h, radius, innerWidth, innerHeight, GLASS_PRESET, quality);
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.dataset.glassQuality = quality;
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.position = 'fixed';
  svg.style.pointerEvents = 'none';
  const defs = document.createElementNS(SVG_NS, 'defs');
  const filter = document.createElementNS(SVG_NS, 'filter');
  filter.id = id;
  // Small controls need a bounded sampling region: reuse the encoded field,
  // limiting its decoded displacement rather than changing the shader formula.
  const appliedScale = Math.min(scale, maxScale);
  const margin = appliedScale / 2 + 3 * GLASS_PRESET.blurRadius * BLUR_STD_PER_RADIUS;
  const mx = 100 * margin / w, my = 100 * margin / h;
  filter.setAttribute('x', String(-mx) + '%');
  filter.setAttribute('y', String(-my) + '%');
  filter.setAttribute('width', String(100 + 2 * mx) + '%');
  filter.setAttribute('height', String(100 + 2 * my) + '%');
  filter.setAttribute('color-interpolation-filters', 'sRGB');
  const map = document.createElementNS(SVG_NS, 'feImage');
  map.setAttribute('href', mapUrl);
  map.setAttribute('x', '0');
  map.setAttribute('y', '0');
  map.setAttribute('width', String(w));
  map.setAttribute('height', String(h));
  map.setAttribute('preserveAspectRatio', 'none');
  map.setAttribute('result', 'map');
  const displacement = document.createElementNS(SVG_NS, 'feDisplacementMap');
  displacement.setAttribute('in', 'SourceGraphic');
  displacement.setAttribute('in2', 'map');
  displacement.setAttribute('scale', String(appliedScale));
  displacement.setAttribute('xChannelSelector', 'R');
  displacement.setAttribute('yChannelSelector', 'G');
  displacement.setAttribute('result', 'displaced');
  const blur = document.createElementNS(SVG_NS, 'feGaussianBlur');
  blur.setAttribute('in', 'displaced');
  blur.setAttribute('stdDeviation', String(GLASS_PRESET.blurRadius * BLUR_STD_PER_RADIUS));
  filter.append(map, displacement, blur);
  defs.append(filter);
  svg.append(defs);
  return svg;
}

/** Prepare compact refraction off-DOM on both viewport sizes, preserving adaptive quality and immediate attachment. */
export function initNavbarGlass(header: HTMLElement): void {
  if (!supportsRefraction() || typeof ResizeObserver !== 'function' ||
      typeof MutationObserver !== 'function') return;
  const desktop = matchMedia('(min-width: 60rem)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opaque = matchMedia('(prefers-reduced-transparency: reduce)');
  const forced = matchMedia('(forced-colors: active)');
  let filter: SVGSVGElement | null = null;
  let prepared: { key: string; svg: SVGSVGElement } | null = null;
  let failedKey: string | undefined;
  let timer = 0, frame = 0;
  let suspended = false;
  let quality = initialQuality();
  let nextQuality = quality;
  function bake(g: ReturnType<typeof geometry>) {
    const start = performance.now();
    const svg = createFilter(g.w, g.h, g.radius, quality);
    const elapsed = performance.now() - start;
    // Never switch the active lens during an animation. A costly bake informs
    // the next expanded cycle, rather than repeatedly rebuilding this one.
    if (elapsed > 100) nextQuality = 'efficient';
    else if (elapsed > 50 && quality === 'full' && nextQuality === 'full') nextQuality = 'balanced';
    return svg;
  }
  function adoptQuality() {
    if (quality === nextQuality) return;
    quality = nextQuality;
    prepared = null;
    failedKey = undefined;
  }
  const allowed = () => !suspended && header.isConnected &&
    !reduced.matches && !opaque.matches && !forced.matches;
  const isCompact = () => header.dataset.navbarCompact === 'true';
  const eligible = () => allowed() && isCompact();

  function stopPending() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = frame = 0;
  }
  function detach() {
    header.style.removeProperty(FILTER_PROPERTY);
    filter?.remove();
    filter = null;
  }
  function clear() {
    stopPending();
    detach();
  }
  function install(svg: SVGSVGElement) {
    if (filter !== svg) {
      // Swap atomically; never expose CSS frost between refraction maps.
      if (filter) filter.replaceWith(svg);
      else document.body.append(svg);
      filter = svg;
    }
    header.style.setProperty(FILTER_PROPERTY, 'url("#affan-navbar-glass")');
  }
  function geometry(predicted = false) {
    // Match the existing compact CSS: width 94%, max-width 1120px,
    // radius 16px. Reconcile against actual settled dimensions afterwards.
    const w = predicted
      ? Math.min(1120, Math.round((header.parentElement?.clientWidth ?? document.documentElement.clientWidth) * .94))
      : header.offsetWidth;
    const h = header.offsetHeight;
    const radius = Math.min(predicted ? 16 : resolveRadius(getComputedStyle(header).borderTopLeftRadius, w, h), Math.min(w, h) / 2);
    return { w, h, radius };
  }
  function prepareCompact(g: ReturnType<typeof geometry>) {
    if (g.w < 2 || g.h < 2) return null;
    const key = [g.w, g.h, g.radius, innerWidth, innerHeight, quality].join(':');
    if (prepared?.key === key) return prepared.svg;
    if (failedKey === key) return null;
    try {
      const svg = bake(g);
      prepared = { key, svg };
      failedKey = undefined;
      return svg;
    } catch {
      // Avoid repeatedly attempting a blocked canvas during the transition.
      failedKey = key;
      return null;
    }
  }
  function fitActiveMap() {
    if (!filter) return;
    const image = filter.querySelector('feImage');
    const effect = filter.querySelector('filter');
    const displacement = filter.querySelector('feDisplacementMap');
    if (!image || !effect || !displacement) return;
    const w = header.offsetWidth, h = header.offsetHeight;
    if (w < 2 || h < 2) return;
    // Stretch only the existing map while the original CSS geometry animates;
    // never generate canvas pixels on each resize/scroll frame.
    const margin = Number(displacement.getAttribute('scale')) / 2 + 3 * GLASS_PRESET.blurRadius * BLUR_STD_PER_RADIUS;
    const mx = 100 * margin / w, my = 100 * margin / h;
    if (image.getAttribute('width') === String(w) && image.getAttribute('height') === String(h)) return;
    image.setAttribute('width', String(w));
    image.setAttribute('height', String(h));
    effect.setAttribute('x', String(-mx) + '%');
    effect.setAttribute('y', String(-my) + '%');
    effect.setAttribute('width', String(100 + 2 * mx) + '%');
    effect.setAttribute('height', String(100 + 2 * my) + '%');
  }
  function pending(callback: () => void) {
    timer = window.setTimeout(() => {
      timer = 0;
      frame = requestAnimationFrame(() => { frame = 0; callback(); });
    }, SETTLE_MS);
  }
  function rebuild() {
    if (!eligible()) return;
    if (header.getAnimations().some(animation => animation.pending || animation.playState === 'running')) {
      // Retain the active filter throughout this wait.
      pending(rebuild);
      return;
    }
    const g = geometry();
    if (g.w < 2 || g.h < 2) return;
    const svg = prepareCompact(g);
    if (svg) { install(svg); fitActiveMap(); }
  }
  function schedule() {
    stopPending();
    if (!allowed()) {
      detach();
      prepared = null;
      failedKey = undefined;
      return;
    }
    if (!isCompact()) adoptQuality();
    if (!isCompact()) {
      detach();
      // Keep one detached map, prepared after load. This does not add glass
      // to the expanded bar. Early scrolling prepares on demand.
      if (document.readyState === 'complete') pending(() => {
        if (allowed() && !isCompact()) prepareCompact(geometry(true));
      });
      return;
    }
    // The compact attribute observer runs before the next paint. Attach the
    // prepared map immediately, even while width/radius are animating.
    if (!filter || filter !== prepared?.svg) {
      const svg = prepareCompact(geometry(true));
      if (svg) install(svg);
      else detach();
    }
    fitActiveMap();
    pending(rebuild);
  }
  const resize = new ResizeObserver(schedule);
  resize.observe(header);
  const compact = new MutationObserver(schedule);
  compact.observe(header, { attributes: true, attributeFilter: ['data-navbar-compact'] });
  window.addEventListener('load', schedule, { once: true });
  window.addEventListener('resize', schedule, { passive: true });
  for (const preference of [desktop, reduced, opaque, forced]) preference.addEventListener('change', schedule);
  window.addEventListener('pagehide', event => {
    suspended = true;
    clear();
    prepared = null;
    failedKey = undefined;
    if (!event.persisted) {
      resize.disconnect();
      compact.disconnect();
      window.removeEventListener('load', schedule);
      window.removeEventListener('resize', schedule);
      for (const preference of [desktop, reduced, opaque, forced]) preference.removeEventListener('change', schedule);
    }
  });
  window.addEventListener('pageshow', () => {
    suspended = false;
    schedule();
  });
  schedule();
}


/**
 * Reuse the existing LiquidGlass displacement pipeline for two fixed-size
 * hero surfaces. Each has a unique filter ID and one cached map. No DOM
 * snapshot, per-frame bake, new package, or changes to the navbar lifecycle.
 */
export function initHeroGlass(): void {
  if (!supportsRefraction() || typeof ResizeObserver !== 'function') return;
  const property = '--hero-glass-filter';
  const specs = [
    ['.hero-cta', 'affan-hero-cta-glass', 32],
    ['.geometry-motion-toggle', 'affan-hero-motion-glass', 24],
  ] as const;
  type Surface = {
    element: HTMLElement; id: string; maxScale: number;
    svg: SVGSVGElement | null; key: string; failedKey: string;
  };
  const surfaces: Surface[] = [];
  for (const [selector, id, maxScale] of specs) {
    const element = document.querySelector<HTMLElement>(selector);
    if (element) surfaces.push({ element, id, maxScale, svg: null, key: '', failedKey: '' });
  }
  if (!surfaces.length) return;

  const preferences = [
    matchMedia('(prefers-reduced-motion: reduce)'),
    matchMedia('(prefers-reduced-transparency: reduce)'),
    matchMedia('(forced-colors: active)'),
  ];
  const quality = initialQuality();
  let timer = 0, frame = 0, suspended = false;
  const enabled = () => !suspended && preferences.every(pref => !pref.matches);

  function detach(surface: Surface) {
    surface.element.style.removeProperty(property);
    surface.svg?.remove();
    surface.svg = null;
    surface.key = '';
    surface.failedKey = '';
  }
  function stopPending() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = frame = 0;
  }
  function rebuild() {
    if (!enabled() || document.visibilityState === 'hidden') return;
    for (const surface of surfaces) {
      const { element, id, maxScale } = surface;
      const w = element.offsetWidth, h = element.offsetHeight;
      if (!element.isConnected || w < 2 || h < 2) { detach(surface); continue; }
      const radius = Math.min(resolveRadius(getComputedStyle(element).borderTopLeftRadius, w, h), Math.min(w, h) / 2);
      const key = [w, h, radius, innerWidth, innerHeight, quality].join(':');
      if (surface.key === key && surface.svg?.isConnected) continue;
      if (surface.failedKey === key) continue;
      try {
        const svg = createFilter(w, h, radius, quality, id, maxScale);
        if (surface.svg?.isConnected) surface.svg.replaceWith(svg);
        else document.body.append(svg);
        surface.svg = svg;
        surface.key = key;
        surface.failedKey = '';
        element.style.setProperty(property, 'url("#' + id + '")');
      } catch {
        detach(surface);
        surface.failedKey = key;
      }
    }
  }
  function schedule() {
    stopPending();
    if (!enabled()) { for (const surface of surfaces) detach(surface); return; }
    if (document.visibilityState === 'hidden') return;
    // Element/font resizing and viewport resizing share one settled rebuild.
    timer = window.setTimeout(() => {
      timer = 0;
      frame = requestAnimationFrame(() => { frame = 0; rebuild(); });
    }, SETTLE_MS);
  }
  const resize = new ResizeObserver(schedule);
  for (const surface of surfaces) resize.observe(surface.element);
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  for (const pref of preferences) pref.addEventListener('change', schedule);
  window.addEventListener('pagehide', event => {
    suspended = true;
    stopPending();
    for (const surface of surfaces) detach(surface);
    if (!event.persisted) {
      resize.disconnect();
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', schedule);
      for (const pref of preferences) pref.removeEventListener('change', schedule);
      window.removeEventListener('pageshow', restore);
    }
  });
  function restore() { suspended = false; schedule(); }
  window.addEventListener('pageshow', restore);
  schedule();
}

/**
 * Bake the shader's refraction field into a displacement map: R/G encode the
 * x/y sample offset around neutral 128, scaled so the extremes span the
 * feDisplacementMap `scale`. Formulas transcribed 1:1 from container.js.
 *
 * The canvas is rendered at SUPERSAMPLE× the element size; feImage displays it
 * back at 1× so the browser has extra detail for the narrow rim band. `w`/`h`
 * are CSS pixels; all shader falloffs stay in CSS-pixel space regardless.
 */
function buildDisplacementMap(
  w: number,
  h: number,
  radius: number,
  pageW: number,
  pageH: number,
  cfg: LiquidGlassConfig,
  quality: GlassQuality,
): { mapUrl: string; scale: number } {
  // Supersample small elements for a crisp rim; for surfaces wider than
  // MAX_MAP_EDGE let ss drop below 1 (a coarser map, stretched by feImage) so
  // the bake and data-URL stay bounded — the wide topbar is mostly neutral
  // anyway. Floor keeps at least ~1 map px per 4 CSS px.
  const [sample, edge] = mapBudget[quality];
  const ss = Math.max(0.25, Math.min(sample, edge / Math.max(w, h)));
  const bw = Math.max(1, Math.round(w * ss));
  const bh = Math.max(1, Math.round(h * ss));
  const r = radius * ss;
  const minDim = Math.min(w, h);
  const dx = new Float32Array(bw * bh);
  const dy = new Float32Array(bw * bh);
  let maxAbs = 0;

  for (let py = 0; py < bh; py++) {
    for (let px = 0; px < bw; px++) {
      const cx = (px + 0.5) / bw;
      const cy = (py + 0.5) / bh;

      // Signed distance to the rounded-rect edge (supersampled px → CSS px).
      const tx = Math.abs(px + 0.5 - bw / 2) - (bw / 2 - r);
      const ty = Math.abs(py + 0.5 - bh / 2) - (bh / 2 - r);
      const outside = Math.hypot(Math.max(tx, 0), Math.max(ty, 0));
      const inside = Math.min(Math.max(tx, ty), 0);
      const distPx = Math.max(-(outside + inside - r), 0) / ss;

      const edgeFall = Math.exp(-distPx * cfg.edgeDistance);
      const rimFall = Math.exp(-distPx * cfg.rimDistance);
      const baseComponent = cfg.warp ? (1 - Math.exp(-distPx * cfg.baseDistance)) * cfg.baseIntensity : 0;
      const total = baseComponent + edgeFall * cfg.edgeIntensity + rimFall * cfg.rimIntensity;

      // The shader's rounded-rect normal is taken in texcoord space.
      let nx = cx - 0.5;
      let ny = cy - 0.5;
      const len = Math.hypot(nx, ny);
      if (len > 0) {
        nx /= len;
        ny /= len;
      }

      const cornerNorm = Math.max(Math.min(cx, 1 - cx), Math.min(cy, 1 - cy)) * minDim;
      const corner = Math.exp(-cornerNorm * 0.3) * cfg.cornerBoost;

      const ripple = Math.sin((distPx / minDim) * 25) * cfg.rippleEffect * rimFall;

      // normal * (refraction + corner boost) + perpendicular * ripple,
      // converted from page-texture fractions to pixels.
      const fx = (nx * (total + corner) - ny * ripple) * pageW;
      const fy = (ny * (total + corner) + nx * ripple) * pageH;

      const i = py * bw + px;
      dx[i] = fx;
      dy[i] = fy;
      maxAbs = Math.max(maxAbs, Math.abs(fx), Math.abs(fy));
    }
  }

  const scale = Math.max(maxAbs * 2, 1e-4);
  // feDisplacementMap decodes byte b as scale*(b/255 - 0.5); since 128/255 ≠ 0.5,
  // a naive neutral (128) would shift the whole interior by scale/510 px.
  // Pre-subtract that decode bias so zero displacement stays put (warp off ⇒
  // the middle must read undistorted).
  const bias = scale * (128 / 255 - 0.5);
  const canvas = document.createElement('canvas');
  canvas.width = bw;
  canvas.height = bh;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const image = ctx.createImageData(bw, bh);
  const data = image.data;
  for (let i = 0; i < bw * bh; i++) {
    data[i * 4] = clampByte(255 * (0.5 + (dx[i] - bias) / scale));
    data[i * 4 + 1] = clampByte(255 * (0.5 + (dy[i] - bias) / scale));
    data[i * 4 + 2] = 128;
    data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return { mapUrl: canvas.toDataURL('image/png'), scale };
}

/** Resolve a computed border-radius (px or %) to CSS pixels. */
function resolveRadius(computed: string, w: number, h: number): number {
  const value = parseFloat(computed) || 0;
  return computed.trim().endsWith('%') ? (value / 100) * Math.min(w, h) : value;
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}
