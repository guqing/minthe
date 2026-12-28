"use client"

import { Chart } from "@minthe-ui/ui/chart";
import type {
  ChartSankeyColumn,
  ChartSankeyLink,
} from "@minthe-ui/ui/chart";

const COLUMNS: ChartSankeyColumn[] = [
  {
    nodes: [
      { key: "home", label: "/" },
      { key: "quickstart", label: "/quickstart" },
    ],
  },
  {
    nodes: [
      { key: "install", label: "/install" },
      { key: "api", label: "/api-reference/introduction" },
    ],
  },
];

const LINKS: ChartSankeyLink[] = [
  { from: "home", to: "install", value: 4200 },
  { from: "home", to: "api", value: 2600 },
  { from: "quickstart", to: "install", value: 3100 },
];

const SankeyExample = () => (
  <Chart.Root className="w-full" columns={COLUMNS} links={LINKS}>
    <Chart.Header>
      <Chart.Title>Reader journey</Chart.Title>
    </Chart.Header>
    <Chart.Sankey aria-label="Reader journey" />
  </Chart.Root>
);

export default SankeyExample;
