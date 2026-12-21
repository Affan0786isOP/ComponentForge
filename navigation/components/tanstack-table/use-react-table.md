# TanStack Table · Table model

`tanstack-table/use-react-table` · `9.3.3` · [provider and alternatives](../../providers/tanstack-table.md)

A headless table model for React rows and columns. Use when sorting, filtering or pagination requires coordinated state.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@tanstack/react-table@9.3.3`
- **Peer ranges** `react >=18`

## Implementation

Copy the [complete directory](../../../distribution/tanstack-table/use-react-table/) with its relative paths and notices.

- [Entry · use-react-table.tsx](../../../distribution/tanstack-table/use-react-table/use-react-table.tsx)
- [LICENSE.txt](../../../distribution/tanstack-table/use-react-table/LICENSE.txt)

Preserve the [license](../../../licenses/tanstack-table.txt), local edits and snapshot `86f1ac2310f7c819fbee134005540b192dfb0afc448653987d3c75556e9ff716`.

## Integration

Supply stable data, column accessors and the required features. Render semantic headers and cells in the host. Wire sorting and filtering explicitly. Avoid for static data. The historical ID contains use-react-table but this pin exports useTable.

Example inside the host component, using host data and handlers

```tsx
const table = useTable({ features: {}, data: rows, columns: [{ accessorKey: "value" }] })
```

## Verification

Build in the host. Check sort order, aria-sort, empty results, row identity, pagination and mobile overflow.
