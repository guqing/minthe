"use client"

import { useState } from "react"
import {
  Radio,
  RadioContent,
  RadioDescription,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioIndicator,
  RadioLabel,
  RadioLegend,
  RadioOption,
  type RadioOptionSide,
  type RadioOptionSize,
  type RadioOptionVariant,
} from "@minthe-ui/ui/radio"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function RadioPlayground() {
  const [variant, setVariant] =
    useState<RadioOptionVariant>("default")
  const [side, setSide] = useState<RadioOptionSide>("start")
  const [size, setSize] = useState<RadioOptionSize>("small")
  const [disabled, setDisabled] = useState(false)

  const optionAttrs = [
    variant === "default" ? "" : ` variant="${variant}"`,
    side === "start" ? "" : ` side="${side}"`,
    size === "small" ? "" : ` size="${size}"`,
  ].join("")
  const code = [
    'import { Radio, RadioContent, RadioDescription, RadioField, RadioGroup, RadioHeader, RadioIndicator, RadioLabel, RadioLegend, RadioOption } from "@minthe-ui/ui/radio"',
    "",
    '<RadioField name="deploys">',
    '  <RadioGroup defaultValue="auto">',
    "    <RadioLegend>Deploys</RadioLegend>",
    `    <RadioOption${optionAttrs}>`,
    '      <Radio value="auto">',
    "        <RadioIndicator />",
    "      </Radio>",
    "      <RadioContent>",
    "        <RadioHeader>",
    "          <RadioLabel>Automatic</RadioLabel>",
    "        </RadioHeader>",
    "        <RadioDescription>Every merge to main goes live.</RadioDescription>",
    "      </RadioContent>",
    "    </RadioOption>",
    `    <RadioOption${optionAttrs}>`,
    '      <Radio value="manual">',
    "        <RadioIndicator />",
    "      </Radio>",
    "      <RadioContent>",
    "        <RadioHeader>",
    "          <RadioLabel>Manual</RadioLabel>",
    "        </RadioHeader>",
    "        <RadioDescription>Publish from the dashboard.</RadioDescription>",
    "      </RadioContent>",
    "    </RadioOption>",
    "  </RadioGroup>",
    "</RadioField>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Radio playground preview"
      code={code}
      preview={
        <div className="w-fit max-w-80">
          <RadioField name="deploys" disabled={disabled}>
            <RadioGroup defaultValue="auto">
              <RadioLegend>Deploys</RadioLegend>
              <RadioOption variant={variant} side={side} size={size}>
                <Radio value="auto">
                  <RadioIndicator />
                </Radio>
                <RadioContent>
                  <RadioHeader>
                    <RadioLabel>Automatic</RadioLabel>
                  </RadioHeader>
                  <RadioDescription>
                    Every merge to main goes live.
                  </RadioDescription>
                </RadioContent>
              </RadioOption>
              <RadioOption variant={variant} side={side} size={size}>
                <Radio value="manual">
                  <RadioIndicator />
                </Radio>
                <RadioContent>
                  <RadioHeader>
                    <RadioLabel>Manual</RadioLabel>
                  </RadioHeader>
                  <RadioDescription>
                    Publish from the dashboard.
                  </RadioDescription>
                </RadioContent>
              </RadioOption>
            </RadioGroup>
          </RadioField>
        </div>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "default", value: "default" },
            { label: "card", value: "card" },
          ],
          onChange: (value) => setVariant(value as RadioOptionVariant),
        },
        {
          type: "segmented",
          label: "side",
          value: side,
          options: [
            { label: "start", value: "start" },
            { label: "end", value: "end" },
          ],
          onChange: (value) => setSide(value as RadioOptionSide),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "small", value: "small" },
            { label: "base", value: "base" },
          ],
          onChange: (value) => setSize(value as RadioOptionSize),
        },
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
      ]}
    />
  )
}
