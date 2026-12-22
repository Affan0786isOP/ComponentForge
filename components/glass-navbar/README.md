# Glass Navbar — V3 material

A framework-independent compact navbar material derived from Affan Portfolio V3 at commit [5844598](https://github.com/Affan0786isOP/Affan-Portfolio-V3/commit/58445987b46d1719f4229421429536bd2f972044). It preserves the approved unframed expanded state and shared compact styling: 72% canvas wash, 4% neutral tint, 5px fallback blur, 115% saturation, dark rim 7/3/2%. The source snapshot in `sources/affan-portfolio-v3/` includes the exact V3 navbar and its original Astro lifecycle. This preset is an isolated material adaptation; it does not import the portfolio's routes, content, theme switcher or hero.

## Use
Copy `glass-navbar.css` into the host's styles and, optionally, `glass-navbar.ts` and `LICENSE.txt` into the host's source. Import the CSS. Set `data-theme="light|dark"` on the root before first paint. Apply `cf-glass-navbar` to your existing header and set `data-navbar-compact` to "true" when compact. Apply `cf-glass-link` to ordinary navigation links (not primary CTAs). Host CSS owns position, geometry, corner radius, touch targets and motion; keep the navbar over a real backdrop. Never nest another opaque or refractive surface merely to reproduce the rim.

For the CSS-only tier, no script is required. Optional SVG refraction in supported Chromium engines uses the port's existing displacement-map core. Mount with `attachGlassNavbar(header)` and call the returned cleanup on unmount. It debounces actual size changes, retains one size-keyed map, gates refraction on browser and accessibility preferences, and avoids per-frame bakes. Unsupported engines retain CSS frost; reduced transparency/forced colors use an opaque fallback.

React/shadcn integration example (host controls compact state):
```tsx
"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { attachGlassNavbar } from "./glass-navbar";
import "./glass-navbar.css";

export function GlassNavbarSurface({ compact, children }: {
  compact: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return attachGlassNavbar(ref.current);
  }, []);
  return <header ref={ref} className="cf-glass-navbar"
    data-navbar-compact={String(compact)}>{children}</header>;
}
```

The example is an integration pattern, not a validated full React navbar. For the original V3 prewarmed transition controller and menu/wordmark/theme behavior, use the pinned Astro reference and adapt the host lifecycle. Do not mount both controllers on the same header.

## Verification
The V3 material source and contrast model are tested in its preview build. The isolated ComponentForge adapter and React integration example have not yet been compiled or browser-tested in a consuming application. Verify both themes, compact/expanded transition, active/hover label contrast, mobile scroll and real Chromium/Safari/Firefox rendering; check mount/unmount, reduced motion/transparency, forced colors and browser navigation. Retain the MIT notices in any redistribution.

## Included React adapter

With the React install, import `GlassNavbar` from `./adapters/react` relative to this directory. Supply the boolean compact prop and children. The adapter imports the stylesheet and cleans up refraction on unmount. The gallery exercises this wrapper. Independent consuming-app verification remains pending.

## Licensing

Retain [LICENSE-MIT.txt](LICENSE-MIT.txt) with every copy, including CSS-only or adapter-only use. Also retain [LICENSE.txt](LICENSE.txt), which contains the original Liquid Glass notices.
