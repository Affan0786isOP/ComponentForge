# dnd kit

A drag-and-drop context for React.

## Use when

Use when draggable and droppable regions need one shared interaction boundary.

## Avoid when

Avoid for simple up/down buttons. A context alone supplies no sortable list or persistence.

## Available components

- [dndkit/dnd-context](../components/dndkit/dnd-context.md) — Drag context

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@dnd-kit/core@6.3.1`
- **Peer ranges** `react >=16.8.0`, `react-dom >=16.8.0`

Check the selected guide for item-specific additions.

## Integration

Provide stable IDs. Add draggable and droppable hooks from the core package and update host state on a valid drop. Offer a keyboard alternative.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Check touch, keyboard moves, cancellation, announcements, focus retention and drops outside a target.

## Provenance

[clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) · [Upstream docs](https://dndkit.com) · [MIT](../../licenses/dndkit.txt)

Version `6.3.1`

Snapshot `7d24fd538625ef0fe198fe5d2c1cf54db474b7c0b2861de4e9338ecde8ccb29f` · synced 2026-12-21
