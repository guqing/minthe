"use client"

import * as React from "react"
import { parseDate } from "@internationalized/date"
import {
  DateRangePicker,
  DateRangePickerContent,
  DateRangePickerTrigger,
  type DateRange,
} from "@minthe/ui/date-range-picker"

export function DateRangePickerStartOnlyDemo() {
  const [range, setRange] = React.useState<DateRange>({
    start: parseDate("2026-03-15"),
    end: null,
  })

  return (
    <div className="flex w-72 flex-col gap-3">
      <DateRangePicker
        defaultValue={{ start: parseDate("2026-03-15"), end: null }}
        onValueChange={setRange}
      >
        <DateRangePickerTrigger />
        <DateRangePickerContent />
      </DateRangePicker>
      <p className="text-meta-sm text-muted-foreground">
        Start: {range.start?.toString() ?? "none"} · End:{" "}
        {range.end?.toString() ?? "pending"}
      </p>
    </div>
  )
}
