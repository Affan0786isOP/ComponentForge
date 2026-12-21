# Settings page

## Minimum

Use native controls grouped with labels and descriptions. Choose [theme switching](../components/theme-switcher.md) only for an actual appearance preference and [form state](../components/rhf/use-form.md) only when field relationships warrant it.

## Optional additions

A [React Aria button](../components/react-aria/button.md) can support an explicit save action. Pair [state indicators](../components/animated-icons.md) with a visible saving or error message. Confirm a destructive change with the existing dialog system.

## Integration and gaps

Choose a single source of truth for local and remote preferences. Reuse the theme controller and existing save queue. A native checkbox is appropriate for a Boolean preference. The theme switcher only changes appearance. The host supplies persistence, validation, account permissions and conflict recovery.

## Verify

Test keyboard navigation, meaningful grouping, unsaved changes, failed requests and reverting a value. Ensure first paint agrees with the saved theme and the page still works when storage is unavailable. Avoid a new motion runtime or repeated saves on every keystroke.
