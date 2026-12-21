# Dialogs and positioning

For a modal, choose a single focus and dismissal owner.

- [shadcn dialog](../components/shadcn/dialog.md) includes styled parts, a button and an icon dependency. Choose it for a matching Tailwind system.
- [Radix dialog](../components/radix/dialog.md) supplies headless parts when you own the appearance. The styled dialog already uses Radix.
- [Floating UI](../components/floating/use-floating.md) positions content relative to a trigger. A tooltip or popover still needs open state, keyboard semantics, dismissal and a suitable role.

These integrations require React. Prefer a tested host overlay or a labeled native dialog for vanilla. Verify focus restoration and viewport edges. Hover alone excludes keyboard and touch users.
