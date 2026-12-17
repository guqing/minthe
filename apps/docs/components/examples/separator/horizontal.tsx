"use client"

import { Separator } from "@minthe/ui/separator"

export function SeparatorHorizontalDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <span className="text-body">Above</span>
      <Separator />
      <span className="text-body">Below</span>
    </div>
  )
}
