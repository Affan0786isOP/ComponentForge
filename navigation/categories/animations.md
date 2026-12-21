# Motion and transitions

Choose a single animation owner per element.

- [Motion fade up](../components/motion/fade-up.md) reveals content on entry. Prefer an existing Motion runtime over adding another.
- [AutoAnimate](../components/autoanimate/use-auto-animate.md) observes a stable parent for child insertion, removal and reordering. It does not supply a custom timeline.
- [CSS state icons](../components/animated-icons.md) cover loading, success and failure without React.

The first two adapters require React. Avoid animating the same change through CSS, layout observers and a React runtime together. Keep essential content visible. For an unsupported transition use the host animation utilities or a CSS transition with a reduced-motion fallback.
