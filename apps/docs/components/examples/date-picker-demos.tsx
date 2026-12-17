"use client"

import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@minthe/ui/date-picker"

export function DatePickerDemo() {
  const [value, setValue] = React.useState<CalendarDate | null>(
    parseDate("2026-03-15")
  )

  return (
    <div className="flex flex-col gap-3">
      <div className="w-64">
        <DatePicker value={value} onValueChange={setValue}>
          <DatePickerTrigger />
          <DatePickerContent />
        </DatePicker>
      </div>
      <p className="text-meta-sm text-muted-foreground">
        Selected date: {value?.toString() ?? "none"}
      </p>
    </div>
  )
}

export function DatePickerConstraintsDemo() {
  return (
    <div className="w-64">
      <DatePicker
        defaultValue={parseDate("2026-03-15")}
        minValue={parseDate("2026-03-05")}
        maxValue={parseDate("2026-03-25")}
      >
        <DatePickerTrigger placeholder="Choose a date" />
        <DatePickerContent />
      </DatePicker>
    </div>
  )
}

export function DatePickerRenderTriggerDemo() {
  return (
    <div className="w-64">
      <DatePicker defaultValue={parseDate("2026-03-15")}>
        <DatePickerTrigger
          render={
            <a
              href="#date-picker-demo"
              onClick={(event) => event.preventDefault()}
            />
          }
          nativeButton={false}
        />
        <DatePickerContent />
      </DatePicker>
    </div>
  )
}
