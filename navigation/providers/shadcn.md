# shadcn

Styled button and modal source that the host can own.

## Use when

Use when Tailwind and semantic theme tokens already fit the design system.

## Avoid when

Avoid replacing a compatible button or mounting a second dialog primitive.

## Available components

- [shadcn/button](../components/shadcn/button.md) — Styled button
- [shadcn/dialog](../components/shadcn/dialog.md) — Styled dialog

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `class-variance-authority@0.7.1`, `radix-ui@1.9.1`, `clsx@2.1.1`, `tailwind-merge@3.7.3`
- Configure Tailwind and host theme tokens.

Check the selected guide for item-specific additions.

## Integration

Scan the copied files in Tailwind and map foreground, background, primary, ring and border tokens. Keep the local class helper.

## Alternatives

[React Aria](react-aria.md) · [Radix](radix.md). Confirm the specific capability before switching.

## Verification

Check variants, disabled and focus states, dark mode, and focus return after dismissal.

## Provenance

[shadcn-ui/ui](https://github.com/shadcn-ui/ui) · [Upstream docs](https://ui.shadcn.com) · [MIT](../../licenses/shadcn.txt)

Source digest `d8a66330abb31b472c88f5a90031a7c61496be586b1d4e80967634562e6b1450`

Snapshot `14d276f0681d12589f8cc0c8991358cc8e7b5741527fe520a99422365c58e0d7` · synced 2026-12-21
