# React Aria · Accessible button

`react-aria/button` · `1.23.0` · [provider and alternatives](../../providers/react-aria.md)

A press-aware accessible Button primitive. Use when the host needs consistent mouse, touch and keyboard activation with custom styling.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-aria-components@1.23.0`
- **Peer ranges** `react ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1`, `react-dom ^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1`, `@types/react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/react-aria/button/) with its relative paths and notices.

- [Entry · button.tsx](../../../distribution/react-aria/button/button.tsx)
- [LICENSE.txt](../../../distribution/react-aria/button/LICENSE.txt)

Preserve the [license](../../../licenses/react-aria.txt), local edits and snapshot `3d78ccea6b4df289eb74d22eb7f0ed4af6d7bc95acf0a92fe0cc43f644c0cf68`.

## Integration

Supply an accessible name and onPress. Style focus-visible, pressed and disabled states with host tokens. Avoid wrapping a second button or wiring duplicate click and press handlers.

Example inside the host component, using host data and handlers

```tsx
<Button onPress={save}>Save</Button>
```

## Verification

Build in the host. Exercise Space, Enter, pointer cancellation, disabled state, visible focus and the accessible name.
