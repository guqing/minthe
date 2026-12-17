"use client"

import * as React from "react"
import { parseDate } from "@internationalized/date"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRange,
} from "@minthe/ui/date-range-picker"

export function DateRangePickerKeyboardDemo() {
  const [range, setRange] = React.useState<DateRange>({
    start: parseDate("2026-03-10"),
    end: parseDate("2026-03-16"),
  })

  return (
    <div className="flex w-72 flex-col gap-3">
      <DateRangePicker
        defaultValue={{ start: parseDate("2026-03-10"), end: parseDate("2026-03-16") }}
        onValueChange={setRange}
      >
        <DateRangePickerTrigger />
        <DateRangePickerContent />
      </DateRangePicker>
      <p className="text-meta-sm text-muted-foreground">
        Arrow keys move focus, Enter picks the start then the end. Range:{" "}
        {range.start?.toString() ?? "…"} → {range.end?.toString() ?? "…"}
      </p>
    </div>
  )
}
