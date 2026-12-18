import * as React from "react"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerDescription,
  DatePickerError,
  DatePickerHeader,
  DatePickerLabel,
  DatePickerOptional,
  DatePickerPortal,
  DatePickerPositioner,
  DatePickerPopup,
  DatePickerTrigger,
} from "./date-picker"
import { formatTriggerDay } from "./date-picker-core"

type DemoProps = Partial<React.ComponentProps<typeof DatePicker>>

function Demo(props: DemoProps) {
  return (
    <DatePicker
      defaultValue="2026-10-01"
      name="since"
      today="2026-10-17"
      {...props}
    >
      <DatePickerHeader>
        <DatePickerLabel>Since</DatePickerLabel>
        <DatePickerOptional>(Optional)</DatePickerOptional>
      </DatePickerHeader>
      <DatePickerTrigger size="base" />
      <DatePickerDescription>Count page views from this day.</DatePickerDescription>
      <DatePickerError>Pick a valid day.</DatePickerError>
      <DatePickerPortal>
        <DatePickerPositioner>
          <DatePickerPopup>
            <DatePickerCalendar />
          </DatePickerPopup>
        </DatePickerPositioner>
      </DatePickerPortal>
    </DatePicker>
  )
}

describe("DatePicker", () => {
  it("renders a fieldset, trigger and hidden input", () => {
    const { container } = render(<Demo />)

    const root = container.querySelector(
      '[data-component-item="date-picker"]'
    )
    expect(root?.tagName).toBe("FIELDSET")
    expect(screen.getByRole("button", { name: /Since/ })).toHaveTextContent(
      "Oct 1"
    )
    expect(container.querySelector('input[name="since"]')).toHaveValue(
      "2026-10-01"
    )
    expect(
      container.querySelector('[data-component-item="date-picker-description"]')
    ).toHaveTextContent("Count page views from this day.")
    expect(screen.getByRole("alert")).toHaveClass("hidden")
  })

  it("opens the calendar and selects a day", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /Since/ }))
    expect(
      await screen.findByRole("grid", { name: /October 2026/ })
    ).toBeInTheDocument()

    const day = container.ownerDocument.querySelector(
      '[data-component-item="date-picker-calendar-day"][data-date="2026-10-05"]'
    ) as HTMLElement
    fireEvent.click(day)

    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith(
      "2026-10-05"
    ))
    expect(container.querySelector('input[name="since"]')).toHaveValue(
      "2026-10-05"
    )
    expect(screen.getByRole("button", { name: /Since/ })).toHaveTextContent(
      "Oct 5"
    )
  })

  it("marks days outside min/max as disabled", async () => {
    const user = userEvent.setup()
    render(<Demo min="2026-10-05" />)

    await user.click(screen.getByRole("button", { name: /Since/ }))
    const grid = await screen.findByRole("grid", { name: /October 2026/ })
    const disabled = grid.querySelector(
      '[data-date="2026-10-01"]'
    ) as HTMLElement
    expect(disabled).toHaveAttribute("aria-disabled", "true")
    expect(disabled).toHaveAttribute("data-disabled", "")
  })

  it("supports controlled values and keyboard selection", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <Demo value="2026-10-01" onValueChange={onValueChange} />
    )
    await user.click(screen.getByRole("button", { name: /Since/ }))
    const grid = await screen.findByRole("grid", { name: /October 2026/ })
    const selected = grid.querySelector(
      '[data-date="2026-10-01"]'
    ) as HTMLElement
    expect(selected).toHaveAttribute("aria-selected", "true")

    fireEvent.keyDown(selected, { key: "ArrowRight" })
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Enter" })
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("2026-10-02"))

    rerender(
      <Demo value="2026-11-20" onValueChange={onValueChange} />
    )
    expect(screen.getByRole("button", { name: /Since/ })).toHaveTextContent(
      "Nov 20"
    )
  })

  it("renders a fixed six-week grid with adjacent-month days", async () => {
    const user = userEvent.setup()
    render(<Demo />)
    await user.click(screen.getByRole("button", { name: /Since/ }))
    const grid = await screen.findByRole("grid", { name: /October 2026/ })

    expect(grid.querySelectorAll("tbody tr")).toHaveLength(6)
    expect(
      grid.querySelectorAll('[data-component-item="date-picker-calendar-day"]')
    ).toHaveLength(42)

    const leading = grid.querySelector(
      '[data-date="2026-09-27"]'
    ) as HTMLElement
    const trailing = grid.querySelector(
      '[data-date="2026-11-07"]'
    ) as HTMLElement
    expect(leading).toHaveAttribute("data-outside", "")
    expect(trailing).toHaveAttribute("data-outside", "")
    expect(leading).not.toHaveAttribute("data-disabled")
  })

  it("selects adjacent-month days from the fixed grid", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(<Demo onValueChange={onValueChange} />)
    await user.click(screen.getByRole("button", { name: /Since/ }))
    await screen.findByRole("grid", { name: /October 2026/ })

    const outside = container.ownerDocument.querySelector(
      '[data-component-item="date-picker-calendar-day"][data-date="2026-09-28"]'
    ) as HTMLElement
    expect(outside).toHaveAttribute("data-outside", "")
    fireEvent.click(outside)

    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith("2026-09-28")
    )
    expect(screen.getByRole("button", { name: /Since/ })).toHaveTextContent(
      "Sep 28"
    )
  })

  it("omits the current year from trigger labels", () => {
    expect(formatTriggerDay("2026-10-01", "en-US", "2026-12-18")).toBe("Oct 1")
    expect(formatTriggerDay("2027-10-01", "en-US", "2026-12-18")).toBe(
      "Oct 1, 2027"
    )
  })

  it("shows its error and disables the trigger", async () => {
    const user = userEvent.setup()
    const { rerender } = render(<Demo invalid />)
    expect(screen.getByRole("alert")).toHaveTextContent("Pick a valid day.")

    rerender(<Demo disabled />)
    const trigger = screen.getByRole("button", { name: /Since/ })
    expect(trigger).toBeDisabled()
    await user.click(trigger)
    expect(screen.queryByRole("grid")).not.toBeInTheDocument()
  })
})
