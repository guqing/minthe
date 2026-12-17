"use client"

import { DatePicker, DatePickerCalendar, DatePickerDescription, DatePickerHeader, DatePickerLabel, DatePickerPortal, DatePickerPositioner, DatePickerPopup, DatePickerTrigger } from "@minthe/ui/date-picker"

export function DatePickerLabeledDemo() {
  return (
    <DatePicker
      className="w-60"
      defaultValue="2026-10-01"
      min="2020-01-01"
      name="since"
    >
      <DatePickerHeader>
        <DatePickerLabel>Since</DatePickerLabel>
      </DatePickerHeader>
      <DatePickerTrigger size="base" />
      <DatePickerDescription>
        Count page views from this day.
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
