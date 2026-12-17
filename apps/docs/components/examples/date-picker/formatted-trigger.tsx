"use client"

import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@minthe/ui/date-picker"

export function DatePickerFormattedTriggerDemo() {
  const [value, setValue] = React.useState<CalendarDate | null>(
    parseDate("2026-03-15")
  )

  return (
    <div className="flex w-64 flex-col gap-3">
      <DatePicker value={value} onValueChange={setValue}>
        <DatePickerTrigger
          placeholder="Schedule launch"
          format={(date) => `${date.month}/${date.day}/${date.year}`}
        />
        <DatePickerContent />
      </DatePicker>
      <p className="text-meta-sm text-muted-foreground">
        Selected date: {value?.toString() ?? "none"}
      </p>
    </div>
  )
}
