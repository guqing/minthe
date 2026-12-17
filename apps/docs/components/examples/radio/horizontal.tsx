"use client"

import {
  Radio,
  RadioContent,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioIndicator,
  RadioLabel,
  RadioOption,
} from "@minthe/ui/radio"

const FORMATS = [
  { label: "Markdown", value: "md" },
  { label: "MDX", value: "mdx" },
  { label: "HTML", value: "html" },
]

export function RadioHorizontalDemo() {
  return (
    <RadioField name="format">
      <RadioGroup
        aria-label="Export format"
        className="flex-row gap-5"
        defaultValue="mdx"
      >
        {FORMATS.map((format) => (
          <RadioOption key={format.value}>
            <Radio value={format.value}>
              <RadioIndicator />
            </Radio>
            <RadioContent>
              <RadioHeader>
                <RadioLabel>{format.label}</RadioLabel>
              </RadioHeader>
            </RadioContent>
          </RadioOption>
        ))}
      </RadioGroup>
    </RadioField>
  )
}
