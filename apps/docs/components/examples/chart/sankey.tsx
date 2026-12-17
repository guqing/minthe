"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Chart, ChartSankey, type SankeyLink, type SankeyNode } from "@minthe/ui/chart"

const NODES: SankeyNode[] = [
  { id: "docs", label: "Docs" },
  { id: "search", label: "Search" },
  { id: "referral", label: "Referral" },
  { id: "trial", label: "Trial" },
  { id: "paid", label: "Paid" },
]

const LINKS: SankeyLink[] = [
  { source: "docs", target: "trial", value: 420 },
  { source: "search", target: "trial", value: 260 },
  { source: "referral", target: "trial", value: 140 },
  { source: "docs", target: "paid", value: 180 },
  { source: "search", target: "paid", value: 90 },
  { source: "trial", target: "paid", value: 300 },
]

type SourceFilter = "all" | "docs" | "search" | "referral"

export function ChartSankeyDemo() {
  const [source, setSource] = useState<SourceFilter>("all")
  const links =
    source === "all"
      ? LINKS
      : LINKS.filter((link) => link.source === source)
  const nodeIds = new Set(
    links.flatMap((link) => [link.source, link.target])
  )
  const nodes = NODES.filter((node) => nodeIds.has(node.id))

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {(["all", "docs", "search", "referral"] as const).map((value) => (
          <Button
            key={value}
            variant={source === value ? "primary" : "secondary"}
            size="small"
            onClick={() => setSource(value)}
          >
            {value === "all" ? "All sources" : value}
          </Button>
        ))}
      </div>
      <Chart
        title="Where signups come from"
        description={
          source === "all" ? "Flows from every source" : `Flows from ${source}`
        }
      >
        <ChartSankey nodes={nodes} links={links} />
      </Chart>
    </div>
  )
}
