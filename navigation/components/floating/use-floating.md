# Floating UI · Floating position

`floating/use-floating` · `0.27.20` · [provider and alternatives](../../providers/floating.md)

Anchored positioning through the useFloating hook. Use for custom popovers that need to follow a reference element.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@floating-ui/react@0.27.20`
- **Peer ranges** `react >=17.0.0`, `react-dom >=17.0.0`

## Implementation

Copy the [complete directory](../../../distribution/floating/use-floating/) with its relative paths and notices.

- [Entry · use-floating.tsx](../../../distribution/floating/use-floating/use-floating.tsx)
- [LICENSE.txt](../../../distribution/floating/use-floating/LICENSE.txt)

Preserve the [license](../../../licenses/floating.txt), local edits and snapshot `027ff2bea4a40ac7a4b446897dfc50d8e5872a0b21f01fa1be8fe141a2bdd792`.

## Integration

Bind refs.setReference and refs.setFloating, apply floatingStyles and configure updates while open. Supply dismissal, roles and focus behavior separately. Avoid for a complete dialog or when an existing overlay already manages positioning.

Example inside the host component, using host data and handlers

```tsx
const { refs, floatingStyles } = useFloating()
```

## Verification

Build in the host. Test viewport edges, scrolling ancestors, zoom, keyboard dismissal and cleanup on unmount.
