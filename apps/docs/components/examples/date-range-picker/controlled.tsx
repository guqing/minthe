"use client"

import {
  DateRangePicker,
  DateRangePickerCalendar,
  DateRangePickerDescription,
  DateRangePickerHeader,
  DateRangePickerLabel,
  DateRangePickerPortal,
  DateRangePickerPositioner,
  DateRangePickerPopup,
  DateRangePickerPreset,
  DateRangePickerPresets,
  DateRangePickerTrigger,
  toInstantRange,
  type DateRange,
} from "@minthe/ui/date-range-picker"
import { useState } from "react"

const TIME_ZONE = "America/New_York"

export function DateRangePickerControlledDemo() {
  const [range, setRange] = useState<DateRange | null>(null)
  const instants =
    range === null ? null : toInstantRange(range, { timeZone: TIME_ZONE })

  return (
    <DateRangePicker
      className="w-60"
      min="2024-01-01"
      name="logs"
      onValueChange={setRange}
      timeZone={TIME_ZONE}
      value={range}
    >
      <DateRangePickerHeader>
        <DateRangePickerLabel>Request logs</DateRangePickerLabel>
      </DateRangePickerHeader>
      <DateRangePickerTrigger size="base" />
      <DateRangePickerDescription>
        {instants === null ? "Pick a period." : `From ${instants.from.toISOString()}`}
      </DateRangePickerDescription>
      <DateRangePickerPortal>
        <DateRangePickerPositioner>
          <DateRangePickerPopup>
            <DateRangePickerPresets>
              <DateRangePickerPreset range={{ last: 1 }} value="today">
                Today
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ last: 7 }} value="last-7-days">
                Last 7 days
              </DateRangePickerPreset>
              <DateRangePickerPreset range={{ last: 30 }} value="last-30-days">
                Last 30 days
              </DateRangePickerPreset>
            </DateRangePickerPresets>
            <DateRangePickerCalendar />
          </DateRangePickerPopup>
        </DateRangePickerPositioner>
      </DateRangePickerPortal>
    </DateRangePicker>
  )
}
