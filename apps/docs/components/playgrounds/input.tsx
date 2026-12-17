"use client"

import { useState } from "react"
import {
  InputAddon,
  InputControl,
  InputDescription,
  InputGroup,
  InputHeader,
  InputLabel,
  InputRoot,
  type InputSize,
} from "@minthe/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Addon = "none" | "start" | "end"

export function InputPlayground() {
  const [size, setSize] = useState<InputSize>("base")
  const [addon, setAddon] = useState<Addon>("none")
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { InputControl, InputDescription, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"',
    "",
    '<InputRoot name="subdomain">',
    "  <InputHeader>",
    "    <InputLabel>Subdomain</InputLabel>",
    "  </InputHeader>",
    `  <InputGroup size="${size}">`,
    ...(addon === "start"
      ? ['    <InputAddon side="start">https://</InputAddon>']
      : []),
    '    <InputControl placeholder="acme" />',
    ...(addon === "end"
      ? ['    <InputAddon side="end">.mintlify.app</InputAddon>']
      : []),
    "  </InputGroup>",
    "  <InputDescription>Letters, numbers, and dashes.</InputDescription>",
    "</InputRoot>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Input playground preview"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <InputRoot
            disabled={disabled}
            invalid={invalid}
            name="subdomain"
          >
            <InputHeader>
              <InputLabel>Subdomain</InputLabel>
            </InputHeader>
            <InputGroup size={size}>
              {addon === "start" ? (
                <InputAddon side="start">https://</InputAddon>
              ) : null}
              <InputControl placeholder="acme" />
              {addon === "end" ? (
                <InputAddon side="end">.mintlify.app</InputAddon>
              ) : null}
            </InputGroup>
            <InputDescription>
              Letters, numbers, and dashes.
            </InputDescription>
          </InputRoot>
        </div>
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
          onChange: (value) => setSize(value as InputSize),
        },
        {
          type: "select",
          label: "addon",
          value: addon,
          options: [
            { label: "none", value: "none" },
            { label: "Start", value: "start" },
            { label: "End", value: "end" },
          ],
          onChange: (value) => setAddon(value as Addon),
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
  )
}
