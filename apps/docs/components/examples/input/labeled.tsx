"use client"

import {
  InputControl,
  InputDescription,
  InputGroup,
  InputHeader,
  InputLabel,
  InputOptional,
  InputRoot,
} from "@minthe/ui/input"
import { TooltipInfo } from "@minthe/ui/tooltip"

export function InputLabeledDemo() {
  return (
    <InputRoot className="w-full max-w-60" name="domain">
      <InputHeader>
        <InputLabel>
          Custom domain
          <InputOptional>(Optional)</InputOptional>
        </InputLabel>
        <TooltipInfo>Public address of your docs</TooltipInfo>
      </InputHeader>
      <InputGroup size="base">
        <InputControl autoComplete="url" placeholder="docs.acme.com" />
      </InputGroup>
      <InputDescription>Add a CNAME record first.</InputDescription>
    </InputRoot>
  )
}
