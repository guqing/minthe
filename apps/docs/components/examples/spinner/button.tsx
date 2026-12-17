"use client"

import { Button } from "@minthe/ui/button"

export function SpinnerButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="primary" size="base" loading>
        Save changes
      </Button>
      <Button variant="secondary" size="base" loading>
        Publishing
      </Button>
    </div>
  )
}
