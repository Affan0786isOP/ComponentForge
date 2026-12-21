# TanStack Virtual · Virtual list

`tanstack-virtual/use-virtualizer` · `3.15.4` · [provider and alternatives](../../providers/tanstack-virtual.md)

A hook to render a window of a long list. Use when measuring the list shows excessive DOM or scrolling cost.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@tanstack/react-virtual@3.15.4`
- **Peer ranges** `react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-dom ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`

## Implementation

Copy the [complete directory](../../../distribution/tanstack-virtual/use-virtualizer/) with its relative paths and notices.

- [Entry · use-virtualizer.tsx](../../../distribution/tanstack-virtual/use-virtualizer/use-virtualizer.tsx)
- [LICENSE.txt](../../../distribution/tanstack-virtual/use-virtualizer/LICENSE.txt)

Preserve the [license](../../../licenses/tanstack-virtual.txt), local edits and snapshot `2453a19f46be4a43eae06e878c832f725ed51c41c1bc3f576881ca7f7c6cda07`.

## Integration

Provide count, getScrollElement and estimateSize. Size the inner spacer from getTotalSize and position visible rows using their offsets. Avoid for short lists or when pagination suffices. Virtualization supplies no data fetching.

Example inside the host component, using host data and handlers

```tsx
const list = useVirtualizer({ count, getScrollElement: () => parent.current, estimateSize: () => 36 })
```

## Verification

Build in the host. Check variable heights, fast scrolling, resizing, restored scroll position and keyboard focus when rows unmount.
