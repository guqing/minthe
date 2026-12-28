"use client"

import { DateRangePicker } from "@minthe-ui/ui/date-range-picker";

const CalendarOnlyExample = () => (
  <DateRangePicker.Root
    defaultValue={{ end: "2026-11-14", start: "2026-11-03" }}
    name="sprint"
  >
    <DateRangePicker.Header>
      <DateRangePicker.Label>Sprint</DateRangePicker.Label>
    </DateRangePicker.Header>
    <DateRangePicker.Trigger size="base" />
    <DateRangePicker.Portal>
      <DateRangePicker.Positioner>
        <DateRangePicker.Popup>
          <DateRangePicker.Calendar />
        </DateRangePicker.Popup>
      </DateRangePicker.Positioner>
    </DateRangePicker.Portal>
  </DateRangePicker.Root>
);

export default CalendarOnlyExample;
