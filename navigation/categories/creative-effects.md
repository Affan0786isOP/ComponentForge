# Creative effects

For a visual relationship between two mounted elements, use [Magic UI animated beam](../components/magicui/animated-beam.md). It needs React, Tailwind, endpoint refs and Motion. Use [Motion fade up](../components/motion/fade-up.md) for simple entrance emphasis instead.

For a frosted header, [glass navbar](../components/glass-navbar.md) has a CSS fallback independent of React. Avoid applying a refraction effect to every surface.

Retain meaning without the effect and test motion preferences, resizing, contrast and pointer targets. A static line, background or host CSS transition is enough when the requested interaction is missing or exceeds the bundle budget.
