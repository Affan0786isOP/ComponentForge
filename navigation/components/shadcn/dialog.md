# shadcn · Styled dialog

`shadcn/dialog` · `d8a66330abb31b472c88f5a90031a7c61496be586b1d4e80967634562e6b1450` · [provider and alternatives](../../providers/shadcn.md)

Styled button and modal source that the host can own. Use when Tailwind and semantic theme tokens already fit the design system.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `class-variance-authority@0.7.1`, `radix-ui@1.9.1`, `clsx@2.1.1`, `tailwind-merge@3.7.3`, `lucide-react@1.94.0`
- Configure Tailwind and host theme tokens.

## Implementation

Copy the [complete directory](../../../distribution/shadcn/dialog/) with its relative paths and notices.

- [Entry · dialog.tsx](../../../distribution/shadcn/dialog/dialog.tsx)
- [utils.ts](../../../distribution/shadcn/dialog/utils.ts)
- [button.tsx](../../../distribution/shadcn/dialog/button.tsx)
- [LICENSE.txt](../../../distribution/shadcn/dialog/LICENSE.txt)

Preserve the [license](../../../licenses/shadcn.txt), local edits and snapshot `14d276f0681d12589f8cc0c8991358cc8e7b5741527fe520a99422365c58e0d7`.

## Integration

Scan the copied files in Tailwind and map foreground, background, primary, ring and border tokens. Keep the local class helper. Avoid replacing a compatible button or mounting a second dialog primitive.

Example inside the host component, using host data and handlers

```tsx
<Dialog><DialogTrigger>Open</DialogTrigger><DialogContent><DialogTitle>Details</DialogTitle><DialogDescription>Review changes</DialogDescription></DialogContent></Dialog>
```

## Verification

Build in the host. Check variants, disabled and focus states, dark mode, and focus return after dismissal.
