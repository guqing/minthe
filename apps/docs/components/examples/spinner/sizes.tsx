"use client"

import { Spinner } from "@minthe/ui/spinner"

export function SpinnerSizesDemo() {
  return (
    <div className="flex items-center gap-4">
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  )
}
