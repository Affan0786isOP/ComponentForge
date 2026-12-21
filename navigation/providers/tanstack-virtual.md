# TanStack Virtual

A hook to render a window of a long list.

## Use when

Use when measuring the list shows excessive DOM or scrolling cost.

## Avoid when

Avoid for short lists or when pagination suffices. Virtualization supplies no data fetching.

## Available components

- [tanstack-virtual/use-virtualizer](../components/tanstack-virtual/use-virtualizer.md) — Virtual list

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@tanstack/react-virtual@3.15.4`
- **Peer ranges** `react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-dom ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`

Check the selected guide for item-specific additions.

## Integration

Provide count, getScrollElement and estimateSize. Size the inner spacer from getTotalSize and position visible rows using their offsets.

## Alternatives

[TanStack Table](tanstack-table.md). Confirm the specific capability before switching.

## Verification

Check variable heights, fast scrolling, resizing, restored scroll position and keyboard focus when rows unmount.

## Provenance

[TanStack/virtual](https://github.com/TanStack/virtual) · [Upstream docs](https://tanstack.com/virtual) · [MIT](../../licenses/tanstack-virtual.txt)

Version `3.15.4`

Snapshot `2453a19f46be4a43eae06e878c832f725ed51c41c1bc3f576881ca7f7c6cda07` · synced 2026-12-21
