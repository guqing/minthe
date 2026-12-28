"use client"

import { useState } from "react"
import {
  InputAddon,
  InputControl,
  InputDescription,
  InputError,
  InputGroup,
  InputHeader,
  InputLabel,
  InputRoot,
  type InputSize,
} from "@minthe-ui/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Addon = "none" | "start" | "end"

export function InputPlayground() {
  const [size, setSize] = useState<InputSize>("base")
  const [addon, setAddon] = useState<Addon>("none")
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { Input } from "@minthe-ui/ui/input";',
    "",
    `<Input.Root${invalid ? " invalid" : ""} name="subdomain">`,
    "  <Input.Header>",
    "    <Input.Label>Subdomain</Input.Label>",
    "  </Input.Header>",
    `  <Input.Group size="${size}">`,
    ...(addon === "start"
      ? ['    <Input.Addon side="start">https://</Input.Addon>']
      : []),
    '    <Input.Control placeholder="acme" />',
    ...(addon === "end"
      ? ['    <Input.Addon side="end">.example.com</Input.Addon>']
      : []),
    "  </Input.Group>",
    "  <Input.Description>Letters, numbers, and dashes.</Input.Description>",
    ...(invalid ? ["  <Input.Error match>This subdomain is taken.</Input.Error>"] : []),
    "</Input.Root>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Input playground preview"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <InputRoot disabled={disabled} invalid={invalid} name="subdomain">
            <InputHeader>
              <InputLabel>Subdomain</InputLabel>
            </InputHeader>
            <InputGroup size={size}>
              {addon === "start" ? (
                <InputAddon side="start">https://</InputAddon>
              ) : null}
              <InputControl placeholder="acme" />
              {addon === "end" ? (
                <InputAddon side="end">.example.com</InputAddon>
              ) : null}
            </InputGroup>
            <InputDescription>
              Letters, numbers, and dashes.
            </InputDescription>
            {invalid ? (
              <InputError match>This subdomain is taken.</InputError>
            ) : null}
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
            { label: "start", value: "start" },
            { label: "end", value: "end" },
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
