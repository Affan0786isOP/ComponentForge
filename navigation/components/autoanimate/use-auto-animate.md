# AutoAnimate · Layout transitions

`autoanimate/use-auto-animate` · `0.11.0` · [provider and alternatives](../../providers/autoanimate.md)

Automatic transitions for children of a React container. Use for ordinary insertion, removal and reordering with stable keys.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@formkit/auto-animate@0.11.0`

## Implementation

In a trusted checkout use `node tooling/cli.mjs get autoanimate/use-auto-animate --source --json`.

Preserve the [license](../../../licenses/autoanimate.txt), local edits and snapshot `d12bc78978c4aa368f62a39536b6d3ce0329f7b48306cfb3db4e982269d5dcb2`.

## Integration

Attach the returned ref to one persistent parent. Keep stable child keys and honor the reduced-motion preference. Avoid for choreographed timelines or children already driven by a motion system.

Example inside the host component, using host data and handlers

```tsx
const [parent] = useAutoAnimate()
```

## Verification

Build in the host. Test rapid mutations, removal of a focused child, reduced motion and layout stability.
