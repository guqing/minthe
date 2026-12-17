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

type DemoProps = Partial<React.ComponentProps<typeof DatePicker>>

function Demo(props: DemoProps) {
  return (
    <DatePicker defaultValue="2026-10-01" name="since" {...props}>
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
      "Oct 1, 2026"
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
      "Oct 5, 2026"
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
      "Nov 20, 2026"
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
