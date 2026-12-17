"use client"

import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@minthe/ui/date-picker"

export function DatePickerConstraintsDemo() {
  const [value, setValue] = React.useState<CalendarDate | null>(
    parseDate("2026-03-15")
  )

  return (
    <div className="flex w-64 flex-col gap-3">
      <DatePicker
        defaultValue={parseDate("2026-03-15")}
        onValueChange={setValue}
        minValue={parseDate("2026-03-05")}
        maxValue={parseDate("2026-03-25")}
      >
        <DatePickerTrigger placeholder="Choose a date" />
        <DatePickerContent />
      </DatePicker>
      <p className="text-meta-sm text-muted-foreground">
        Selected date: {value?.toString() ?? "none"}
      </p>
    </div>
  )
}
