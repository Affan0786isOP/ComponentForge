# ComponentForge

Reusable component source and integration guides, companion to DevForge.

## Catalog
- [Background Paths integration prompt](docs/background-paths.md): React/shadcn animated SVG background reference; not yet validated in a host app.
- Animated state icons (React/shadcn): pending source import.
- [Theme Switcher](components/theme-switcher/): reusable native light/dark controller, radial reveal, early initialization, optional adaptive favicon, and React adapter. See its [extraction notes](docs/theme-switcher.md).
- Saad Portfolio navbar, theme toggle and Liquid Glass: original Astro/TypeScript reference snapshots under `sources/saad-portfolio/`.
- [LiquidGlassSkill](sources/liquid-glass/): pinned upstream MIT reference with provenance and license.
- [V3 glass navbar](components/glass-navbar/): reusable CSS material and optional browser TypeScript refraction adapter; React integration example, with the exact [V3 source snapshot](sources/affan-portfolio-v3/). Consuming-app validation pending.

Original portfolio snapshots are not drop-in React components. Extract markup, styles, theme initialization and navbar lifecycle; replace portfolio data and route assumptions before using. The isolated theme-switcher has its own type-check, build and browser CI workflow; check that workflow for validation status.
