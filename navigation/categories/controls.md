# Buttons and controls

For a standard action check the host button first. Keep one activation model per action.

- [shadcn button](../components/shadcn/button.md) provides styled variants and a class helper for a Tailwind host.
- [React Aria button](../components/react-aria/button.md) handles press interactions when the host owns styling.
- [Theme switcher](../components/theme-switcher.md) handles a specific light/dark action, including initialization before paint. It has a vanilla core.

Both provider buttons need React. Avoid nesting buttons or using an action to simulate a link. Test Enter, Space, focus and disabled behavior. For a missing switch, slider or checkbox, prefer a labeled native input or a compatible host primitive.
