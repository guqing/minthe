"use client"

import { useState } from "react"
import {
  TextareaControl,
  TextareaDescription,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaRoot,
} from "@minthe/ui/textarea"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

export function TextareaPlayground() {
  const [autosize, setAutosize] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = [
    'import { TextareaRoot, TextareaGroup, TextareaControl } from "@minthe/ui/textarea"',
    "",
    `<TextareaRoot${invalid ? " invalid" : ""}${disabled ? " disabled" : ""} name="feedback">`,
    "  <TextareaHeader>",
    "    <TextareaLabel>Feedback</TextareaLabel>",
    "  </TextareaHeader>",
    "  <TextareaGroup>",
    `    <TextareaControl${autosize ? " autosize" : ""} placeholder="What could be better?" />`,
    "  </TextareaGroup>",
    "  <TextareaDescription>Our team reads every note.</TextareaDescription>",
    "</TextareaRoot>",
  ].join("\n")

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <TextareaRoot invalid={invalid} disabled={disabled} name="feedback">
            <TextareaHeader>
              <TextareaLabel>Feedback</TextareaLabel>
            </TextareaHeader>
            <TextareaGroup>
              <TextareaControl
                autosize={autosize}
                placeholder="What could be better?"
              />
            </TextareaGroup>
            <TextareaDescription>
              Our team reads every note.
            </TextareaDescription>
          </TextareaRoot>
        </div>
      }
      controls={[
        {
          type: "switch",
          label: "autosize",
          checked: autosize,
          onChange: setAutosize,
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
