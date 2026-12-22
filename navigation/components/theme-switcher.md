# Light and dark theme control

`theme-switcher` · 0.1.1 · experimental

## Requirements

Vanilla core with no package dependencies. Use the optional adapter only in a React host.

## Implementation

- [theme-controller.ts](../../components/theme-switcher/theme-controller.ts)
- [theme-init.js](../../components/theme-switcher/theme-init.js)
- [adaptive-favicon.ts](../../components/theme-switcher/adaptive-favicon.ts)
- [theme-palette.css](../../components/theme-switcher/theme-palette.css)
- [theme-switcher.css](../../components/theme-switcher/theme-switcher.css)
- [README.md](../../components/theme-switcher/README.md)
- [LICENSE-MIT.txt](../../components/theme-switcher/LICENSE-MIT.txt)

## React adapter

- [theme-switcher.tsx](../../components/ui/theme-switcher.tsx)

## Integration

Load the classic theme-init.js before paint under the host CSP. Map semantic colors and share one controller. Keep the React adapter under components/ui or adjust its relative imports.

## Verification

Check first paint, hydration, storage denial, rapid reversals and reduced motion.

## Provenance

Saad-Portfolio v2.4.11 and PULSE-2.1 0b4160f. Preserve notices and any local edits. See the [manifest](../../components/theme-switcher/component.json).
