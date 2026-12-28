"use client"

import { useState } from "react"
import {
  Chart,
  ChartBars,
  ChartDistribution,
  ChartHeader,
  ChartLegend,
  ChartLines,
  ChartTitle,
  type ChartPalette,
} from "@minthe-ui/ui/chart"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const SERIES = [
  { key: "assistant", label: "Assistant" },
  { key: "agent", label: "Agent" },
]

const DATA = [
  { date: "2026-11-25", values: { agent: 4100, assistant: 10100 } },
  { date: "2026-11-26", values: { agent: 3800, assistant: 10900 } },
  { date: "2026-11-27", values: { agent: 4300, assistant: 11400 } },
  { date: "2026-11-28", values: { agent: 1900, assistant: 6900 } },
  { date: "2026-11-29", values: { agent: 2000, assistant: 6400 } },
  { date: "2026-11-30", values: { agent: 4500, assistant: 12900 } },
  { date: "2026-12-01", values: { agent: 5400, assistant: 12100 } },
]

type ChartKind = "Bars" | "Lines" | "Distribution"

const chartComponents = {
  Bars: ChartBars,
  Lines: ChartLines,
  Distribution: ChartDistribution,
}

const code = `import { Chart, ChartBars, ChartHeader, ChartLegend, ChartTitle } from "@minthe-ui/ui/chart";

const SERIES = [
  { key: "assistant", label: "Assistant" },
  { key: "agent", label: "Agent" },
];

const DATA = [
  { date: "2026-11-25", values: { agent: 4100, assistant: 10100 } },
  { date: "2026-11-26", values: { agent: 3800, assistant: 10900 } },
  { date: "2026-11-27", values: { agent: 4300, assistant: 11400 } },
  { date: "2026-11-28", values: { agent: 1900, assistant: 6900 } },
  { date: "2026-11-29", values: { agent: 2000, assistant: 6400 } },
  { date: "2026-11-30", values: { agent: 4500, assistant: 12900 } },
  { date: "2026-12-01", values: { agent: 5400, assistant: 12100 } },
];

<Chart className="w-full" data={DATA} series={SERIES}>
  <ChartHeader>
    <ChartTitle>Requests</ChartTitle>
  </ChartHeader>
  <ChartBars />
  <ChartLegend />
</Chart>`

export function ChartPlayground() {
  const [chart, setChart] = useState<ChartKind>("Bars")
  const [palette, setPalette] = useState<ChartPalette>("distinct")
  const [legend, setLegend] = useState(true)
  const [loading, setLoading] = useState(false)
  const Plot = chartComponents[chart]

  return (
    <PlaygroundPanel
      ariaLabel="Chart playground preview"
      language="tsx"
      code={code}
      preview={
        <Chart
          className="w-full"
          data={DATA}
          loading={loading}
          palette={palette}
          series={SERIES}
        >
          <ChartHeader>
            <ChartTitle>Requests</ChartTitle>
          </ChartHeader>
          <Plot />
          {legend ? <ChartLegend /> : null}
        </Chart>
      }
      controls={[
        {
          type: "select",
          label: "chart",
          value: chart,
          options: [
            { label: "Bars", value: "Bars" },
            { label: "Lines", value: "Lines" },
            { label: "Distribution", value: "Distribution" },
          ],
          onChange: (value) => setChart(value as ChartKind),
        },
        {
          type: "segmented",
          label: "palette",
          value: palette,
          options: [
            { label: "distinct", value: "distinct" },
            { label: "related", value: "related" },
          ],
          onChange: (value) => setPalette(value as ChartPalette),
        },
        {
          type: "switch",
          label: "legend",
          checked: legend,
          onChange: setLegend,
        },
        {
          type: "switch",
          label: "loading",
          checked: loading,
          onChange: setLoading,
        },
      ]}
    />
  )
}
