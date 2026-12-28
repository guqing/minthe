"use client"

import { Chart } from "@minthe-ui/ui/chart";
import type { ChartSeries, ChartStackedDatum } from "@minthe-ui/ui/chart";

const SERIES: ChartSeries[] = [
  { key: "assistant", label: "Assistant" },
  { key: "agent", label: "Agent" },
];

const DATA: ChartStackedDatum[] = [
  { date: "2026-11-30", values: { agent: 4500, assistant: 12_900 } },
  { date: "2026-12-01", values: { agent: 5400, assistant: 12_100 } },
];

const DistributionExample = () => (
  <Chart.Root className="w-full" data={DATA} series={SERIES}>
    <Chart.Header>
      <Chart.Title>Requests</Chart.Title>
    </Chart.Header>
    <Chart.Distribution />
    <Chart.Legend />
  </Chart.Root>
);

export default DistributionExample;
