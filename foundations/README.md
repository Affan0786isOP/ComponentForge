# Shared conventions

Use the existing optional [palette](../components/theme-switcher/theme-palette.css) as the canonical token preset. Host values for canvas, ink, muted, surface, rule and focus take precedence when supplied after the preset. Do not require a theme controller for visual components.

Keep motion local to each component. Respect prefers-reduced-motion, preserve keyboard focus, and communicate status in visible text. Promote shared code here only when two components require the same implementation. Include every shared file in the dependent manifests so copied components stay self-contained.
