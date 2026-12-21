# React Aria

A press-aware accessible Button primitive.

## Use when

Use when the host needs consistent mouse, touch and keyboard activation with custom styling.

## Avoid when

Avoid wrapping a second button or wiring duplicate click and press handlers.

## Available components

- [react-aria/button](../components/react-aria/button.md) — Accessible button

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-aria-components@1.23.0`
- **Peer ranges** `react ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1`, `react-dom ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1`, `@types/react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Supply an accessible name and onPress. Style focus-visible, pressed and disabled states with host tokens.

## Alternatives

[shadcn](shadcn.md). Confirm the specific capability before switching.

## Verification

Exercise Space, Enter, pointer cancellation, disabled state, visible focus and the accessible name.

## Provenance

[adobe/react-spectrum](https://github.com/adobe/react-spectrum) · [Upstream docs](https://react-aria.adobe.com) · [Apache-2.0](../../licenses/react-aria.txt)

Version `1.23.0` · commit `dc1ebd8570b660daea0af0212b12fe1e3b348fa0`

Snapshot `3d78ccea6b4df289eb74d22eb7f0ed4af6d7bc95acf0a92fe0cc43f644c0cf68` · synced 2026-12-21
