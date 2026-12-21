# Motion · Fade up

`motion/fade-up` · `15.0.3` · [provider and alternatives](../../providers/motion.md)

A reduced-motion-aware entrance preset for React content. Use when a small upward fade communicates an arrival.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `motion@15.0.3`
- **Peer ranges** `react ^18.0.0 || ^19.0.0` (optional upstream), `remix ^3.1.0` (optional upstream), `react-dom ^18.0.0 || ^19.0.0` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/motion/fade-up/) with its relative paths and notices.

- [Entry · fade-up.tsx](../../../distribution/motion/fade-up/fade-up.tsx)
- [LICENSE.txt](../../../distribution/motion/fade-up/LICENSE.txt)

Preserve the [license](../../../licenses/motion.txt), local edits and snapshot `a968f495b2263092cf57ae1d2f0dd8cdfaddb4904289112f2e97abe2a667ef6c`.

## Integration

Wrap the arriving content once. The preset reads the user's motion preference. Keep important content visible with scripting disabled. Avoid duplicating Framer Motion or replaying entrances on every update.

Example inside the host component, using host data and handlers

```tsx
<FadeUp><h2>Overview</h2></FadeUp>
```

## Verification

Build in the host. Test reduced motion, initial render, remounting and keyboard focus during the transition.
