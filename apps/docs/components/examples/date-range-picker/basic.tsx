"use client"

import * as React from "react"
import { parseDate } from "@internationalized/date"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRange,
  type DateRangePreset,
} from "@minthe/ui/date-range-picker"

const presets: DateRangePreset[] = [
  {
    label: "Mar 10 – Mar 16",
    range: {
      start: parseDate("2026-03-10"),
      end: parseDate("2026-03-16"),
    },
  },
  {
    label: "Single day",
    range: {
      start: parseDate("2026-03-20"),
      end: parseDate("2026-03-20"),
    },
  },
  {
    label: "Last week of March",
    range: () => ({
      start: parseDate("2026-03-23"),
      end: parseDate("2026-03-31"),
    }),
  },
]

export function DateRangePickerBasicDemo() {
  const [range, setRange] = React.useState<DateRange>({
    start: parseDate("2026-03-10"),
    end: parseDate("2026-03-16"),
  })

  return (
    <div className="flex w-72 flex-col gap-3">
      <DateRangePicker
        value={range}
        onValueChange={setRange}
        presets={presets}
      >
        <DateRangePickerTrigger />
        <DateRangePickerContent />
      </DateRangePicker>
      <p className="text-meta-sm text-muted-foreground">
        Range: {range.start?.toString() ?? "…"} →{" "}
        {range.end?.toString() ?? "…"}
      </p>
    </div>
  )
}
