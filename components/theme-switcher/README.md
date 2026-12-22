# Theme Switcher

A framework-independent light/dark controller adapted from [Saad-Portfolio v2.4.11](https://github.com/Affan0786isOP/Saad-Portfolio/tree/cb6123eef83ece608fff6742f87d9faba01712c1). Its original 900ms pointer-centered View Transition reveal originates in PULSE-2.1 (commit 0b4160f). The core has no runtime package dependencies. A React adapter is optional.

## Install

Copy this directory into the host project. Include `theme-switcher.css`; use `theme-palette.css` only if you want the supplied semantic token preset. The component does not recolor arbitrary hardcoded host styles: map your own backgrounds, text and borders to semantic theme tokens.

Copy `theme-init.js` into the host's static/public directory. Put a **classic blocking** script in the document head after metadata and before first paint (not an async/defer/module script). Alternatively inline the exact script with a CSP-approved nonce or hash. Do not weaken CSP. For SSR, render the root with the default theme, and allow the early script to update it before hydration.

```html
<html data-theme="light" data-cf-theme-storage="my-app-theme"
      data-cf-theme-default="light">
<head>
  <meta name="color-scheme" content="light">
  <meta name="theme-color" content="#F6F5F3"
    data-light-color="#F6F5F3" data-dark-color="#191919">
  <link rel="icon" href="/light.svg" data-adaptive-favicon
    data-light-icon="/light.svg" data-dark-icon="/dark.svg">
  <script src="/theme-init.js"></script>
</head>
```

Use your own icons and theme colors; the favicon and meta elements are optional. The demo includes generic icons only. Use `data-cf-theme-dark-class="dark"` if your Tailwind/shadcn dark variant requires the `.dark` class; the canonical state is still `data-theme`.

Vanilla / Astro: copy the button markup from [demo.html](../../demos/theme-switcher/demo.html). It starts hidden so a nonfunctional button is not shown if JS is disabled. Provide descendants marked `data-theme-icon="moon"` and `data-theme-icon="sun"`; the controller toggles their hidden states and accessible action label.

```ts
import { createThemeController } from './theme-switcher/theme-controller';
const controller = createThemeController();
const button = document.querySelector<HTMLButtonElement>('#theme-toggle')!;
const unbind = controller.bindToggle(button);
// Call unbind() when the button unmounts; destroy() on controller teardown.
```

React: copy [theme-switcher.tsx](../ui/theme-switcher.tsx) into your corresponding UI directory and retain or adapt relative imports. It has no shadcn, Tailwind, lucide or animation-library runtime dependency; React is required only for the adapter.

```tsx
import { ThemeSwitcher } from './components/ui/theme-switcher';

<ThemeSwitcher options={{ duration: 900 }} />
```

The adapter owns its controller and cleans up on unmount, including Strict Mode. For multiple buttons, create one controller on the client, pass it to every `ThemeSwitcher` via the `controller` prop, and destroy it at the provider's teardown. Do not mount another theme controller or competing theme provider on the same root. For Next.js integration, set the root defaults in the server layout, load the classic bootstrap before first paint, and use `suppressHydrationWarning` on the root if its theme/class attributes differ after bootstrap. Next.js and Astro consuming-app builds are not part of this standalone fixture.

## Configuration

Head configuration must also be present at runtime; use root attributes rather than divergent bootstrap/controller settings.

| Attribute | Default |
|---|---|
| `data-cf-theme-storage` | `componentforge-theme` |
| `data-cf-theme-default` | `light` (manual selection, not OS) |
| `data-cf-theme-dark-class` | none |
| `data-cf-theme-favicon="false"` | favicon updates enabled when marked link exists |
| `data-cf-theme-chrome="false"` | metadata updates enabled when marked elements exist |

Controller options: `duration` (900ms), `easing` (cubic-bezier(0.22, 1, 0.36, 1)), `animate` (true), `animateIcon` (true, 220ms). Programmatic `setTheme('dark')` is immediate; optionally pass viewport-relative `{x,y}` to reveal from a point. Keyboard and reduced-motion use immediate palette switching. Use CSS custom properties `--cf-theme-button-size`, `--cf-theme-button-radius`, `--cf-theme-icon-size` (44px minimum hit target), and optional preset variables `--cf-theme-{light,dark}-{canvas,surface,ink,muted,accent,on-accent,rule,scroll-thumb}`. The React adapter also accepts `moonIcon` and `sunIcon`.

`getTheme()` reports the requested state; await `setTheme()` for completion. The DOM reflects applied state through `data-theme`. Storage denial and unsupported or failed transitions fall back without blocking interaction. Rapid reversals cancel older updates; storage and BFCache pageshow events resync without replaying animation. Destroy removes listeners and cancels ongoing animations; it never resets the selected palette.

## Integration

The existing Glass Navbar material understands `data-theme` plus `--canvas`, `--ink`, `--muted`. No navbar markup, wordmark, or scroll controller is imported. Radial pseudo-element styles activate only during this component's transition; if the host uses its own document transitions, avoid simultaneous navigation and theme animations and verify named snapshot layers. On a standalone error document, load the same bootstrap and mount the controller without animation if desired.

For original code attribution and historical route-specific behavior, see [Saad reference snapshot](../../sources/saad-portfolio/README.md). The original snapshot is reference-only, not the standalone library.

## Validate

From the repository root (Node 24 recommended):
```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm run check
npm run build
npm test
npm run dev
```
Visit `/demos/theme-switcher/demo.html` or `/demos/theme-switcher/react.html`. The GitHub Actions workflow executes all three browser projects. The core's CI status is the release gate; do not infer cross-browser validation from a successful build alone.

## Licensing

Retain [LICENSE-MIT.txt](LICENSE-MIT.txt) with every copy, including CSS-only or adapter-only use. This notice covers only Affan-controlled original portions; rights to pre-existing extracts remain subject to clearance.
