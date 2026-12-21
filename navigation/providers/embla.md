# Embla

The default React carousel hook.

## Use when

Use for a draggable viewport with controlled slide navigation.

## Avoid when

Avoid a carousel when a static list or native scroll snap is sufficient.

## Available components

- [embla/carousel](../components/embla/carousel.md) — Carousel

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `embla-carousel-react@8.6.0`
- **Peer ranges** `react ^16.8.0 || ^17.0.1 || ^18.0.0 || ^19.0.0 || ^19.0.0-rc`

Check the selected guide for item-specific additions.

## Integration

Attach the returned ref to a clipped viewport with a flex track. Connect labeled previous and next buttons to the API once ready.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Exercise touch, keyboard controls, last slide, resize and reduced motion. Keep focus out of hidden content.

## Provenance

[davidjerleke/embla-carousel](https://github.com/davidjerleke/embla-carousel) · [Upstream docs](https://www.embla-carousel.com) · [MIT](../../licenses/embla.txt)

Version `8.6.0` · commit `0fe65834136f1aa35e4c1a4a477e5ccb4bb5ee54`

Snapshot `2317d1f2acc3691463a79213d4908bbf721c1b390762fd6b7e01d504618f00a0` · synced 2026-12-21
