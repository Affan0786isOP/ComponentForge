# Admin dashboard

## Minimum

Start with the host shell, navigation and a record list. For complex React tables choose the [TanStack Table model](../components/tanstack-table/use-react-table.md). Use a [headless dialog](../components/radix/dialog.md) or [styled dialog](../components/shadcn/dialog.md) for a scoped confirmation when appropriate.

## Optional additions

[Resizable panels](../components/panels/group.md) can expose details beside the list. Use [form state](../components/rhf/use-form.md) for complex edits and a single [toaster](../components/sonner/toaster.md) for successful changes.

## Integration and gaps

Share stable record IDs, pending state, one focus manager and the host data cache. The styled dialog already depends on Radix. Avoid parallel overlay implementations. The host owns permissions, server actions, audit records, routing and conflict resolution.

## Verify

Test authorization states, canceled edits, failed saves, empty lists and returning focus after a record is removed. Check keyboard resizing and mobile collapse. Prefer pagination before virtualizing large interactive rows.
