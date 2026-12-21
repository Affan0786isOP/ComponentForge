# AutoAnimate

Automatic transitions for children of a React container.

## Use when

Use for ordinary insertion, removal and reordering with stable keys.

## Avoid when

Avoid for choreographed timelines or children already driven by a motion system.

## Available components

- [autoanimate/use-auto-animate](../components/autoanimate/use-auto-animate.md) — Layout transitions

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@formkit/auto-animate@0.11.0`

Check the selected guide for item-specific additions.

## Integration

Attach the returned ref to one persistent parent. Keep stable child keys and honor the reduced-motion preference.

## Alternatives

[Motion](motion.md). Confirm the specific capability before switching.

## Verification

Test rapid mutations, removal of a focused child, reduced motion and layout stability.

## Provenance

[formkit/auto-animate](https://github.com/formkit/auto-animate) · [Upstream docs](https://auto-animate.formkit.com) · [MIT](../../licenses/autoanimate.txt)

Version `0.11.0` · commit `d736c88dc0a98f886627ec29eb7357b5576ae3c3`

Snapshot `d12bc78978c4aa368f62a39536b6d3ce0329f7b48306cfb3db4e982269d5dcb2` · synced 2026-12-21
