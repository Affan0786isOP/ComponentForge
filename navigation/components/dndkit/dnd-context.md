# dnd kit · Drag context

`dndkit/dnd-context` · `6.3.1` · [provider and alternatives](../../providers/dndkit.md)

A drag-and-drop context for React. Use when draggable and droppable regions need one shared interaction boundary.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@dnd-kit/core@6.3.1`
- **Peer ranges** `react >=16.8.0`, `react-dom >=16.8.0`

## Implementation

Copy the [complete directory](../../../distribution/dndkit/dnd-context/) with its relative paths and notices.

- [Entry · dnd-context.tsx](../../../distribution/dndkit/dnd-context/dnd-context.tsx)
- [LICENSE.txt](../../../distribution/dndkit/dnd-context/LICENSE.txt)

Preserve the [license](../../../licenses/dndkit.txt), local edits and snapshot `7d24fd538625ef0fe198fe5d2c1cf54db474b7c0b2861de4e9338ecde8ccb29f`.

## Integration

Provide stable IDs. Add draggable and droppable hooks from the core package and update host state on a valid drop. Offer a keyboard alternative. Avoid for simple up/down buttons. A context alone supplies no sortable list or persistence.

Example inside the host component, using host data and handlers

```tsx
<DndContext onDragEnd={move}>{children}</DndContext>
```

## Verification

Build in the host. Check touch, keyboard moves, cancellation, announcements, focus retention and drops outside a target.
