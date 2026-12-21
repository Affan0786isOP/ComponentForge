# Landing page

## Minimum

Use host headings, a clear product description and one primary action. A real link is appropriate for navigation. If the action changes state and a host control is missing, choose a [styled button](../components/shadcn/button.md) or [React Aria button](../components/react-aria/button.md).

## Optional additions

Use a [dialog](../components/shadcn/dialog.md) only for a bounded task that needs one. [Animated beam](../components/magicui/animated-beam.md) can illustrate a connection already described in text. [Fade up](../components/motion/fade-up.md) shares Motion with the beam.

## Integration and gaps

Consolidate button variants, Tailwind tokens and motion dependencies. The styled dialog includes its own button source. Avoid a second copy where the existing version is compatible. The host supplies content, media, responsive layout, analytics and submission logic.

## Verify

Keep the main action visible without animation. Verify heading order, focus restoration, contrast, keyboard interaction, mobile layout and reduced motion. Defer decorative code until the critical content is usable.
