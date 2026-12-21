# Recharts · Line chart

`recharts/line-chart` · `3.11.3` · [provider and alternatives](../../providers/recharts.md)

A LineChart export for conventional React graphs. Use for a labeled trend with ordinary series and axes.

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `recharts@3.11.3`, `react-is@19.3.1`
- **Peer ranges** `react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-is ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-dom ^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `@types/react *` (optional upstream)

## Implementation

Copy the [complete directory](../../../distribution/recharts/line-chart/) with its relative paths and notices.

- [Entry · line-chart.tsx](../../../distribution/recharts/line-chart/line-chart.tsx)
- [LICENSE.txt](../../../distribution/recharts/line-chart/LICENSE.txt)

Preserve the [license](../../../licenses/recharts.txt), local edits and snapshot `ab350dbcb7081c400490809418a5e9989fc3d45e2426ff4277093b2792238983`.

## Integration

Set explicit dimensions or a sized responsive parent. Import Line and any axes separately from recharts. Align react-is with the host React version. Avoid adding a parallel chart stack or assuming this export includes the series components.

Example inside the host component, using host data and handlers

```tsx
<LineChart width={320} height={160} data={rows}><Line dataKey="value" isAnimationActive={!reduce} /></LineChart>
```

## Verification

Build in the host. Check axes at mobile widths, long labels, empty data, an equivalent text or table view and disabled animation under reduced motion.
