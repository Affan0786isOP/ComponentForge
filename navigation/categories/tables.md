# Tables and data grids

Start with a semantic HTML table for static rows. For interactive React data choose the [TanStack Table model](../components/tanstack-table/use-react-table.md) to coordinate rows and columns. This pin exposes `useTable`. Check examples against the pinned major version.

For large lists add [TanStack Virtual](../components/tanstack-virtual/use-virtualizer.md) only after measuring rendering cost. It handles visibility, leaving sorting and filtering to the data model.

Neither entry ships a styled spreadsheet. Implement controls, headers, keyboard behavior, stable IDs and empty states. Use server pagination or a native table when the host lacks React or a scroll window would obscure focus.
