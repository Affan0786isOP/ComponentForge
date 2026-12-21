# Dragging, sorting and gestures

Use [dnd kit context](../components/dndkit/dnd-context.md) when users move items between positions or regions. For swipe navigation prefer [Embla](../components/embla/carousel.md). For ordering data by a column use the [table model](../components/tanstack-table/use-react-table.md).

These React integrations solve different interaction problems. A drag context alone cannot reorder, save or announce a list. The host supplies targets, sensors, IDs, state transitions and cancellation.

Provide labeled move controls for keyboard and touch users. Prefer those alone for simple reordering or a non-React host. Verify that dragging does not block scrolling.
