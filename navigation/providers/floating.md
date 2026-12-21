# Floating UI

Anchored positioning through the useFloating hook.

## Use when

Use for custom popovers that need to follow a reference element.

## Avoid when

Avoid for a complete dialog or when an existing overlay already manages positioning.

## Available components

- [floating/use-floating](../components/floating/use-floating.md) — Floating position

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@floating-ui/react@0.27.20`
- **Peer ranges** `react >=17.0.0`, `react-dom >=17.0.0`

Check the selected guide for item-specific additions.

## Integration

Bind refs.setReference and refs.setFloating, apply floatingStyles and configure updates while open. Supply dismissal, roles and focus behavior separately.

## Alternatives

[Radix](radix.md). Confirm the specific capability before switching.

## Verification

Test viewport edges, scrolling ancestors, zoom, keyboard dismissal and cleanup on unmount.

## Provenance

[floating-ui/floating-ui](https://github.com/floating-ui/floating-ui) · [Upstream docs](https://floating-ui.com) · [MIT](../../licenses/floating.txt)

Version `0.27.20`

Snapshot `027ff2bea4a40ac7a4b446897dfc50d8e5872a0b21f01fa1be8fe141a2bdd792` · synced 2026-12-21
