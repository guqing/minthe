"use client"

import { DatePicker, DatePickerCalendar, DatePickerDescription, DatePickerHeader, DatePickerLabel, DatePickerOptional, DatePickerPortal, DatePickerPositioner, DatePickerPopup, DatePickerTrigger } from "@minthe/ui/date-picker"
import { useState } from "react"

export function DatePickerFutureDemo() {
  const [expires, setExpires] = useState<string | null>(null)

  return (
    <DatePicker
      className="w-60"
      max="2099-12-31"
      name="expires"
      onValueChange={setExpires}
      value={expires}
    >
      <DatePickerHeader>
        <DatePickerLabel>
          Expires on
          <DatePickerOptional>(Optional)</DatePickerOptional>
        </DatePickerLabel>
      </DatePickerHeader>
      <DatePickerTrigger size="base" />
      <DatePickerDescription>
        {expires === null
          ? "The key never expires."
          : `Stops working on ${expires}.`}
      </DatePickerDescription>
      <DatePickerPortal>
        <DatePickerPositioner>
          <DatePickerPopup>
            <DatePickerCalendar />
          </DatePickerPopup>
        </DatePickerPositioner>
      </DatePickerPortal>
    </DatePicker>
  )
}
