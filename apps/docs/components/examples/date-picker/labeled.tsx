"use client"

import { DatePicker } from "@minthe-ui/ui/date-picker";

const LabeledExample = () => (
  <DatePicker.Root
    className="w-60"
    defaultValue="2026-10-01"
    min="2020-01-01"
    name="since"
  >
    <DatePicker.Header>
      <DatePicker.Label>Since</DatePicker.Label>
    </DatePicker.Header>
    <DatePicker.Trigger size="base" />
    <DatePicker.Description>
      Count page views from this day.
    </DatePicker.Description>
    <DatePicker.Portal>
      <DatePicker.Positioner>
        <DatePicker.Popup>
          <DatePicker.Calendar />
        </DatePicker.Popup>
      </DatePicker.Positioner>
    </DatePicker.Portal>
  </DatePicker.Root>
);

export default LabeledExample;
