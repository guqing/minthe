import * as React from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DateRangePicker,
  DateRangePickerCalendar,
  DateRangePickerDescription,
  DateRangePickerError,
  DateRangePickerHeader,
  DateRangePickerLabel,
  DateRangePickerOptional,
  DateRangePickerPortal,
  DateRangePickerPositioner,
  DateRangePickerPreset,
  DateRangePickerPresets,
  DateRangePickerPopup,
  DateRangePickerTrigger,
  formatDateRange,
} from "./date-range-picker"

type DemoProps = Partial<React.ComponentProps<typeof DateRangePicker>>

function Demo(props: DemoProps) {
  return (
    <DateRangePicker
      defaultValue={{ preset: "last-7-days" }}
      name="period"
      today="2026-10-17"
      {...props}
    >
      <DateRangePickerHeader>
        <DateRangePickerLabel>Period</DateRangePickerLabel>
        <DateRangePickerOptional>(Optional)</DateRangePickerOptional>
      </DateRangePickerHeader>
      <DateRangePickerTrigger size="base" />
      <DateRangePickerDescription>Choose a reporting period.</DateRangePickerDescription>
      <DateRangePickerError>Pick a valid range.</DateRangePickerError>
      <DateRangePickerPortal>
        <DateRangePickerPositioner>
          <DateRangePickerPopup>
            <DateRangePickerPresets>
              <DateRangePickerPreset range={{ last: 1 }} value="today">
                Today
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ last: 7 }} value="last-7-days">
                Last 7 days
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ last: 30 }} value="last-30-days">
                Last 30 days
              </DateRangePickerPreset>
            </DateRangePickerPresets>
            <DateRangePickerCalendar />
          </DateRangePickerPopup>
        </DateRangePickerPositioner>
      </DateRangePickerPortal>
    </DateRangePicker>
  )
}

describe("DateRangePicker", () => {
  it("renders a fieldset, preset trigger and hidden input", () => {
    const { container } = render(<Demo />)

    const root = container.querySelector(
      '[data-component-item="date-range-picker"]'
    )
    expect(root?.tagName).toBe("FIELDSET")
    expect(screen.getByRole("button", { name: /Period/ })).toHaveTextContent(
      "Last 7 days"
    )
    expect(container.querySelector('input[name="period"]')).toHaveValue(
      "2026-10-11/2026-10-17"
    )
    expect(
      container.querySelector('[data-component-item="date-range-picker-description"]')
    ).toHaveTextContent("Choose a reporting period.")
    expect(screen.getByRole("alert")).toHaveClass("hidden")
  })

  it("selects a preset and closes the popup", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /Period/ }))
    const today = await screen.findByRole("button", { name: "Today" })
    await user.click(today)

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(
        { start: "2026-10-17", end: "2026-10-17", preset: "today" },
        { reason: "preset" }
      )
    )
    expect(container.querySelector('input[name="period"]')).toHaveValue(
      "2026-10-17/2026-10-17"
    )
    expect(screen.getByRole("button", { name: /Period/ })).toHaveTextContent(
      "Today"
    )
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("picks a range from the calendar", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <Demo defaultValue={null} onValueChange={onValueChange} />
    )
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const start = container.ownerDocument.querySelector(
      '[data-component-item="date-range-picker-calendar-day"][data-date="2026-10-05"]'
    ) as HTMLElement
    const end = container.ownerDocument.querySelector(
      '[data-component-item="date-range-picker-calendar-day"][data-date="2026-10-09"]'
    ) as HTMLElement
    fireEvent.click(start)
    expect(start).toHaveAttribute("data-range", "single")
    fireEvent.click(end)

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(
        { start: "2026-10-05", end: "2026-10-09" },
        { reason: "calendar" }
      )
    )
    expect(container.querySelector('input[name="period"]')).toHaveValue(
      "2026-10-05/2026-10-09"
    )
    expect(screen.getByRole("button", { name: /Period/ })).toHaveTextContent(
      "Oct 5 – 9"
    )
  })

  it("shows range bands and marks the selected endpoints", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const start = container.ownerDocument.querySelector(
      '[data-date="2026-10-11"]'
    ) as HTMLElement
    const middle = container.ownerDocument.querySelector(
      '[data-date="2026-10-14"]'
    ) as HTMLElement
    const end = container.ownerDocument.querySelector(
      '[data-date="2026-10-17"]'
    ) as HTMLElement
    expect(start).toHaveAttribute("data-range", "start")
    expect(middle).toHaveAttribute("data-range", "middle")
    expect(end).toHaveAttribute("data-range", "end")
    expect(start).toHaveAttribute("aria-selected", "true")
    expect(middle).toHaveAttribute("aria-selected", "true")
    expect(end).toHaveAttribute("aria-selected", "true")
  })

  it("previews the range while hovering after a start date", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo defaultValue={null} />)
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const doc = container.ownerDocument
    const start = doc.querySelector('[data-date="2026-10-05"]') as HTMLElement
    const middle = doc.querySelector('[data-date="2026-10-07"]') as HTMLElement
    const between = doc.querySelector(
      '[data-date="2026-10-06"]'
    ) as HTMLElement

    fireEvent.click(start)
    expect(start).toHaveAttribute("data-range", "single")

    fireEvent.pointerEnter(middle)
    expect(start).toHaveAttribute("data-range", "start")
    expect(middle).toHaveAttribute("data-range", "end")
    expect(between).toHaveAttribute("data-range", "middle")
    expect(between).toHaveAttribute("data-band", "middle")
    expect(start).toHaveAttribute("aria-selected", "true")
    expect(between).toHaveAttribute("aria-selected", "true")
    expect(middle).toHaveAttribute("aria-selected", "true")

    const middleLabel = middle.querySelector(
      '[data-component-item="date-range-picker-calendar-day-label"]'
    )
    const betweenLabel = between.querySelector(
      '[data-component-item="date-range-picker-calendar-day-label"]'
    )
    expect(middleLabel).toHaveAttribute("data-selected", "")
    expect(betweenLabel).not.toHaveAttribute("data-selected")

    const before = doc.querySelector('[data-date="2026-10-03"]') as HTMLElement
    fireEvent.pointerEnter(before)
    expect(before).toHaveAttribute("data-range", "start")
    expect(start).toHaveAttribute("data-range", "end")
  })

  it("clears the hover preview when the pointer leaves the calendar", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo defaultValue={null} />)
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const doc = container.ownerDocument
    const start = doc.querySelector('[data-date="2026-10-05"]') as HTMLElement
    const hovered = doc.querySelector('[data-date="2026-10-09"]') as HTMLElement

    fireEvent.click(start)
    fireEvent.pointerEnter(hovered)
    expect(hovered).toHaveAttribute("data-range", "end")

    fireEvent.pointerLeave(screen.getByRole("grid"))
    expect(start).toHaveAttribute("data-range", "single")
    expect(hovered).not.toHaveAttribute("data-range")
  })

  it("previews the range from keyboard focus and commits on Enter", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <Demo defaultValue={null} onValueChange={onValueChange} />
    )
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const doc = container.ownerDocument
    const start = doc.querySelector('[data-date="2026-10-05"]') as HTMLElement
    const next = doc.querySelector('[data-date="2026-10-06"]') as HTMLElement

    fireEvent.click(start)
    fireEvent.keyDown(start, { key: "ArrowRight" })
    expect(start).toHaveAttribute("data-range", "start")
    expect(next).toHaveAttribute("data-range", "end")

    fireEvent.keyDown(next, { key: "Enter" })
    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(
        { start: "2026-10-05", end: "2026-10-06" },
        { reason: "calendar" }
      )
    )
  })

  it("uses the reference band segments across week boundaries", async () => {
    const user = userEvent.setup()
    const { container } = render(
      <Demo value={{ start: "2026-10-07", end: "2026-10-13" }} />
    )
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const doc = container.ownerDocument
    const start = doc.querySelector('[data-date="2026-10-07"]') as HTMLElement
    const saturday = doc.querySelector(
      '[data-date="2026-10-10"]'
    ) as HTMLElement
    const sunday = doc.querySelector('[data-date="2026-10-11"]') as HTMLElement
    const end = doc.querySelector('[data-date="2026-10-13"]') as HTMLElement

    expect(start).toHaveAttribute("data-band", "start")
    expect(end).toHaveAttribute("data-band", "end")
    expect(saturday).toHaveAttribute("data-band", "last")
    expect(sunday).toHaveAttribute("data-band", "first")
  })

  it("drops a half-picked range on Escape before closing", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo defaultValue={null} />)
    await user.click(screen.getByRole("button", { name: /Period/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const start = container.ownerDocument.querySelector(
      '[data-date="2026-10-05"]'
    ) as HTMLElement
    fireEvent.click(start)
    expect(start).toHaveAttribute("data-range", "single")

    start.focus()
    await user.keyboard("{Escape}")
    expect(screen.getByRole("grid")).toBeInTheDocument()
    expect(start).not.toHaveAttribute("data-range")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("supports controlled values and disables every trigger", async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <Demo value={{ start: "2026-10-01", end: "2026-10-03" }} />
    )
    expect(screen.getByRole("button", { name: /Period/ })).toHaveTextContent(
      "Oct 1 – 3"
    )

    rerender(<Demo disabled />)
    const trigger = screen.getByRole("button", { name: /Period/ })
    expect(trigger).toBeDisabled()
    await user.click(trigger)
    expect(screen.queryByRole("grid")).not.toBeInTheDocument()
  })

  it("renders a fixed six-week grid in the range calendar", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: /Period/ }))
    const grid = await screen.findByRole("grid", { name: /October 2026/ })

    expect(grid.querySelectorAll("tbody tr")).toHaveLength(6)
    expect(
      grid.querySelectorAll(
        '[data-component-item="date-range-picker-calendar-day"]'
      )
    ).toHaveLength(42)
  })

  it("focuses the active preset on keyboard open and the popup on pointer open", async () => {
    const user = userEvent.setup()
    const { container } = render(<Demo />)
    const trigger = screen.getByRole("button", { name: /Period/ })

    trigger.focus()
    await user.keyboard("{Enter}")
    const active = await screen.findByRole("button", { name: "Last 7 days" })
    await waitFor(() => expect(active).toHaveFocus())

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )

    await user.click(trigger)
    await screen.findByRole("grid", { name: /October 2026/ })
    const popup = container.ownerDocument.querySelector(
      '[data-component-item="date-range-picker-popup"]'
    ) as HTMLElement
    await waitFor(() => expect(popup).toHaveFocus())
  })

  it("focuses the range end on keyboard open when no preset is active", async () => {
    const user = userEvent.setup()
    render(
      <DateRangePicker
        value={{ start: "2026-11-03", end: "2026-11-14" }}
        today="2026-11-17"
      >
        <DateRangePickerTrigger size="base" />
        <DateRangePickerPortal>
          <DateRangePickerPositioner>
            <DateRangePickerPopup>
              <DateRangePickerCalendar />
            </DateRangePickerPopup>
          </DateRangePickerPositioner>
        </DateRangePickerPortal>
      </DateRangePicker>
    )

    const trigger = screen.getByRole("button")
    trigger.focus()
    await user.keyboard("{Enter}")
    const grid = await screen.findByRole("grid")
    const end = grid.querySelector(
      '[data-date="2026-11-14"]'
    ) as HTMLElement
    await waitFor(() => expect(end).toHaveFocus())
  })

  it("opens a cross-month range on the end month and focuses the end", async () => {
    const user = userEvent.setup()
    render(
      <DateRangePicker
        value={{ start: "2026-09-28", end: "2026-11-05" }}
        today="2026-11-17"
      >
        <DateRangePickerTrigger size="base" />
        <DateRangePickerPortal>
          <DateRangePickerPositioner>
            <DateRangePickerPopup>
              <DateRangePickerCalendar />
            </DateRangePickerPopup>
          </DateRangePickerPositioner>
        </DateRangePickerPortal>
      </DateRangePicker>
    )

    const trigger = screen.getByRole("button")
    trigger.focus()
    await user.keyboard("{Enter}")
    const grid = await screen.findByRole("grid", { name: /November 2026/ })
    const end = grid.querySelector(
      '[data-date="2026-11-05"]'
    ) as HTMLElement
    await waitFor(() => expect(end).toHaveFocus())
  })

  it("omits the current year from range labels", () => {
    const today = "2026-11-20"
    expect(
      formatDateRange({ start: "2026-11-03", end: "2026-11-14" }, "en-US", today)
    ).toBe("Nov 3 – 14")
    expect(
      formatDateRange({ start: "2026-11-03", end: "2026-12-02" }, "en-US", today)
    ).toBe("Nov 3 – Dec 2")
    expect(
      formatDateRange({ start: "2027-11-03", end: "2027-11-14" }, "en-US", today)
    ).toBe("Nov 3 – 14, 2027")
    expect(
      formatDateRange({ start: "2026-12-30", end: "2027-01-02" }, "en-US", today)
    ).toBe("Dec 30, 2026 – Jan 2, 2027")
    expect(
      formatDateRange({ start: "2026-11-03", end: "2026-11-03" }, "en-US", today)
    ).toBe("Nov 3")
    expect(
      formatDateRange({ start: "2027-11-03", end: "2027-11-03" }, "en-US", today)
    ).toBe("Nov 3, 2027")
  })
})
