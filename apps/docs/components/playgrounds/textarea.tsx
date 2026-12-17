"use client"

import {
  TextareaControl,
  TextareaDescription,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaRoot,
} from "@minthe/ui/textarea"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { TextareaControl, TextareaDescription, TextareaGroup, TextareaHeader, TextareaLabel, TextareaRoot } from "@minthe/ui/textarea";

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
  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Textarea playground preview"
      code={code}
      preview={
        <div className="w-full max-w-60">
          <TextareaRoot name="feedback">
            <TextareaHeader>
              <TextareaLabel>Feedback</TextareaLabel>
            </TextareaHeader>
            <TextareaGroup>
              <TextareaControl placeholder="What could be better?" />
            </TextareaGroup>
            <TextareaDescription>
              Our team reads every note.
            </TextareaDescription>
          </TextareaRoot>
        </div>
      }
    />
  )
}
