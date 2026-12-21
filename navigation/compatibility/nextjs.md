# Next.js

Check the host router, nearest layout, installed React pair and existing client boundaries. Keep server-side data fetching and secrets in server code.

For the App Router, place hooks, event handlers, measurements and browser APIs behind a narrow client boundary. If a copied module lacks a client directive, import it from a client wrapper where necessary. Pass serializable props across that boundary. Use effects for browser access. A client module can still participate in server rendering.

- Mount one shared [toaster](../components/sonner/toaster.md) in the appropriate layout. Avoid parallel providers across nested routes.
- For [theme switching](../components/theme-switcher.md), align the server default with the early bootstrap. Preserve CSP and test first paint.
- For [3D](../components/r3f/cube.md), reserve space, lazy-load a client scene and provide a meaningful fallback.

For the Pages Router, keep browser-only work out of server render and use the existing application shell. Verify the actual production build, hydration console, client navigation, focus after route changes and cleanup. If a package cannot render safely, isolate it behind a supported host boundary or keep the host alternative.
