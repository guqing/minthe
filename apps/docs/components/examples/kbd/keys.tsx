"use client"

import { Kbd, KbdGroup } from "@minthe/ui/kbd"

export function KbdKeysDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-body text-muted-foreground">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>S</Kbd>
      </KbdGroup>
      <Kbd>Esc</Kbd>
    </div>
  )
}
