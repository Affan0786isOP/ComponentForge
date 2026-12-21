# Motion

A reduced-motion-aware entrance preset for React content.

## Use when

Use when a small upward fade communicates an arrival.

## Avoid when

Avoid duplicating Framer Motion or replaying entrances on every update.

## Available components

- [motion/fade-up](../components/motion/fade-up.md) — Fade up

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `motion@15.0.3`
- **Peer ranges** `react ^18.0.0 || ^19.0.0` (optional upstream), `remix ^3.1.0` (optional upstream), `react-dom ^18.0.0 || ^19.0.0` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Wrap the arriving content once. The preset reads the user's motion preference. Keep important content visible with scripting disabled.

## Alternatives

[AutoAnimate](autoanimate.md). Confirm the specific capability before switching.

## Verification

Test reduced motion, initial render, remounting and keyboard focus during the transition.

## Provenance

[motiondivision/motion](https://github.com/motiondivision/motion) · [Upstream docs](https://motion.dev) · [MIT](../../licenses/motion.txt)

Version `15.0.3` · commit `2df564e1bd1aac656efb06e2b31a56a8a4957f3d`

Snapshot `a968f495b2263092cf57ae1d2f0dd8cdfaddb4904289112f2e97abe2a667ef6c` · synced 2026-12-21
