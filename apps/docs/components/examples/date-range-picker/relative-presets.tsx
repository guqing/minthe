"use client"

import * as React from "react"
import { getLocalTimeZone, today } from "@internationalized/date"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRange,
  type DateRangePreset,
} from "@minthe/ui/date-range-picker"

const presets: DateRangePreset[] = [
  {
    label: "Today",
    range: () => {
      const now = today(getLocalTimeZone())
      return { start: now, end: now }
    },
  },
  {
    label: "Last 7 days",
    range: () => {
      const now = today(getLocalTimeZone())
      return { start: now.subtract({ days: 6 }), end: now }
    },
  },
  {
    label: "Last 30 days",
    range: () => {
      const now = today(getLocalTimeZone())
      return { start: now.subtract({ days: 29 }), end: now }
    },
  },
]

export function DateRangePickerRelativePresetsDemo() {
  const [range, setRange] = React.useState<DateRange>({
    start: null,
    end: null,
  })

  return (
    <div className="flex w-72 flex-col gap-3">
      <DateRangePicker presets={presets} onValueChange={setRange}>
        <DateRangePickerTrigger placeholder="Pick a recent range" />
        <DateRangePickerContent />
      </DateRangePicker>
      <p className="text-meta-sm text-muted-foreground">
        Range: {range.start?.toString() ?? "…"} →{" "}
        {range.end?.toString() ?? "…"}
      </p>
    </div>
  )
}
