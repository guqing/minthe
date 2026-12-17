"use client"

import { DateRangePicker, DateRangePickerCalendar, DateRangePickerHeader, DateRangePickerLabel, DateRangePickerPortal, DateRangePickerPositioner, DateRangePickerPopup, DateRangePickerPreset, DateRangePickerPresets, DateRangePickerTrigger } from "@minthe/ui/date-range-picker"

export function DateRangePickerPresetsDemo() {
  return (
    <DateRangePicker
      defaultValue={{ preset: "last-7-days" }}
      min="2020-01-01"
      name="period"
    >
      <DateRangePickerHeader>
        <DateRangePickerLabel>Period</DateRangePickerLabel>
      </DateRangePickerHeader>
      <DateRangePickerTrigger size="base" />
      <DateRangePickerPortal>
        <DateRangePickerPositioner>
          <DateRangePickerPopup>
            <DateRangePickerPresets>
              <DateRangePickerPreset range={{ last: 1 }} value="today">
                Today
              </DateRangePickerPreset>
              <DateRangePickerPreset
                range={{ last: 1, offset: 1 }}
                value="yesterday"
              >
                Yesterday
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ last: 7 }} value="last-7-days">
                Last 7 days
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ startOf: "month" }} value="this-month">
                This month
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ startOf: "year" }} value="year-to-date">
                Year to date
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ start: "min" }} value="all-time">
                All time
              </DateRangePickerPreset>
            </DateRangePickerPresets>
            <DateRangePickerCalendar />
          </DateRangePickerPopup>
        </DateRangePickerPositioner>
      </DateRangePickerPortal>
    </DateRangePicker>
  )
}
