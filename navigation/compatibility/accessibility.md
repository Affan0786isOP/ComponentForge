# Accessibility

Check the actual user task and existing semantics before selecting a primitive. Native elements usually provide the right starting point.

- Give every interactive control a name and visible focus. Check Tab order, Enter, Space, Escape where relevant, touch and zoom. Distinguish an action from navigation.
- Give dialogs a title and suitable initial focus. Contain modal focus and restore it when closing. Tooltips need keyboard access as well as positioning.
- Associate errors with fields and announce updates once. Decorative icons should be hidden from assistive technology. Provide text for meaningful states.
- Offer keyboard alternatives to dragging, label carousel controls and preserve focus when virtual rows disappear.
- Give charts and canvases an equivalent text summary or data view. Do not rely on color, hover or movement alone.
- Honor reduced motion and forced colors. Remove nonessential movement and keep all content usable when animation is disabled.

Verify with the host's accessibility checks and manual keyboard and screen-reader testing. Document unverified devices or behavior. A provider choice alone cannot establish compliance. See [accessible primitives](../categories/accessibility.md).
