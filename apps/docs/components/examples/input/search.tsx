"use client"

import {
  InputControl,
  InputGroup,
  InputRoot,
  InputShortcut,
} from "@minthe/ui/input"
import { Kbd } from "@minthe/ui/kbd"

export function InputSearchDemo() {
  return (
    <InputRoot className="w-full max-w-60" name="search">
      <InputGroup size="base">
        <InputControl
          aria-keyshortcuts="Meta+K"
          aria-label="Search docs"
          placeholder="Search…"
          type="search"
        />
        <InputShortcut>
          <Kbd meta>K</Kbd>
        </InputShortcut>
      </InputGroup>
    </InputRoot>
  )
}
