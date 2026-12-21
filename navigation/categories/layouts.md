# Resizable and virtualized layouts

Use [React Resizable Panels](../components/panels/group.md) for adjacent panes with draggable, keyboard-operable separators. Supply the panel children and minimum sizes. Use [TanStack Virtual](../components/tanstack-virtual/use-virtualizer.md) when a long list makes too many DOM nodes.

Both require React. A resizable pane can change row heights, so remeasure if combining them. Neither supplies a responsive page shell or data fetching.

Avoid virtualization for a short feed and avoid fixed desktop splits on narrow screens. Default to CSS Grid, a stacked layout or pagination when those meet the need. Check resize, scroll restoration and focus.
