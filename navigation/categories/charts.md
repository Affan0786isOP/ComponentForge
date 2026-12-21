# Charts

Choose a line chart only when the data supports a trend. Both integrations need React.

- [Bklit UI line chart](../components/bklit/line-chart.md) includes animated time-series source and utilities. Check D3, Motion and Tailwind compatibility first.
- [Recharts line chart](../components/recharts/line-chart.md) exposes the conventional chart container. Add series and axes from the same package. Reuse an installed chart library when it fits.

Avoid loading both chart stacks. Test narrow widths, missing data, loading, color contrast, reduced motion and access to exact values. Supply a summary or semantic table. No bar, pie or stock dashboard implementation is indexed. For those requests use a supported host chart or explain the gap.
