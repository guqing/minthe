"use client"

import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@minthe/ui/date-picker"

export function DatePickerMinMaxDemo() {
  const [value, setValue] = React.useState<CalendarDate | null>(
    parseDate("2026-03-12")
  )

  return (
    <div className="flex w-64 flex-col gap-3">
      <DatePicker
        defaultValue={parseDate("2026-03-12")}
        onValueChange={setValue}
        minValue={parseDate("2026-03-10")}
        maxValue={parseDate("2026-03-20")}
        weekStartsOn="mon"
      >
        <DatePickerTrigger placeholder="Pick a delivery date" />
        <DatePickerContent />
      </DatePicker>
      <p className="text-meta-sm text-muted-foreground">
        Delivery date: {value?.toString() ?? "none"}
      </p>
    </div>
  )
}
