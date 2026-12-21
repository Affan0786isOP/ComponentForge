# React Hook Form · Form state

`rhf/use-form` · `7.94.0` · [provider and alternatives](../../providers/rhf.md)

Form state, registration and validation through useForm. Use for multiple fields, error state and controlled submission.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `react-hook-form@7.94.0`
- **Peer ranges** `react ^16.8.0 || ^17 || ^18 || ^19`, `@types/react *` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/rhf/use-form/) with its relative paths and notices.

- [Entry · use-form.tsx](../../../distribution/rhf/use-form/use-form.tsx)
- [LICENSE.txt](../../../distribution/rhf/use-form/LICENSE.txt)

Preserve the [license](../../../licenses/rhf.txt), local edits and snapshot `a39f7e61debef49fabd51340d15e9295d961e119e4cac1cbe45010db3c54e3af`.

## Integration

Register labeled fields and use handleSubmit. Associate inline errors with fields and handle server errors in the host. Avoid a second form state manager or adding a resolver to a simple native form without need.

Example inside the host component, using host data and handlers

```tsx
const { register, handleSubmit, formState } = useForm()
```

## Verification

Build in the host. Exercise invalid submissions, error focus, keyboard submit, pending state, retries and duplicate submit protection.
