import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "./segmented-control"

describe("SegmentedControl", () => {
  it("renders a fieldset radio group with the selected segment", () => {
    const { container } = render(
      <SegmentedControl aria-label="Layout" defaultValue="list">
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      </SegmentedControl>
    )

    const group = screen.getByRole("radiogroup", { name: "Layout" })
    expect(group.tagName).toBe("FIELDSET")
    expect(group).toHaveAttribute("data-component-item", "segmented-control")
    expect(group).toHaveAttribute("data-size", "base")
    expect(group).toHaveAttribute("data-surface", "1")
    expect(group.className).toContain("rounded-8")
    expect(
      container.querySelector(
        '[data-component-item="segmented-control-indicator"]'
      )
    ).toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "List" })).toHaveAttribute(
      "data-checked",
      ""
    )
  })

  it("switches the selected radio on click and reports the value", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <SegmentedControl
        aria-label="Layout"
        defaultValue="list"
        onValueChange={onValueChange}
      >
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      </SegmentedControl>
    )

    await user.click(screen.getByRole("radio", { name: "Grid" }))
    expect(onValueChange).toHaveBeenCalled()
    expect(onValueChange.mock.calls[0][0]).toBe("grid")
    expect(screen.getByRole("radio", { name: "Grid" })).toHaveAttribute(
      "data-checked",
      ""
    )
  })

  it("supports the controlled value prop", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <SegmentedControl
        aria-label="Density"
        onValueChange={onValueChange}
        value="compact"
      >
        <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
        <SegmentedControlItem value="spacious">Spacious</SegmentedControlItem>
      </SegmentedControl>
    )

    expect(screen.getByRole("radio", { name: "Compact" })).toHaveAttribute(
      "data-checked",
      ""
    )
    await user.click(screen.getByRole("radio", { name: "Spacious" }))
    expect(onValueChange.mock.calls[0][0]).toBe("spacious")
  })

  it("keeps legacy array values working for older callers", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    render(
      <SegmentedControl
        aria-label="Range"
        onValueChange={onValueChange}
        value={["day"]}
      >
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
      </SegmentedControl>
    )

    expect(screen.getByRole("radio", { name: "Day" })).toHaveAttribute(
      "data-checked",
      ""
    )
    await user.click(screen.getByRole("radio", { name: "Week" }))
    expect(onValueChange.mock.calls[0][0]).toEqual(["week"])
  })

  it("supports icon-only items with an aria-label", () => {
    render(
      <SegmentedControl aria-label="Theme" defaultValue="light">
        <SegmentedControlItem
          aria-label="Light"
          iconLeft={<svg data-testid="sun" />}
          value="light"
        />
        <SegmentedControlItem
          aria-label="Dark"
          iconLeft={<svg data-testid="moon" />}
          value="dark"
        />
      </SegmentedControl>
    )

    const light = screen.getByRole("radio", { name: "Light" })
    expect(light.querySelector("svg")).toBeInTheDocument()
    expect(
      light.querySelector('[data-component-item="segmented-control-item-label"]')
    ).not.toBeInTheDocument()
    expect(light.className).toContain("[&_svg]:text-icon-main-base")
  })

  it("renders the small size and surface 2 on the root", () => {
    const { container } = render(
      <SegmentedControl
        aria-label="Layout"
        defaultValue="list"
        size="small"
        surface={2}
      >
        <SegmentedControlItem value="list">List</SegmentedControlItem>
      </SegmentedControl>
    )

    const root = container.querySelector(
      '[data-component-item="segmented-control"]'
    )!
    expect(root).toHaveAttribute("data-size", "small")
    expect(root).toHaveAttribute("data-surface", "2")
    expect(root.className).toContain("rounded-6")
    expect(root.className).toContain("bg-surface-special-gray")
  })

  it("disables every segment with the disabled root prop", () => {
    render(
      <SegmentedControl aria-label="Layout" defaultValue="list" disabled>
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      </SegmentedControl>
    )

    expect(screen.getByRole("radio", { name: "List" })).toHaveAttribute(
      "data-disabled",
      ""
    )
  })
})
