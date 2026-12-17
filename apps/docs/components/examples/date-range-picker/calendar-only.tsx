"use client"

import { DateRangePicker, DateRangePickerCalendar, DateRangePickerHeader, DateRangePickerLabel, DateRangePickerPortal, DateRangePickerPositioner, DateRangePickerPopup, DateRangePickerTrigger } from "@minthe/ui/date-range-picker"

export function DateRangePickerCalendarOnlyDemo() {
  return (
    <DateRangePicker
      defaultValue={{ end: "2026-11-14", start: "2026-11-03" }}
      name="sprint"
    >
      <DateRangePickerHeader>
        <DateRangePickerLabel>Sprint</DateRangePickerLabel>
      </DateRangePickerHeader>
      <DateRangePickerTrigger size="base" />
      <DateRangePickerPortal>
        <DateRangePickerPositioner>
          <DateRangePickerPopup>
            <DateRangePickerCalendar />
          </DateRangePickerPopup>
        </DateRangePickerPositioner>
      </DateRangePickerPortal>
    </DateRangePicker>
  )
}
