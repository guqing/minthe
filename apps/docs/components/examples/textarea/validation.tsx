"use client"

import {
  TextareaControl,
  TextareaDescription,
  TextareaError,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaRoot,
} from "@minthe/ui/textarea"

export function TextareaValidationDemo() {
  return (
    <TextareaRoot className="w-60" name="feedback" validationMode="onBlur">
      <TextareaHeader>
        <TextareaLabel>What went wrong?</TextareaLabel>
      </TextareaHeader>
      <TextareaGroup>
        <TextareaControl placeholder="Describe the problem" required />
      </TextareaGroup>
      <TextareaDescription>Our team reads every report.</TextareaDescription>
      <TextareaError match="valueMissing">
        Add a few words to continue.
      </TextareaError>
    </TextareaRoot>
  )
}
