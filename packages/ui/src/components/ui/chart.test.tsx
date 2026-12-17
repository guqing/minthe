import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Chart,
  ChartFunnel,
  ChartSankey,
  ChartTimeSeries,
} from "./chart"

describe("Chart", () => {
  it("renders a figure with title, description, and children", () => {
    render(
      <Chart title="Traffic" description="Last 7 days">
        <div>Chart body</div>
      </Chart>
    )

    expect(screen.getByText("Traffic")).toHaveAttribute(
      "data-slot",
      "chart-title"
    )
    expect(screen.getByText("Last 7 days")).toHaveAttribute(
      "data-slot",
      "chart-description"
    )
    expect(screen.getByText("Chart body")).toBeInTheDocument()
  })

  it("draws a time series with legend, lines, and area", () => {
    const { container } = render(
      <ChartTimeSeries
        labels={["Mon", "Tue", "Wed"]}
        series={[
          { name: "Visits", data: [10, 24, 18] },
          { name: "Signups", data: [2, 5, 4], tone: 3 },
        ]}
        area
      />
    )

    expect(
      screen.getByRole("img", {
        name: /Time series chart with 2 series over 3 points/,
      })
    ).toBeInTheDocument()
    expect(screen.getByText("Visits")).toBeInTheDocument()
    expect(screen.getByText("Signups")).toBeInTheDocument()
    expect(screen.getByText("Mon")).toBeInTheDocument()
    expect(screen.getByText("Wed")).toBeInTheDocument()
    expect(
      container.querySelectorAll('[data-slot="chart-line"]')
    ).toHaveLength(2)
    expect(
      container.querySelectorAll('[data-slot="chart-area"]')
    ).toHaveLength(2)
    expect(
      container.querySelectorAll('[data-slot="chart-point"]')
    ).toHaveLength(6)
  })

  it("renders an empty state for a time series without data", () => {
    render(<ChartTimeSeries labels={[]} series={[]} emptyText="Nothing yet" />)
    expect(screen.getByRole("status")).toHaveTextContent("Nothing yet")
  })

  it("draws a funnel with conversion percentages", () => {
    const { container } = render(
      <ChartFunnel
        stages={[
          { label: "Visitors", value: 1000 },
          { label: "Signups", value: 250 },
          { label: "Paid", value: 50 },
        ]}
      />
    )

    expect(screen.getByText("Visitors")).toBeInTheDocument()
    expect(screen.getByText("Signups")).toBeInTheDocument()
    expect(screen.getByText("Paid")).toBeInTheDocument()
    expect(screen.getByText(/250 · 25%/)).toBeInTheDocument()
    expect(screen.getByText(/50 · 5%/)).toBeInTheDocument()
    expect(
      container.querySelectorAll('[data-slot="chart-funnel-stage"]')
    ).toHaveLength(3)
  })

  it("renders a funnel empty state", () => {
    render(<ChartFunnel stages={[]} />)
    expect(screen.getByRole("status")).toHaveTextContent("No data to display.")
  })

  it("draws a sankey with nodes and links", () => {
    const { container } = render(
      <ChartSankey
        nodes={[
          { id: "docs", label: "Docs" },
          { id: "search", label: "Search" },
          { id: "signup", label: "Signups" },
        ]}
        links={[
          { source: "docs", target: "signup", value: 40 },
          { source: "search", target: "signup", value: 60 },
        ]}
      />
    )

    expect(screen.getByText("Docs")).toBeInTheDocument()
    expect(screen.getByText("Search")).toBeInTheDocument()
    expect(screen.getByText("Signups")).toBeInTheDocument()
    expect(
      container.querySelectorAll('[data-slot="chart-node"]')
    ).toHaveLength(3)
    expect(
      container.querySelectorAll('[data-slot="chart-link"]')
    ).toHaveLength(2)
    expect(
      container.querySelector('[data-slot="chart-node"][data-node="signup"]')
    ).toHaveAttribute("data-layer", "1")
  })

  it("renders a sankey empty state when links are missing", () => {
    render(<ChartSankey links={[]} />)
    expect(screen.getByRole("status")).toBeInTheDocument()
  })
})
