# Portfolio

## Minimum

Use a semantic header, project links, descriptive text and contact information. Reuse host navigation. [Glass navbar](../components/glass-navbar.md) supplies a surface when a frosted header fits. Keep routing and mobile menu behavior in the host.

## Optional additions

Use a [theme switcher](../components/theme-switcher.md) only if no existing controller handles the same root. For a project gallery consider [Embla](../components/embla/carousel.md) when ordinary links or a grid are insufficient. [Fade up](../components/motion/fade-up.md) is optional for one meaningful entrance.

## Integration and gaps

Share the same theme tokens across the header and project cards. The original header and theme core can run without React. Keep a vanilla or Astro site lightweight by skipping the React gallery and motion adapters. The host supplies content, artwork, routing and image optimization.

## Verify

Use descriptive project link text, appropriate image alternatives and a reachable skip link. Test navigation after route changes, readable contrast over images, keyboard access, reduced motion and loading on a slow connection. Reserve media dimensions.
