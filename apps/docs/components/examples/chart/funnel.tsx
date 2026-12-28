"use client"

import { Chart } from "@minthe-ui/ui/chart";
import type { ChartFunnelStage } from "@minthe-ui/ui/chart";

const STAGES: ChartFunnelStage[] = [
  { key: "searched", label: "Searched", value: 9340 },
  { key: "clicked", label: "Clicked", value: 5120 },
  { key: "read", label: "Read", value: 4410 },
];

const FunnelExample = () => (
  <Chart.Root className="w-full" paletteIndex={1} stages={STAGES}>
    <Chart.Header>
      <Chart.Title>Search funnel</Chart.Title>
    </Chart.Header>
    <Chart.Funnel aria-label="Search funnel" />
  </Chart.Root>
);

export default FunnelExample;
