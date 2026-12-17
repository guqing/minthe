"use client"

import { Plus } from "lucide-react"
import { Button } from "@minthe/ui/button"

export function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="primary" size="base">
        <Plus />
        New page
      </Button>
      <Button variant="brand" size="base">
        Upgrade
      </Button>
      <Button variant="secondary" size="base">
        Preview
      </Button>
      <Button variant="tertiary" size="base">
        Learn more
      </Button>
      <Button variant="ghost" size="base">
        Cancel
      </Button>
      <Button variant="destructive" size="base">
        Delete page
      </Button>
    </div>
  )
}
