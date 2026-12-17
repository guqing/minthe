"use client"

import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
]

const itemLines = frameworks.map(
  (framework) =>
    `      <SelectItem value="${framework.value}">${framework.label}</SelectItem>`
)

export function SelectPlayground() {
  const [disabled, setDisabled] = useState(false)
  const [grouped, setGrouped] = useState(false)

  const code = [
    '<Select items={frameworks} defaultValue="next"' +
      (disabled ? " disabled" : "") +
      ">",
    '  <SelectTrigger aria-label="Framework" className="w-56">',
    '    <SelectValue placeholder="Choose framework" />',
    "  </SelectTrigger>",
    "  <SelectContent>",
    ...(grouped
      ? [
          "    <SelectGroup>",
          "      <SelectLabel>Frameworks</SelectLabel>",
          ...itemLines,
          "    </SelectGroup>",
          "    <SelectSeparator />",
          '    <SelectItem value="vite">Vite</SelectItem>',
        ]
      : itemLines.map((line) => line.slice(2))),
    "  </SelectContent>",
    "</Select>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Select
          items={frameworks}
          defaultValue="next"
          disabled={disabled}
        >
          <SelectTrigger aria-label="Framework" className="w-56">
            <SelectValue placeholder="Choose framework" />
          </SelectTrigger>
          <SelectContent>
            {grouped ? (
              <>
                <SelectGroup>
                  <SelectLabel>Frameworks</SelectLabel>
                  {frameworks.map((framework) => (
                    <SelectItem key={framework.value} value={framework.value}>
                      {framework.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
                <SelectSeparator />
                <SelectItem value="vite">Vite</SelectItem>
              </>
            ) : (
              frameworks.map((framework) => (
                <SelectItem key={framework.value} value={framework.value}>
                  {framework.label}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      }
      controls={[
        {
          type: "switch",
          label: "disabled",
          checked: disabled,
          onChange: setDisabled,
        },
        {
          type: "switch",
          label: "grouped",
          checked: grouped,
          onChange: setGrouped,
        },
      ]}
    />
  )
}
