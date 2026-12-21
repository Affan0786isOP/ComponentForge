# Analytics dashboard

## Minimum

Start with host metrics, a time range and accessible values. For a trend choose one [Recharts line chart](../components/recharts/line-chart.md) for standard reporting or [Bklit UI line chart](../components/bklit/line-chart.md) when animation matters. Keep the current chart library if it covers the requirement.

## Optional additions

Add a [table model](../components/tanstack-table/use-react-table.md) for details that need interactive sorting. A small semantic table usually suffices. Use [state indicators](../components/animated-icons.md) beside visible loading and failure messages.

## Integration and gaps

Share the filtered dataset, locale formatters, date range and selection between the chart and rows. Reuse Bklit's Motion dependency where compatible. Avoid a second chart renderer. The host owns queries, aggregation, KPI cards and any chart type beyond lines.

## Verify

Compare plotted values with the data table. Test missing points, empty periods, loading, narrow widths and keyboard access to filters. Provide text summaries and reduce animation on request. Measure a realistic date range before adding virtualization.
