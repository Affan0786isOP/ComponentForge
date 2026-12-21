# Recharts

A LineChart export for conventional React graphs.

## Use when

Use for a labeled trend with ordinary series and axes.

## Avoid when

Avoid adding a parallel chart stack or assuming this export includes the series components.

## Available components

- [recharts/line-chart](../components/recharts/line-chart.md) — Line chart

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `recharts@3.11.3`, `react-is@19.3.1`
- **Peer ranges** `react ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-is ^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `react-dom ^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, `@types/react *` (optional upstream)

Check the selected guide for item-specific additions.

## Integration

Set explicit dimensions or a sized responsive parent. Import Line and any axes separately from recharts. Align react-is with the host React version.

## Alternatives

[Bklit UI](bklit.md). Confirm the specific capability before switching.

## Verification

Check axes at mobile widths, long labels, empty data, an equivalent text or table view and disabled animation under reduced motion.

## Provenance

[recharts/recharts](https://github.com/recharts/recharts) · [Upstream docs](https://recharts.org) · [MIT](../../licenses/recharts.txt)

Version `3.11.3`

Snapshot `ab350dbcb7081c400490809418a5e9989fc3d45e2426ff4277093b2792238983` · synced 2026-12-21
