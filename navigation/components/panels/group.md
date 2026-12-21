# React Resizable Panels · Panel group

`panels/group` · `4.27.6` · [provider and alternatives](../../providers/panels.md)

A resizable panel group for split workspaces. Use when users benefit from adjusting the proportions of adjacent panes.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-resizable-panels@4.27.6`
- **Peer ranges** `react ^18.0.0 || ^19.0.0`, `react-dom ^18.0.0 || ^19.0.0`, `@types/react ^18.2.6 || ^19.0.0` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/panels/group/) with its relative paths and notices.

- [Entry · group.tsx](../../../distribution/panels/group/group.tsx)
- [LICENSE.txt](../../../distribution/panels/group/LICENSE.txt)

Preserve the [license](../../../licenses/panels.txt), local edits and snapshot `ffe7617958475d020b0c88a017266119c59a4f750aae796ce3e658348e5a18e4`.

## Integration

Place Panel children and Separator controls from react-resizable-panels inside Group. Define orientation, size constraints and a compact layout. Avoid for a fixed grid or a narrow screen that needs a single pane.

Example inside the host component, using host data and handlers

```tsx
<Group orientation="horizontal"><Panel>List</Panel><Separator /><Panel>Details</Panel></Group>
```

## Verification

Build in the host. Resize by keyboard and pointer. Check minimum sizes, focus on separators, persistence and collapse at small widths.
