"use client"

import * as React from "react"
import { parseDate, type CalendarDate } from "@internationalized/date"
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@minthe/ui/date-picker"

export function DatePickerNonButtonTriggerDemo() {
  const [value, setValue] = React.useState<CalendarDate | null>(
    parseDate("2026-03-15")
  )

  return (
    <div className="flex w-64 flex-col gap-3">
      <DatePicker
        defaultValue={parseDate("2026-03-15")}
        onValueChange={setValue}
      >
        <DatePickerTrigger
          render={
            <a
              href="#date-picker-demo"
              onClick={(event) => event.preventDefault()}
              className="inline-flex h-8 w-full items-center gap-2 rounded-md border border-input bg-surface-raised px-2.5 text-body text-foreground shadow-weak outline-none focus-visible:border-ring focus-visible:shadow-focus-ring"
            />
          }
          nativeButton={false}
        />
        <DatePickerContent />
      </DatePicker>
      <p className="text-meta-sm text-muted-foreground">
        Selected date: {value?.toString() ?? "none"}
      </p>
    </div>
  )
}
