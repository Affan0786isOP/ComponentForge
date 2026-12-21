# Sonner · Toaster

`sonner/toaster` · `2.0.8` · [provider and alternatives](../../providers/sonner.md)

A shared renderer for transient toast notifications. Use for brief nonblocking confirmations.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `sonner@2.0.8`
- **Peer ranges** `react ^18.0.0 || ^19.0.0 || ^19.0.0-rc`, `react-dom ^18.0.0 || ^19.0.0 || ^19.0.0-rc`, `@types/react ^18.0.0 || ^19.0.0` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/sonner/toaster/) with its relative paths and notices.

- [Entry · toaster.tsx](../../../distribution/sonner/toaster/toaster.tsx)
- [LICENSE.txt](../../../distribution/sonner/toaster/LICENSE.txt)

Preserve the [license](../../../licenses/sonner.txt), local edits and snapshot `e1a01f2ab842b25f7c482af0b1ed35a74896d2d4fe4184b5253524de6f080428`.

## Integration

Mount one Toaster in a persistent client layout. Import toast separately from sonner and trigger it after successful actions. Avoid duplicate renderers and toast-only validation errors. Keep important messages in the page.

Example inside the host component, using host data and handlers

```tsx
<Toaster />
```

## Verification

Build in the host. Navigate between pages and check for duplicate announcements, obscured actions, dismissal and reduced motion.
