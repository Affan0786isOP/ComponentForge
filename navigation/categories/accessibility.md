# Accessible primitives

For an action use a native button or the [React Aria button](../components/react-aria/button.md). For a modal choose [Radix dialog](../components/radix/dialog.md) when styling is custom or [shadcn dialog](../components/shadcn/dialog.md) in a compatible Tailwind host. The available Radix entry covers dialogs only.

All three adapters require React. Avoid adding a primitive to repair missing labels, document structure or contrast. Fix those at the host level.

For missing patterns prefer native controls. Verify names, roles, keyboard traversal, focus return, touch, forced colors and reduced motion in context. Do not infer accessibility from the provider name.
