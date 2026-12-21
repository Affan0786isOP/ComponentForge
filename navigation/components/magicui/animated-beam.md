# Magic UI · Animated beam

`magicui/animated-beam` · `199ce6bb0bad940ab3c33b0517ca2fc5489f1e34c6b98d35718fbbea23fef1bd` · [provider and alternatives](../../providers/magicui.md)

An animated SVG connection between two measured elements. Use when a decorative connection reinforces a relationship already present in text.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`
- Configure Tailwind and host theme tokens.

## Implementation

Copy the [complete directory](../../../distribution/magicui/animated-beam/) with its relative paths and notices.

- [Entry · animated-beam.tsx](../../../distribution/magicui/animated-beam/animated-beam.tsx)
- [utils.ts](../../../distribution/magicui/animated-beam/utils.ts)
- [LICENSE.txt](../../../distribution/magicui/animated-beam/LICENSE.txt)

Preserve the [license](../../../licenses/magicui.txt), local edits and snapshot `7526e41b84e4df720a0d23849a39ef79bb3afa75c4615603491086f5b2a18435`.

## Integration

Position the container relatively and pass mounted container, start and end refs. Share the host Motion runtime. Avoid adding Motion solely for a static connector or using a beam to convey the only reading order.

Example inside the host component, using host data and handlers

```tsx
<AnimatedBeam containerRef={wrap} fromRef={start} toRef={end} />
```

## Verification

Build in the host. Resize and scroll, move both endpoints and test reduced motion. Keep the overlay clear of pointer targets.
