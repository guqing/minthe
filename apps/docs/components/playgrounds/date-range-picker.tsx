"use client";

import { useState } from "react";
import {
  DateRangePicker,
  DateRangePickerCalendar,
  DateRangePickerHeader,
  DateRangePickerLabel,
  DateRangePickerPortal,
  DateRangePickerPositioner,
  DateRangePickerPopup,
  DateRangePickerTrigger,
} from "@minthe/ui/date-range-picker";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function DateRangePickerPlayground() {
  const [size, setSize] = useState<"base" | "small">("base");

  const code = [
    'import { DateRangePicker } from "@minthe/ui/date-range-picker"',
    "",
    "<DateRangePicker",
    '  defaultValue={{ end: "2026-11-14", start: "2026-11-03" }}',
    '  name="sprint"',
    ">",
    "  <DateRangePickerHeader>",
    "    <DateRangePickerLabel>Sprint</DateRangePickerLabel>",
    "  </DateRangePickerHeader>",
    `  <DateRangePickerTrigger size="${size}" />`,
    "  <DateRangePickerPortal>",
    "    <DateRangePickerPositioner>",
    "      <DateRangePickerPopup>",
    "        <DateRangePickerCalendar />",
    "      </DateRangePickerPopup>",
    "    </DateRangePickerPositioner>",
    "  </DateRangePickerPortal>",
    "</DateRangePicker>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Date range picker playground preview"
      code={code}
      preview={
        <DateRangePicker
          className="w-full max-w-60"
          defaultValue={{ end: "2026-11-14", start: "2026-11-03" }}
          name="sprint"
        >
          <DateRangePickerHeader>
            <DateRangePickerLabel>Sprint</DateRangePickerLabel>
          </DateRangePickerHeader>
          <DateRangePickerTrigger size={size} />
          <DateRangePickerPortal>
            <DateRangePickerPositioner>
              <DateRangePickerPopup>
                <DateRangePickerCalendar />
              </DateRangePickerPopup>
            </DateRangePickerPositioner>
          </DateRangePickerPortal>
        </DateRangePicker>
      }
      controls={[
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as "base" | "small"),
        },
      ]}
    />
  );
}
