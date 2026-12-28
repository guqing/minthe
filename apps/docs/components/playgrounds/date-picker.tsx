"use client";

import { useState } from "react";
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerHeader,
  DatePickerLabel,
  DatePickerPortal,
  DatePickerPositioner,
  DatePickerPopup,
  DatePickerTrigger,
} from "@minthe-ui/ui/date-picker";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function DatePickerPlayground() {
  const [size, setSize] = useState<"base" | "small">("base");
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = [
    'import { DatePicker } from "@minthe-ui/ui/date-picker"',
    "",
    '<DatePicker defaultValue="2026-10-01" name="since">',
    "  <DatePickerHeader>",
    "    <DatePickerLabel>Since</DatePickerLabel>",
    "  </DatePickerHeader>",
    `  <DatePickerTrigger size="${size}" />`,
    "  <DatePickerPortal>",
    "    <DatePickerPositioner>",
    "      <DatePickerPopup>",
    "        <DatePickerCalendar />",
    "      </DatePickerPopup>",
    "    </DatePickerPositioner>",
    "  </DatePickerPortal>",
    "</DatePicker>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Date picker playground preview"
      code={code}
      preview={
        <DatePicker
          className="w-full max-w-60"
          defaultValue="2026-10-01"
          disabled={disabled}
          invalid={invalid}
          name="since"
        >
          <DatePickerHeader>
            <DatePickerLabel>Since</DatePickerLabel>
          </DatePickerHeader>
          <DatePickerTrigger size={size} />
          <DatePickerPortal>
            <DatePickerPositioner>
              <DatePickerPopup>
                <DatePickerCalendar />
              </DatePickerPopup>
            </DatePickerPositioner>
          </DatePickerPortal>
        </DatePicker>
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
        {
          type: "switch",
          label: "invalid",
          checked: invalid,
          onChange: setInvalid,
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  );
}
