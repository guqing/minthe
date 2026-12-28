"use client";

import { useState } from "react";
import {
  ColorPicker,
  ColorPickerControl,
  ColorPickerGroup,
  ColorPickerHeader,
  ColorPickerLabel,
  ColorPickerPortal,
  ColorPickerPositioner,
  ColorPickerPopup,
  ColorPickerSwatch,
} from "@minthe-ui/ui/color-picker";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function ColorPickerPlayground() {
  const [size, setSize] = useState<"base" | "small">("base");
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = [
    'import { ColorPicker } from "@minthe-ui/ui/color-picker"',
    "",
    '<ColorPicker defaultValue="#16A34A" name="primary">',
    "  <ColorPickerHeader>",
    "    <ColorPickerLabel>Primary color</ColorPickerLabel>",
    "  </ColorPickerHeader>",
    `  <ColorPickerGroup size="${size}">`,
    '    <ColorPickerControl placeholder="16A34A" />',
    "    <ColorPickerSwatch />",
    "  </ColorPickerGroup>",
    "  <ColorPickerPortal>",
    "    <ColorPickerPositioner>",
    "      <ColorPickerPopup />",
    "    </ColorPickerPositioner>",
    "  </ColorPickerPortal>",
    "</ColorPicker>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Color picker playground preview"
      code={code}
      preview={
        <ColorPicker
          className="w-full max-w-60"
          defaultValue="#16A34A"
          disabled={disabled}
          invalid={invalid}
          name="primary"
        >
          <ColorPickerHeader>
            <ColorPickerLabel>Primary color</ColorPickerLabel>
          </ColorPickerHeader>
          <ColorPickerGroup size={size}>
            <ColorPickerControl placeholder="16A34A" />
            <ColorPickerSwatch />
          </ColorPickerGroup>
          <ColorPickerPortal>
            <ColorPickerPositioner>
              <ColorPickerPopup />
            </ColorPickerPositioner>
          </ColorPickerPortal>
        </ColorPicker>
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
