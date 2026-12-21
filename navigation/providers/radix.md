# Radix

A headless dialog namespace for custom overlays.

## Use when

Use for modal semantics when the host owns presentation.

## Avoid when

Avoid nesting focus traps or treating this entry as a general control library.

## Available components

- [radix/dialog](../components/radix/dialog.md) — Dialog

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `radix-ui@1.9.1`
- **Peer ranges** `react ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc`, `react-dom ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc`, `@types/react *` (optional upstream), `@types/react-dom *` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Compose Root, Trigger, Portal, Overlay and Content. Supply Title, Description, Close and a visible focus style.

## Alternatives

[shadcn](shadcn.md). Confirm the specific capability before switching.

## Verification

Check initial focus, Tab containment, Escape, scroll locking and focus restoration.

## Provenance

[radix-ui/primitives](https://github.com/radix-ui/primitives) · [Upstream docs](https://www.radix-ui.com) · [MIT](../../licenses/radix.txt)

Version `1.9.1`

Snapshot `4d1c2bd2eaed699e6e166da5f7a57bc71d0d49cdc61a65ec21a6ce73016e8245` · synced 2026-12-21
