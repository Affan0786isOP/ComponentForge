# Tailwind and theme tokens

For [shadcn](../providers/shadcn.md), [Magic UI](../providers/magicui.md) or [Bklit UI](../providers/bklit.md), inspect the active stylesheet, Tailwind version, source scanning and host tokens. Check the closest styled control before adding utilities.

1. Include the selected source directory in class discovery using the host version's configuration. Check generated CSS in a production build.
2. Map semantic variables such as background, foreground, border, primary and ring to existing light and dark tokens. Match the host dark variant and ensure portal content inherits the right scope.
3. Keep the supplied relative class helper or verify that an existing helper has compatible class merging. Check the pinned clsx and tailwind-merge versions.
4. Check animation utility availability. Supply minimal local styles for missing classes when appropriate.

Avoid replacing a global stylesheet, adding a second reset or changing the entire theme for one component. Without Tailwind, a [headless dialog](../components/radix/dialog.md) or [accessible button](../components/react-aria/button.md) may be cheaper to style. Verify focus rings, disabled states, contrast, clipping and reduced motion.
