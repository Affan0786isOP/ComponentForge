# Performance

Use the host's bundle and interaction budget. Compare a production build of the relevant route before and after integration. Separate transferred code, parsed size and runtime cost.

- Reuse an existing implementation or library. Import the [named icon](../icons/README.md) only. Check the resulting chunk instead of assuming unused exports disappear.
- Prefer CSS for a simple transition. Avoid competing motion engines or layout measurements on every frame.
- Keep one chart stack. Test with representative data, narrow widths and repeated resizes. Consider downsampling or a table when exact values matter.
- Measure scrolling before adding [virtualization](../components/tanstack-virtual/use-virtualizer.md). Check keyboard focus and variable heights.
- Lazy-load [3D](../components/r3f/cube.md) outside the critical path. Reserve dimensions, cap work on constrained devices and release resources on unmount.

Test slow loading, empty states, repeated navigation and reduced motion. If the cost exceeds the budget, explain which dependency or behavior is responsible and fall back to the smallest compatible approach.
