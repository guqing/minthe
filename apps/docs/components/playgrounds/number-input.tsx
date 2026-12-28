"use client";

import { useState } from "react";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputHeader,
  NumberInputIncrement,
  NumberInputLabel,
} from "@minthe-ui/ui/number-input";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function NumberInputPlayground() {
  const [size, setSize] = useState<"base" | "small">("base");
  const [steppers, setSteppers] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const code = [
    'import { NumberInput } from "@minthe-ui/ui/number-input"',
    "",
    '<NumberInput defaultValue={3} max={50} min={1} name="seats">',
    "  <NumberInputHeader>",
    "    <NumberInputLabel>Editor seats</NumberInputLabel>",
    "  </NumberInputHeader>",
    `  <NumberInputGroup size="${size}">`,
    "    <NumberInputDecrement />",
    "    <NumberInputControl />",
    "    <NumberInputIncrement />",
    "  </NumberInputGroup>",
    "</NumberInput>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Number input playground preview"
      code={code}
      preview={
        <NumberInput
          className="w-36"
          defaultValue={3}
          disabled={disabled}
          max={50}
          min={1}
          name="seats"
        >
          <NumberInputHeader>
            <NumberInputLabel>Editor seats</NumberInputLabel>
          </NumberInputHeader>
          <NumberInputGroup size={size}>
            {steppers ? <NumberInputDecrement /> : null}
            <NumberInputControl />
            {steppers ? <NumberInputIncrement /> : null}
          </NumberInputGroup>
        </NumberInput>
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
          label: "steppers",
          checked: steppers,
          onChange: setSteppers,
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
