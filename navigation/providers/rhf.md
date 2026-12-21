# React Hook Form

Form state, registration and validation through useForm.

## Use when

Use for multiple fields, error state and controlled submission.

## Avoid when

Avoid a second form state manager or adding a resolver to a simple native form without need.

## Available components

- [rhf/use-form](../components/rhf/use-form.md) — Form state

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-hook-form@7.94.0`
- **Peer ranges** `react ^16.8.0 || ^17 || ^18 || ^19`, `@types/react *` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Register labeled fields and use handleSubmit. Associate inline errors with fields and handle server errors in the host.

## Alternatives

Prefer a compatible host or native solution. For a gap, scope a local implementation.

## Verification

Exercise invalid submissions, error focus, keyboard submit, pending state, retries and duplicate submit protection.

## Provenance

[react-hook-form/react-hook-form](https://github.com/react-hook-form/react-hook-form) · [Upstream docs](https://react-hook-form.com) · [MIT](../../licenses/rhf.txt)

Version `7.94.0`

Snapshot `a39f7e61debef49fabd51340d15e9295d961e119e4cac1cbe45010db3c54e3af` · synced 2026-12-21
