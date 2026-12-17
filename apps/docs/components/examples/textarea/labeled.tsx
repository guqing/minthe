"use client"

import {
  TextareaControl,
  TextareaDescription,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaOptional,
  TextareaRoot,
} from "@minthe/ui/textarea"
import { TooltipInfo } from "@minthe/ui/tooltip"

export function TextareaLabeledDemo() {
  return (
    <TextareaRoot className="w-60" name="description">
      <TextareaHeader>
        <TextareaLabel>
          Page description
          <TextareaOptional>(Optional)</TextareaOptional>
        </TextareaLabel>
        <TooltipInfo>Search engines show this under the page title</TooltipInfo>
      </TextareaHeader>
      <TextareaGroup>
        <TextareaControl placeholder="What this page covers" />
      </TextareaGroup>
      <TextareaDescription>Keep it under 160 characters.</TextareaDescription>
    </TextareaRoot>
  )
}
