# Magic UI

An animated SVG connection between two measured elements.

## Use when

Use when a decorative connection reinforces a relationship already present in text.

## Avoid when

Avoid adding Motion solely for a static connector or using a beam to convey the only reading order.

## Available components

- [magicui/animated-beam](../components/magicui/animated-beam.md) — Animated beam

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`
- Configure Tailwind and host theme tokens.

Check the selected guide for item-specific additions.

## Integration

Position the container relatively and pass mounted container, start and end refs. Share the host Motion runtime.

## Alternatives

[Motion](motion.md). Confirm the specific capability before switching.

## Verification

Resize and scroll, move both endpoints and test reduced motion. Keep the overlay clear of pointer targets.

## Provenance

[magicuidesign/magicui](https://github.com/magicuidesign/magicui) · [Upstream docs](https://magicui.design) · [MIT](../../licenses/magicui.txt)

Source digest `199ce6bb0bad940ab3c33b0517ca2fc5489f1e34c6b98d35718fbbea23fef1bd`

Snapshot `7526e41b84e4df720a0d23849a39ef79bb3afa75c4615603491086f5b2a18435` · synced 2026-12-21
