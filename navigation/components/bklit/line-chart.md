# Bklit UI · Animated line chart

`bklit/line-chart` · `671a8d16a800823296867bc20e8bb9bb2e3a512795f21950396acdaf538d8686` · [provider and alternatives](../../providers/bklit.md)

Animated time-series line charts with local chart utilities. Use for motion-led trends when the host can accommodate D3 and Motion.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `d3-scale@4.0.3`, `d3-array@3.2.5`, `d3-shape@3.2.1`, `@types/d3-array@3.2.2`, `@types/d3-scale@4.0.9`, `@types/d3-shape@3.2.0`, `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`
- Configure Tailwind and host theme tokens.

## Implementation

Copy the [complete directory](../../../distribution/bklit/line-chart/) with its relative paths and notices.

- [Entry · line-chart.tsx](../../../distribution/bklit/line-chart/line-chart.tsx)
- [utils.ts](../../../distribution/bklit/line-chart/utils.ts)
- [patterns/LICENSE-visx-pattern](../../../distribution/bklit/line-chart/patterns/LICENSE-visx-pattern)
- [LICENSE.txt](../../../distribution/bklit/line-chart/LICENSE.txt)

[All 103 source and notice files](../../../distribution/bklit/line-chart/FILES.md) · include nested folders.

Preserve the [license](../../../licenses/bklit.txt), local edits and snapshot `dcceec6e556922aa62e8ffc85cf9ec130e0f2483f63d1eef0cd0d30eaf17ec27`.

## Integration

Keep the nested directories intact. Give the parent measurable dimensions. Map dates and numeric series to the chosen data key. Avoid for static summaries, unrelated chart types or hosts with an adequate chart stack.

Example inside the host component, using host data and handlers

```tsx
<LineChart data={rows} animationDuration={reduce ? 0 : 500}><Line dataKey="value" /></LineChart>
```

## Verification

Build in the host. Check resizing, missing data, empty and loading states, keyboard access to equivalent values, reduced motion and bundle cost.
