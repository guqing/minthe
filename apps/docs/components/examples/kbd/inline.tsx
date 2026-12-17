"use client"

import { Kbd, KbdGroup } from "@minthe/ui/kbd"

export function KbdInlineDemo() {
  return (
    <p className="max-w-sm text-body text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to open the command menu.
    </p>
  )
}
