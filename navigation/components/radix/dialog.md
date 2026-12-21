# Radix · Dialog

`radix/dialog` · `1.9.1` · [provider and alternatives](../../providers/radix.md)

A headless dialog namespace for custom overlays. Use for modal semantics when the host owns presentation.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `radix-ui@1.9.1`
- **Peer ranges** `react ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc`, `react-dom ^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc`, `@types/react *` (optional upstream), `@types/react-dom *` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/radix/dialog/) with its relative paths and notices.

- [Entry · dialog.tsx](../../../distribution/radix/dialog/dialog.tsx)
- [LICENSE.txt](../../../distribution/radix/dialog/LICENSE.txt)

Preserve the [license](../../../licenses/radix.txt), local edits and snapshot `4d1c2bd2eaed699e6e166da5f7a57bc71d0d49cdc61a65ec21a6ce73016e8245`.

## Integration

Compose Root, Trigger, Portal, Overlay and Content. Supply Title, Description, Close and a visible focus style. Avoid nesting focus traps or treating this entry as a general control library.

Example inside the host component, using host data and handlers

```tsx
<Dialog.Root><Dialog.Trigger>Open</Dialog.Trigger>{content}</Dialog.Root>
```

## Verification

Build in the host. Check initial focus, Tab containment, Escape, scroll locking and focus restoration.
