# TanStack Table

A headless table model for React rows and columns.

## Use when

Use when sorting, filtering or pagination requires coordinated state.

## Avoid when

Avoid for static data. The historical ID contains use-react-table but this pin exports useTable.

## Available components

- [tanstack-table/use-react-table](../components/tanstack-table/use-react-table.md) — Table model

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `@tanstack/react-table@9.3.3`
- **Peer ranges** `react >=18`

Check the selected guide for item-specific additions.

## Integration

Supply stable data, column accessors and the required features. Render semantic headers and cells in the host. Wire sorting and filtering explicitly.

## Alternatives

[TanStack Virtual](tanstack-virtual.md). Confirm the specific capability before switching.

## Verification

Check sort order, aria-sort, empty results, row identity, pagination and mobile overflow.

## Provenance

[TanStack/table](https://github.com/TanStack/table) · [Upstream docs](https://tanstack.com/table) · [MIT](../../licenses/tanstack-table.txt)

Version `9.3.3`

Snapshot `86f1ac2310f7c819fbee134005540b192dfb0afc448653987d3c75556e9ff716` · synced 2026-12-21
