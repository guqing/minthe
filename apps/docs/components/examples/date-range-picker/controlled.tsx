"use client";

import {
  DateRangePicker,
  toInstantRange,
} from "@minthe-ui/ui/date-range-picker";
import type { DateRange } from "@minthe-ui/ui/date-range-picker";
import { useState } from "react";

const TIME_ZONE = "America/New_York";

const ControlledExample = () => {
  const [range, setRange] = useState<DateRange | null>(null);
  const instants =
    range === null ? null : toInstantRange(range, { timeZone: TIME_ZONE });

  return (
    <DateRangePicker.Root
      className="w-60"
      min="2024-01-01"
      name="logs"
      onValueChange={setRange}
      timeZone={TIME_ZONE}
      value={range}
    >
      <DateRangePicker.Header>
        <DateRangePicker.Label>Request logs</DateRangePicker.Label>
      </DateRangePicker.Header>
      <DateRangePicker.Trigger size="base" />
      <DateRangePicker.Description>
        {instants === null
          ? "Pick a period."
          : `From ${instants.from.toISOString()}`}
      </DateRangePicker.Description>
      <DateRangePicker.Portal>
        <DateRangePicker.Positioner>
          <DateRangePicker.Popup>
            <DateRangePicker.Presets>
              <DateRangePicker.Preset range={{ last: 1 }} value="today">
                Today
              </DateRangePicker.Preset>
              <DateRangePicker.Preset range={{ last: 7 }} value="last-7-days">
                Last 7 days
              </DateRangePicker.Preset>
              <DateRangePicker.Preset range={{ last: 30 }} value="last-30-days">
                Last 30 days
              </DateRangePicker.Preset>
            </DateRangePicker.Presets>
            <DateRangePicker.Calendar />
          </DateRangePicker.Popup>
        </DateRangePicker.Positioner>
      </DateRangePicker.Portal>
    </DateRangePicker.Root>
  );
};

export default ControlledExample;
