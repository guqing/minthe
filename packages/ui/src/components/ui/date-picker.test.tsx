import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
  type DatePickerProps,
} from "./date-picker"

const DEFAULT_DATE = parseDate("2026-03-15")

function Demo(props: Partial<DatePickerProps> = {}) {
  return (
    <DatePicker defaultValue={DEFAULT_DATE} {...props}>
      <DatePickerTrigger />
      <DatePickerContent />
    </DatePicker>
  )
}

describe("DatePicker", () => {
  it("opens from the trigger, renders the month grid and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", { name: "Mar 15, 2026" })
    expect(trigger).toHaveAttribute("data-slot", "popover-trigger")
    expect(trigger).toHaveAttribute("data-component", "date-picker-trigger")
    expect(screen.queryByRole("grid")).not.toBeInTheDocument()

    await user.click(trigger)
    const grid = await screen.findByRole("grid", { name: "March 2026" })
    expect(grid).toBeInTheDocument()
    expect(
      document.querySelector('[data-component="date-picker-content"]')
    ).toHaveAttribute("data-slot", "popover-content")
    expect(screen.getByText("March 2026")).toBeInTheDocument()

    const selected = screen.getByRole("button", { name: /March 15, 2026/ })
    expect(selected.closest('[role="gridcell"]')).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(selected).toHaveAttribute("tabindex", "0")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("focuses the roving focused date cell when opened", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Mar 15, 2026" }))
    const day = await screen.findByRole("button", {
      name: /March 15, 2026/,
    })
    await waitFor(() => expect(day).toHaveFocus())
  })

  it("swaps horizontal arrow keys in RTL", async () => {
    const user = userEvent.setup()
    render(
      <DirectionProvider direction="rtl">
        <Demo />
      </DirectionProvider>
    )

    await user.click(screen.getByRole("button", { name: "Mar 15, 2026" }))
    const day = await screen.findByRole("button", {
      name: /March 15, 2026/,
    })
    await waitFor(() => expect(day).toHaveFocus())

    await user.keyboard("{ArrowLeft}")
    expect(
      screen.getByRole("button", { name: /March 16, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{ArrowRight}")
    expect(
      screen.getByRole("button", { name: /March 15, 2026/ })
    ).toHaveFocus()
  })

  it("navigates months with the header buttons", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Mar 15, 2026" }))
    await screen.findByRole("grid", { name: "March 2026" })

    await user.click(screen.getByRole("button", { name: "Next month" }))
    expect(
      await screen.findByRole("grid", { name: "April 2026" })
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Previous month" }))
    expect(
      await screen.findByRole("grid", { name: "March 2026" })
    ).toBeInTheDocument()
  })

  it("selects a day and closes the popover", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onOpenChange = vi.fn()
    render(<Demo onValueChange={onValueChange} onOpenChange={onOpenChange} />)

    const trigger = screen.getByRole("button", { name: "Mar 15, 2026" })
    await user.click(trigger)
    expect(onOpenChange).toHaveBeenLastCalledWith(
      true,
      expect.objectContaining({ reason: expect.any(String) })
    )
    await user.click(
      await screen.findByRole("button", { name: /March 20, 2026/ })
    )

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(onValueChange.mock.calls[0][0].toString()).toBe("2026-03-20")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: expect.any(String) })
    )
    expect(trigger).toHaveTextContent("Mar 20, 2026")
  })

  it("supports roving tabindex and keyboard navigation", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: "Mar 15, 2026" }))
    const day = await screen.findByRole("button", {
      name: /March 15, 2026/,
    })
    day.focus()

    await user.keyboard("{ArrowRight}")
    expect(
      screen.getByRole("button", { name: /March 16, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{ArrowDown}")
    expect(
      screen.getByRole("button", { name: /March 23, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{PageDown}")
    expect(
      await screen.findByRole("grid", { name: "April 2026" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /April 23, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{PageUp}")
    expect(
      await screen.findByRole("grid", { name: "March 2026" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /March 23, 2026/ })
    ).toHaveFocus()
  })

  it("selects with the keyboard and closes", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: "Mar 15, 2026" }))
    const day = await screen.findByRole("button", {
      name: /March 15, 2026/,
    })
    day.focus()
    await user.keyboard("{ArrowRight}{Enter}")

    await waitFor(() => expect(onValueChange).toHaveBeenCalledOnce())
    expect(onValueChange.mock.calls[0][0].toString()).toBe("2026-03-16")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("supports controlled value and min/max constraints", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()

    function Controlled() {
      const [value, setValue] = React.useState<CalendarDate | null>(
        parseDate("2026-03-10")
      )
      return (
        <div>
          <output data-testid="output">{value?.toString() ?? "none"}</output>
          <DatePicker
            value={value}
            minValue={parseDate("2026-03-05")}
            maxValue={parseDate("2026-03-25")}
            onValueChange={(next) => {
              setValue(next)
              onValueChange(next)
            }}
          >
            <DatePickerTrigger />
            <DatePickerContent />
          </DatePicker>
        </div>
      )
    }

    render(<Controlled />)
    const trigger = screen.getByRole("button", { name: "Mar 10, 2026" })
    await user.click(trigger)

    expect(screen.getByRole("button", { name: "Previous month" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Next month" })).toBeDisabled()
    expect(
      screen.getByRole("button", { name: /March 4, 2026/ })
    ).toBeDisabled()
    expect(
      screen.getByRole("button", { name: /March 26, 2026/ })
    ).toBeDisabled()

    await user.click(screen.getByRole("button", { name: /March 12, 2026/ }))
    await waitFor(() =>
      expect(screen.getByTestId("output")).toHaveTextContent("2026-03-12")
    )
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ day: 12 })
    )
    expect(trigger).toHaveTextContent("Mar 12, 2026")
  })

  it("supports render for non-button triggers and disabled state", async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <DatePicker defaultValue={DEFAULT_DATE}>
        <DatePickerTrigger
          render={<a href="#date" onClick={(event) => event.preventDefault()} />}
          nativeButton={false}
        />
        <DatePickerContent />
      </DatePicker>
    )

    const trigger = screen.getByRole("button", { name: /Mar 15, 2026/ })
    expect(trigger.tagName).toBe("A")
    expect(trigger).toHaveAttribute("href", "#date")
    await user.click(trigger)
    expect(
      await screen.findByRole("grid", { name: "March 2026" })
    ).toBeInTheDocument()

    rerender(
      <DatePicker defaultValue={DEFAULT_DATE} disabled>
        <DatePickerTrigger />
        <DatePickerContent />
      </DatePicker>
    )
    expect(
      screen.getByRole("button", { name: /Mar 15, 2026/ })
    ).toBeDisabled()
  })
})
