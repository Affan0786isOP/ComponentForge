# Sonner

A shared renderer for transient toast notifications.

## Use when

Use for brief nonblocking confirmations.

## Avoid when

Avoid duplicate renderers and toast-only validation errors. Keep important messages in the page.

## Available components

- [sonner/toaster](../components/sonner/toaster.md) — Toaster

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `sonner@2.0.8`
- **Peer ranges** `react ^18.0.0 || ^19.0.0 || ^19.0.0-rc`, `react-dom ^18.0.0 || ^19.0.0 || ^19.0.0-rc`, `@types/react ^18.0.0 || ^19.0.0` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Mount one Toaster in a persistent client layout. Import toast separately from sonner and trigger it after successful actions.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Navigate between pages and check for duplicate announcements, obscured actions, dismissal and reduced motion.

## Provenance

[emilkowalski/sonner](https://github.com/emilkowalski/sonner) · [Upstream docs](https://sonner.emilkowal.ski) · [MIT](../../licenses/sonner.txt)

Version `2.0.8` · commit `ecce1841c55e4a72dfe139a8992b56498660125e`

Snapshot `e1a01f2ab842b25f7c482af0b1ed35a74896d2d4fe4184b5253524de6f080428` · synced 2026-12-21
