"use client"

import * as React from "react"
import { parseDate } from "@internationalized/date"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRange,
} from "@minthe/ui/date-range-picker"

export function DateRangePickerFormattedTriggerDemo() {
  const [range, setRange] = React.useState<DateRange>({
    start: parseDate("2026-03-10"),
    end: parseDate("2026-03-16"),
  })

  return (
    <div className="flex w-64 flex-col gap-3">
      <DateRangePicker value={range} onValueChange={setRange}>
        <DateRangePickerTrigger
          format={(current) =>
            current.start && current.end
              ? `${current.start.month}/${current.start.day} – ${current.end.month}/${current.end.day}`
              : "Choose a range"
          }
        />
        <DateRangePickerContent />
      </DateRangePicker>
      <p className="text-meta-sm text-muted-foreground">
        Range: {range.start?.toString() ?? "…"} →{" "}
        {range.end?.toString() ?? "…"}
      </p>
    </div>
  )
}
