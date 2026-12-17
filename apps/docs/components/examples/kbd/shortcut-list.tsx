"use client"

import { Kbd, KbdGroup } from "@minthe/ui/kbd"

export function KbdShortcutListDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 text-body">
      <div className="flex items-center justify-between gap-4">
        <span>Search docs</span>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span>Save changes</span>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>S</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span>Close dialog</span>
        <Kbd>Esc</Kbd>
      </div>
    </div>
  )
}
