# Pricing page

## Minimum

Render plans, comparable features and prices from one host dataset. Use links for navigation and a [styled button](../components/shadcn/button.md) or [accessible button](../components/react-aria/button.md) for in-place actions only.

## Optional additions

Use a native radio group for billing periods. Add a [dialog](../components/radix/dialog.md) for requested details when an inline disclosure would be awkward. A [table model](../components/tanstack-table/use-react-table.md) is useful only for genuinely interactive comparisons.

## Integration and gaps

Reuse formatting, currency and plan identifiers across cards and comparison rows. Prefer a semantic table over a new data-grid dependency for a fixed matrix. Checkout, billing, price calculations and entitlement checks stay with the host.

## Verify

Give rows and columns meaningful headers. Announce price period changes, keep plan actions distinguishable and avoid relying on color to signal selection. Check rounding, long localized labels, keyboard access, horizontal overflow and layout shifts during updates.
