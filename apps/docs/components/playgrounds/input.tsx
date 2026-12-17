"use client";

import { useState } from "react";
import { Input, type InputAlign, type InputFont } from "@minthe/ui/input";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

export function InputPlayground() {
  const [align, setAlign] = useState<InputAlign>("start");
  const [font, setFont] = useState<InputFont>("body");
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = [
    "<Input",
    '  placeholder="Project name"',
    align === "end" ? '  align="end"' : null,
    font === "code" ? '  font="code"' : null,
    invalid ? "  aria-invalid" : null,
    disabled ? "  disabled" : null,
    "/>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Input
          key={`${align}-${font}-${invalid}-${disabled}`}
          placeholder="Project name"
          align={align}
          font={font}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          className="max-w-xs"
        />
      }
      controls={[
        {
          type: "segmented",
          label: "align",
          value: align,
          options: [
            { label: "start", value: "start" },
            { label: "end", value: "end" },
          ],
          onChange: (value) => setAlign(value as InputAlign),
        },
        {
          type: "segmented",
          label: "font",
          value: font,
          options: [
            { label: "body", value: "body" },
            { label: "code", value: "code" },
          ],
          onChange: (value) => setFont(value as InputFont),
        },
        {
          type: "switch",
          label: "aria-invalid",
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
