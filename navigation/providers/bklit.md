# Bklit UI

Animated time-series line charts with local chart utilities.

## Use when

Use for motion-led trends when the host can accommodate D3 and Motion.

## Avoid when

Avoid for static summaries, unrelated chart types or hosts with an adequate chart stack.

## Available components

- [bklit/line-chart](../components/bklit/line-chart.md) — Animated line chart

## Requirements

- React 18+ web host with React DOM and a client boundary. Respect narrower peer ranges.
- **Pinned packages** `d3-scale@4.0.3`, `d3-array@3.2.5`, `d3-shape@3.2.1`, `@types/d3-array@3.2.2`, `@types/d3-scale@4.0.9`, `@types/d3-shape@3.2.0`, `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`
- Configure Tailwind and host theme tokens.

Check the selected guide for item-specific additions.

## Integration

Keep the nested directories intact. Give the parent measurable dimensions. Map dates and numeric series to the chosen data key.

## Alternatives

[Recharts](recharts.md). Confirm the specific capability before switching.

## Verification

Check resizing, missing data, empty and loading states, keyboard access to equivalent values, reduced motion and bundle cost.

## Provenance

[bklit/bklit-ui](https://github.com/bklit/bklit-ui) · [Upstream docs](https://ui.bklit.com) · [MIT](../../licenses/bklit.txt)

Source digest `671a8d16a800823296867bc20e8bb9bb2e3a512795f21950396acdaf538d8686`

Snapshot `dcceec6e556922aa62e8ffc85cf9ec130e0f2483f63d1eef0cd0d30eaf17ec27` · synced 2026-12-21
