"use client"

import { Button } from "@minthe/ui/button"
import {
  InputControl,
  InputGroup,
  InputRoot,
  InputShortcut,
} from "@minthe/ui/input"
import { Kbd } from "@minthe/ui/kbd"

const InControlsExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <InputRoot className="w-60" name="search">
      <InputGroup size="base">
        <InputControl
          aria-keyshortcuts="Meta+K Control+K"
          aria-label="Search"
          placeholder="Search docs"
          type="search"
        />
        <InputShortcut>
          <Kbd meta>K</Kbd>
        </InputShortcut>
      </InputGroup>
    </InputRoot>
    <Button
      aria-keyshortcuts="Meta+Enter Control+Enter"
      shortcut={<Kbd enter meta />}
      size="base"
      variant="primary"
    >
      Publish
    </Button>
  </div>
)

export default InControlsExample
