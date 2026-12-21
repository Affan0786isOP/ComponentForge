# Embla · Carousel

`embla/carousel` · `8.6.0` · [provider and alternatives](../../providers/embla.md)

The default React carousel hook. Use for a draggable viewport with controlled slide navigation.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `embla-carousel-react@8.6.0`
- **Peer ranges** `react ^16.8.0 || ^17.0.1 || ^18.0.0 || ^19.0.0 || ^19.0.0-rc`

## Implementation

Copy the [complete directory](../../../distribution/embla/carousel/) with its relative paths and notices.

- [Entry · carousel.tsx](../../../distribution/embla/carousel/carousel.tsx)
- [LICENSE.txt](../../../distribution/embla/carousel/LICENSE.txt)

Preserve the [license](../../../licenses/embla.txt), local edits and snapshot `2317d1f2acc3691463a79213d4908bbf721c1b390762fd6b7e01d504618f00a0`.

## Integration

Attach the returned ref to a clipped viewport with a flex track. Connect labeled previous and next buttons to the API once ready. Avoid a carousel when a static list or native scroll snap is sufficient.

Example inside the host component, using host data and handlers

```tsx
import useEmbla from "./carousel"
const [viewport, api] = useEmbla({ loop: false })
```

## Verification

Build in the host. Exercise touch, keyboard controls, last slide, resize and reduced motion. Keep focus out of hidden content.
