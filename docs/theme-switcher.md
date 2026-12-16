# Theme switcher extraction

Source: Saad-Portfolio main `cb6123eef83ece608fff6742f87d9faba01712c1` (2.4.11). The prior ComponentForge reference was at 94143f7980bd2e5b607101daf3ead6997bc4fd44. The theme source now includes its favicon and real-state icon dependencies.

- `src/lib/theme.ts`: radial reveal, keyboard/unsupported fallbacks, generation guards, persistence and cross-tab/BFCache restore.
- `src/layouts/PortfolioLayout.astro`: first-paint restoration, meta and favicon hooks, sun/moon button.
- `src/styles/global.css`: palette tokens, native color scheme, snapshot layering, 44px control.
- `src/lib/favicon.ts`: opted-in favicon synchronization.
- `src/lib/native-state-icons.ts` and matching CSS: finite 220ms icon settle after state change.

The portable implementation keeps these mechanics without portfolio routes, branding, assets, navigation placement, custom scrollbar or independent error-page template. It adds destroy/unbind, a shared multi-button controller, attribute-based initialization options, optional dark-class synchronization, isolated transition CSS and a React adapter. The icon settle uses finite native Web Animations instead of forcing layout and restarting CSS with a timer.

For configuration and examples see [Theme Switcher](../components/theme-switcher/README.md). The testing fixture exercises the real vanilla/React integration and the existing glass-navbar CSS; it does not validate the unrelated navbar controller or all other ComponentForge components.
