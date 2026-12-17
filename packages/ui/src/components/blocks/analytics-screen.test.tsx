import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { AnalyticsScreen } from "./analytics-screen"

describe("AnalyticsScreen", () => {
  it("renders every analytics section, sidebar navigation and stat cards", async () => {
    const user = userEvent.setup()
    const onSectionChange = vi.fn()

    render(<AnalyticsScreen onSectionChange={onSectionChange} />)

    expect(screen.getByRole("complementary", { name: "Analytics" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { level: 1, name: "Analytics" })).toBeInTheDocument()

    const nav = screen.getByRole("navigation", { name: "Analytics sections" })
    expect(within(nav).getByRole("button", { name: "Traffic" })).toHaveAttribute(
      "aria-current",
      "true"
    )

    for (const name of [
      "Traffic",
      "Rankings",
      "Assistant",
      "Search",
      "Automations",
      "Feedback",
    ]) {
      expect(
        screen.getByRole("region", { name })
      ).toBeInTheDocument()
    }

    expect(screen.getByText("Human visitors")).toBeInTheDocument()
    expect(screen.getAllByText("Views over time").length).toBeGreaterThan(0)
    expect(screen.getByText("No automations for this deployment")).toBeInTheDocument()

    await user.click(within(nav).getByRole("button", { name: "Search" }))
    expect(onSectionChange).toHaveBeenCalledWith("search")
    expect(within(nav).getByRole("button", { name: "Search" })).toHaveAttribute(
      "aria-current",
      "true"
    )
  })

  it("changes the page filter and date range from menus", async () => {
    const user = userEvent.setup()
    const onPageFilterChange = vi.fn()
    const onDateRangeChange = vi.fn()

    render(
      <AnalyticsScreen
        onPageFilterChange={onPageFilterChange}
        onDateRangeChange={onDateRangeChange}
      />
    )

    await user.click(screen.getByRole("button", { name: "Filter pages" }))
    await user.click(
      await screen.findByRole("menuitemradio", { name: "/quickstart" })
    )
    expect(onPageFilterChange).toHaveBeenCalledWith("/quickstart")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    expect(
      screen.getByRole("button", { name: "Filter pages: /quickstart" })
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole("button", { name: "Date range: Last 30 days" })
    )
    await user.click(
      await screen.findByRole("menuitemradio", { name: "Last 7 days" })
    )
    expect(onDateRangeChange).toHaveBeenCalledWith("Last 7 days")
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    expect(
      screen.getByRole("button", { name: "Date range: Last 7 days" })
    ).toBeInTheDocument()
  })

  it("exports CSV with the current filter state and requests routing setup", async () => {
    const user = userEvent.setup()
    const onExport = vi.fn()
    const onSetupRouting = vi.fn()

    render(
      <AnalyticsScreen onExport={onExport} onSetupRouting={onSetupRouting} />
    )

    await user.click(screen.getByRole("button", { name: "Export to CSV" }))
    expect(onExport).toHaveBeenCalledWith({
      page: "all",
      dateRange: "Last 30 days",
    })
    expect(screen.getByText("CSV export started")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Set up routing" }))
    expect(onSetupRouting).toHaveBeenCalledOnce()
  })

  it("switches the rankings metric and shows a table or empty state", async () => {
    const user = userEvent.setup()
    render(<AnalyticsScreen />)

    expect(screen.getByRole("table", { name: "Rankings" })).toBeInTheDocument()
    expect(screen.getByRole("cell", { name: "/" })).toBeInTheDocument()

    const trigger = screen.getByRole("combobox", { name: "Ranking metric" })
    await user.click(trigger)
    await user.click(await screen.findByRole("option", { name: "Agent views" }))
    await waitFor(() =>
      expect(screen.queryByRole("table", { name: "Rankings" })).not.toBeInTheDocument()
    )
    expect(screen.getByText("No rankings for this metric")).toBeInTheDocument()
  })
})
