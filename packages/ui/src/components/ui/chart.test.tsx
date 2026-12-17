import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Chart,
  ChartBars,
  ChartDistribution,
  ChartFunnel,
  ChartHeader,
  ChartLegend,
  ChartLines,
  ChartSankey,
  ChartTitle,
  type ChartSankeyColumn,
  type ChartSankeyLink,
  type ChartSeries,
  type ChartStackedDatum,
} from "./chart"

const SERIES: ChartSeries[] = [
  { key: "visits", label: "Visits" },
  { key: "signups", label: "Signups" },
]

const DATA: ChartStackedDatum[] = [
  { date: "2026-11-30", values: { visits: 10, signups: 2 } },
  { date: "2026-12-01", values: { visits: 24, signups: 5 } },
]

describe("Chart", () => {
  it("renders the card, header, title, and legend", () => {
    const { container } = render(
      <Chart data={DATA} series={SERIES}>
        <ChartHeader>
          <ChartTitle>Traffic</ChartTitle>
        </ChartHeader>
        <ChartBars />
        <ChartLegend />
      </Chart>
    )

    const root = container.querySelector('[data-slot="chart"]') as HTMLElement
    expect(root.tagName).toBe("FIGURE")
    expect(root).toHaveAttribute("data-component-item", "chart")
    expect(screen.getByText("Traffic").tagName).toBe("SPAN")
    expect(screen.getByText("Traffic")).toHaveAttribute(
      "data-slot",
      "chart-title"
    )
    expect(
      container.querySelector('[data-component-item="chart-bars"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-component-item="chart-legend"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-component-item="chart-legend-item-label"]')
    ).toHaveTextContent("Visits")
  })

  it("renders lines and distribution plots", () => {
    const { container, rerender } = render(
      <Chart data={DATA} series={SERIES}>
        <ChartLines />
      </Chart>
    )
    expect(
      container.querySelector('[data-component-item="chart-lines"]')
    ).toBeInTheDocument()
    expect(
      container.querySelector('[data-component-item="chart-plot"]')
    ).toBeInTheDocument()

    rerender(
      <Chart data={DATA} series={SERIES}>
        <ChartDistribution />
      </Chart>
    )
    expect(
      container.querySelector('[data-component-item="chart-distribution"]')
    ).toBeInTheDocument()
  })

  it("renders an empty state or a skeleton", () => {
    const { rerender } = render(
      <Chart data={[]} series={SERIES} empty="No data yet.">
        <ChartBars />
        <ChartLegend />
      </Chart>
    )
    expect(screen.getByRole("status")).toHaveTextContent("No data yet.")

    rerender(
      <Chart data={DATA} series={SERIES} loading>
        <ChartBars />
      </Chart>
    )
    expect(document.querySelector('[data-slot="skeleton"]')).toBeInTheDocument()
  })

  it("renders a funnel with stage conversion", () => {
    const { container } = render(
      <Chart
        stages={[
          { key: "visitors", label: "Visitors", value: 1000 },
          { key: "signups", label: "Signups", value: 250 },
        ]}
      >
        <ChartFunnel aria-label="Signup funnel" />
      </Chart>
    )

    expect(
      screen.getByRole("img", { name: "Signup funnel" })
    ).toBeInTheDocument()
    expect(screen.getByText("Visitors")).toBeInTheDocument()
    expect(screen.getByText("Signups")).toBeInTheDocument()
    expect(
      container.querySelectorAll('[data-component-item="chart-funnel-step"]')
    ).toHaveLength(2)
  })

  it("renders a sankey from columns and links", () => {
    const columns: ChartSankeyColumn[] = [
      { nodes: [{ key: "docs", label: "Docs" }] },
      { nodes: [{ key: "signup", label: "Signups" }] },
    ]
    const links: ChartSankeyLink[] = [{ from: "docs", to: "signup", value: 40 }]
    const { container } = render(
      <Chart columns={columns} links={links}>
        <ChartSankey aria-label="Journey" />
      </Chart>
    )

    expect(
      container.querySelector('[data-component-item="chart-sankey"]')
    ).toBeInTheDocument()
    expect(screen.getByText("Docs")).toBeInTheDocument()
    expect(screen.getByText("Signups")).toBeInTheDocument()
  })
})
