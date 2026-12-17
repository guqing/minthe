"use client"

import {
  TextareaControl,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaRoot,
} from "@minthe/ui/textarea"

export function TextareaAutosizeDemo() {
  return (
    <TextareaRoot className="w-60" name="message">
      <TextareaHeader>
        <TextareaLabel>Message</TextareaLabel>
      </TextareaHeader>
      <TextareaGroup>
        <TextareaControl
          autosize
          maxRows={6}
          minRows={2}
          placeholder="Ask the assistant"
        />
      </TextareaGroup>
    </TextareaRoot>
  )
}
