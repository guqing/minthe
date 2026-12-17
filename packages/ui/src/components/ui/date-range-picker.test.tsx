import * as React from "react"
import { parseDate } from "@internationalized/date"
import { DirectionProvider } from "@base-ui/react/direction-provider"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRangePickerProps,
  type DateRangePreset,
} from "./date-range-picker"

const DEFAULT_RANGE = {
  start: parseDate("2026-03-10"),
  end: parseDate("2026-03-16"),
}

const presets: DateRangePreset[] = [
  {
    label: "Fixed week",
    range: {
      start: parseDate("2026-03-10"),
      end: parseDate("2026-03-16"),
    },
  },
  {
    label: "Single day",
    range: () => ({
      start: parseDate("2026-03-20"),
      end: parseDate("2026-03-20"),
    }),
  },
]

function Demo(props: Partial<DateRangePickerProps> = {}) {
  return (
    <DateRangePicker defaultValue={DEFAULT_RANGE} presets={presets} {...props}>
      <DateRangePickerTrigger />
      <DateRangePickerContent />
    </DateRangePicker>
  )
}

describe("DateRangePicker", () => {
  it("opens from the trigger, renders presets beside one month grid and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    const trigger = screen.getByRole("button", {
      name: "Mar 10, 2026 – Mar 16, 2026",
    })
    expect(trigger).toHaveAttribute("data-slot", "popover-trigger")
    expect(trigger).toHaveAttribute("data-component", "date-range-picker-trigger")
    expect(screen.queryByRole("grid")).not.toBeInTheDocument()

    await user.click(trigger)
    expect(
      await screen.findByRole("grid", { name: "March 2026" })
    ).toBeInTheDocument()
    expect(screen.getAllByRole("grid")).toHaveLength(1)
    expect(
      screen.getByRole("group", { name: "Presets" })
    ).toBeInTheDocument()
    const activePreset = screen.getByRole("button", { name: "Fixed week" })
    expect(activePreset).toHaveAttribute("aria-pressed", "true")
    expect(activePreset).toHaveAttribute("data-slot", "button")
    expect(activePreset).toHaveAttribute(
      "data-component",
      "date-range-picker-preset"
    )
    expect(
      document.querySelector('[data-component="date-range-picker-content"]')
    ).toHaveAttribute("data-slot", "popover-content")

    const start = screen.getByRole("button", { name: /March 10, 2026/ })
    const middle = screen.getByRole("button", { name: /March 12, 2026/ })
    const end = screen.getByRole("button", { name: /March 16, 2026/ })
    const outside = screen.getByRole("button", { name: /March 9, 2026/ })

    expect(start.closest('[role="gridcell"]')).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(middle.closest('[role="gridcell"]')).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(end.closest('[role="gridcell"]')).toHaveAttribute(
      "aria-selected",
      "true"
    )
    expect(outside.closest('[role="gridcell"]')).toHaveAttribute(
      "aria-selected",
      "false"
    )
    expect(start).toHaveAttribute("data-range-start")
    expect(end).toHaveAttribute("data-range-end")
    expect(middle).toHaveAttribute("data-in-range")

    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("selects a range in two clicks and closes", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    const trigger = screen.getByRole("button", {
      name: /Mar 10, 2026/,
    })
    await user.click(trigger)
    await screen.findByRole("grid", { name: "March 2026" })

    await user.click(screen.getByRole("button", { name: /March 12, 2026/ }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0][0].start.toString()).toBe("2026-03-12")
    expect(onValueChange.mock.calls[0][0].end).toBeNull()
    expect(screen.getByRole("grid", { name: "March 2026" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /March 18, 2026/ }))
    expect(onValueChange).toHaveBeenCalledTimes(2)
    expect(onValueChange.mock.calls[1][0].start.toString()).toBe("2026-03-12")
    expect(onValueChange.mock.calls[1][0].end.toString()).toBe("2026-03-18")

    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveTextContent("Mar 12, 2026 – Mar 18, 2026")
  })

  it("restarts selection when clicking before the range start", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Demo
        defaultValue={{ start: parseDate("2026-03-15"), end: null }}
        onValueChange={onValueChange}
      />
    )

    await user.click(screen.getByRole("button", { name: /Mar 15, 2026/ }))
    await screen.findByRole("grid", { name: "March 2026" })

    await user.click(screen.getByRole("button", { name: /March 12, 2026/ }))
    expect(onValueChange.mock.calls[0][0].start.toString()).toBe("2026-03-12")
    expect(onValueChange.mock.calls[0][0].end).toBeNull()
    expect(screen.getByRole("grid", { name: "March 2026" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /March 14, 2026/ }))
    expect(onValueChange.mock.calls[1][0].start.toString()).toBe("2026-03-12")
    expect(onValueChange.mock.calls[1][0].end.toString()).toBe("2026-03-14")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("applies presets and closes", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    const trigger = screen.getByRole("button", { name: /Mar 10, 2026/ })
    await user.click(trigger)
    await user.click(
      await screen.findByRole("button", { name: "Single day" })
    )

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(onValueChange.mock.calls[0][0].start.toString()).toBe("2026-03-20")
    expect(onValueChange.mock.calls[0][0].end.toString()).toBe("2026-03-20")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
    expect(trigger).toHaveTextContent("Mar 20, 2026")
  })

  it("focuses the roving focused date cell when opened", async () => {
    const user = userEvent.setup()
    render(<Demo />)

    await user.click(screen.getByRole("button", { name: /Mar 10, 2026/ }))
    const day = await screen.findByRole("button", {
      name: /March 10, 2026/,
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

    await user.click(screen.getByRole("button", { name: /Mar 10, 2026/ }))
    const day = await screen.findByRole("button", {
      name: /March 10, 2026/,
    })
    await waitFor(() => expect(day).toHaveFocus())

    await user.keyboard("{ArrowLeft}")
    expect(
      screen.getByRole("button", { name: /March 11, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{ArrowRight}")
    expect(
      screen.getByRole("button", { name: /March 10, 2026/ })
    ).toHaveFocus()
  })

  it("supports keyboard roving and keyboard range selection", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Demo onValueChange={onValueChange} />)

    await user.click(screen.getByRole("button", { name: /Mar 10, 2026/ }))
    const start = await screen.findByRole("button", {
      name: /March 10, 2026/,
    })
    expect(start).toHaveAttribute("tabindex", "0")
    start.focus()

    await user.keyboard("{ArrowRight}")
    expect(
      screen.getByRole("button", { name: /March 11, 2026/ })
    ).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0][0].start.toString()).toBe("2026-03-11")
    expect(onValueChange.mock.calls[0][0].end).toBeNull()
    expect(screen.getByRole("grid", { name: "March 2026" })).toBeInTheDocument()

    await user.keyboard("{ArrowRight}{Enter}")
    expect(onValueChange).toHaveBeenCalledTimes(2)
    expect(onValueChange.mock.calls[1][0].start.toString()).toBe("2026-03-11")
    expect(onValueChange.mock.calls[1][0].end.toString()).toBe("2026-03-12")
    await waitFor(() =>
      expect(screen.queryByRole("grid")).not.toBeInTheDocument()
    )
  })

  it("supports controlled value and disabled triggers", async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(
      <Demo value={DEFAULT_RANGE} onValueChange={onValueChange} />
    )

    const trigger = screen.getByRole("button", { name: /Mar 10, 2026/ })
    await user.click(trigger)
    await screen.findByRole("grid", { name: "March 2026" })
    await user.click(screen.getByRole("button", { name: /March 12, 2026/ }))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange.mock.calls[0][0].start.toString()).toBe("2026-03-12")
    expect(onValueChange.mock.calls[0][0].end).toBeNull()
    expect(trigger).toHaveTextContent("Mar 10, 2026 – Mar 16, 2026")
    expect(screen.getByRole("grid", { name: "March 2026" })).toBeInTheDocument()

    rerender(
      <Demo value={DEFAULT_RANGE} disabled onValueChange={onValueChange} />
    )
    expect(screen.getByRole("button", { name: /Mar 10, 2026/ })).toBeDisabled()
  })
})
