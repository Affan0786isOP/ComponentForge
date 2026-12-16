# React integration guidelines

Verify shadcn structure, Tailwind CSS and TypeScript. If absent, initialize shadcn with `npx shadcn@latest init` and follow framework-specific Tailwind and TypeScript setup. Resolve aliases and component/style directories from components.json and tsconfig. Use components/ui for reusable primitives (or map the equivalent alias) to ensure predictable imports. Install `npm install framer-motion` for animated state icons. Verify `@/lib/utils` exports cn.

Review component props, state, dependencies, providers, hooks, assets, responsive behavior and placement. Copy source and demo into appropriate directories. Use verified Unsplash images only if assets are required and lucide-react for icons where appropriate. Animated state icons require no images or extra icon library. Demo auto-toggle is not real application state: add controlled state before production use. Test reduced motion, light/dark mode and mobile.


## V3 Glass Navbar

Use [the isolated material](../components/glass-navbar/README.md), not the full portfolio stylesheet. It supports the host's existing navigation/scroll state; CSS-only frost is the baseline, optional SVG refraction is attached after mount and cleaned up on unmount. Preserve license notices. Do not apply an opaque child panel over the backdrop. The original V3 Astro controller is a separate reference snapshot. The standalone adapter needs type-check and browser validation in a consuming app.

## Theme Switcher

Use the [standalone theme controller](../components/theme-switcher/README.md) instead of importing the original portfolio layout. Load the classic head bootstrap before paint, then mount the native or React control once. The default light/dark token preset is optional. Configure `data-cf-theme-dark-class="dark"` if the host uses class-based Tailwind dark mode. The adapter uses React only; no framer-motion dependency.
