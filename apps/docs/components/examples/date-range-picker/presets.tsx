"use client"

import { DateRangePicker } from "@minthe-ui/ui/date-range-picker";

const PresetsExample = () => (
  <DateRangePicker.Root
    defaultValue={{ preset: "last-7-days" }}
    min="2020-01-01"
    name="period"
  >
    <DateRangePicker.Header>
      <DateRangePicker.Label>Period</DateRangePicker.Label>
    </DateRangePicker.Header>
    <DateRangePicker.Trigger size="base" />
    <DateRangePicker.Portal>
      <DateRangePicker.Positioner>
        <DateRangePicker.Popup>
          <DateRangePicker.Presets>
            <DateRangePicker.Preset range={{ last: 1 }} value="today">
              Today
            </DateRangePicker.Preset>
            <DateRangePicker.Preset
              range={{ last: 1, offset: 1 }}
              value="yesterday"
            >
              Yesterday
            </DateRangePicker.Preset>
            <DateRangePicker.Preset range={{ last: 7 }} value="last-7-days">
              Last 7 days
            </DateRangePicker.Preset>
            <DateRangePicker.Preset
              range={{ startOf: "month" }}
              value="this-month"
            >
              This month
            </DateRangePicker.Preset>
            <DateRangePicker.Preset
              range={{ startOf: "year" }}
              value="year-to-date"
            >
              Year to date
            </DateRangePicker.Preset>
            <DateRangePicker.Preset range={{ start: "min" }} value="all-time">
              All time
            </DateRangePicker.Preset>
          </DateRangePicker.Presets>
          <DateRangePicker.Calendar />
        </DateRangePicker.Popup>
      </DateRangePicker.Positioner>
    </DateRangePicker.Portal>
  </DateRangePicker.Root>
);

export default PresetsExample;
