# Authentication form

## Minimum

Use a host form with explicit labels, correct autocomplete attributes and one submit action. For complex React validation consider [React Hook Form](../components/rhf/use-form.md). Choose a [styled button](../components/shadcn/button.md) only if a native or host submit button is insufficient.

## Optional additions

Show a [CSS loading indicator](../components/animated-icons.md) next to persistent text. Reuse an existing [toaster](../components/sonner/toaster.md) for nonessential confirmation only.

## Integration and gaps

Keep one form state owner. Share the host validation schema and submit handler. Use native validation for simple flows to avoid extra packages. The host identity system must supply authentication, session handling, server validation, error policy and recovery. No sign-in service or complete credential field kit is included.

## Verify

Test password managers, paste, keyboard submission, slow responses, rejected input, retries and double submits. Link field errors to their inputs, announce status once and keep focus predictable. Avoid loading animation or icon libraries for a single status change.
