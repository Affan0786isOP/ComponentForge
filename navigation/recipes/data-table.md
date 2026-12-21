# Searchable, sortable table

## Minimum

Use a labeled search input and semantic table. For a React table that needs coordinated state, start from [TanStack Table](../components/tanstack-table/use-react-table.md). The current adapter exports `useTable`. Supply stable columns, row IDs, filtering and sort controls.

## Optional additions

Add [TanStack Virtual](../components/tanstack-virtual/use-virtualizer.md) only after profiling. For row reordering, [dnd kit](../components/dndkit/dnd-context.md) provides context. Keep keyboard move controls available.

## Integration and gaps

Use one filtered and sorted row model. Reset invalid pages after a filter change. Decide whether the client or server owns filtering and ordering. Virtualization can reuse the model but needs separate measurement. The host supplies data fetching, persistence, row markup and any spreadsheet editing behavior.

## Verify

Test empty and partial results, stable sorting, search clearing and restored focus. Label column controls and expose sort direction with aria-sort. Verify scrolling, zoom and keyboard reachability with large inputs. Fall back to pagination when windowing breaks access.
