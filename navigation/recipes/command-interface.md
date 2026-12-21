# Command interface

## Minimum

The catalog has no complete command palette. Reuse a tested host palette if available. Otherwise choose a [Radix dialog](../components/radix/dialog.md) for custom styling or [shadcn dialog](../components/shadcn/dialog.md) for a matching Tailwind system. Supply a labeled search input and ordinary action buttons as the baseline.

## Optional additions

Use [one icon family](../icons/README.md) for shortcuts. A [positioning hook](../components/floating/use-floating.md) fits an anchored nonmodal surface only when its separate accessibility behavior is implemented.

## Integration and gaps

Reuse one modal root, shortcut listener and command registry. The styled dialog already uses Radix. The host owns search ranking, command execution, permissions and any full combobox interaction model. Avoid virtualizing short lists.

## Verify

Check opening by button and shortcut, focus placement, filtering, no matches, keyboard choice, Escape and focus return. Announce result counts without repeated interruptions. Ensure an active option remains rendered and avoid global shortcuts inside editable fields.
