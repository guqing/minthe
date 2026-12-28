"use client"

import { useState } from "react"
import {
  TextareaControl,
  TextareaDescription,
  TextareaError,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaRoot,
} from "@minthe-ui/ui/textarea"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { TextareaControl, TextareaDescription, TextareaGroup, TextareaHeader, TextareaLabel, TextareaRoot } from "@minthe-ui/ui/textarea";

<TextareaRoot name="feedback">
  <TextareaHeader>
    <TextareaLabel>Feedback</TextareaLabel>
  </TextareaHeader>
  <TextareaGroup>
    <TextareaControl placeholder="What could be better?" />
  </TextareaGroup>
  <TextareaDescription>Our team reads every note.</TextareaDescription>
</TextareaRoot>`

export function TextareaPlayground() {
  const [autosize, setAutosize] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Textarea playground preview"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <TextareaRoot
            name="feedback"
            disabled={disabled}
            invalid={invalid}
          >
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
            {invalid ? (
              <TextareaError match>
                Add a few words to continue.
              </TextareaError>
            ) : null}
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
