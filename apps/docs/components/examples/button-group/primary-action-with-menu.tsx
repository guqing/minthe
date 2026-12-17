"use client"

import * as React from "react"
import { ChevronDown, Plus } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"

export function ButtonGroupPrimaryActionDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-2">
      <ButtonGroup aria-label="Create actions">
        <Button
          variant="primary"
          size="base"
          onClick={() => setLastAction("New page")}
        >
          <Plus aria-hidden="true" />
          New page
        </Button>
        <Button
          variant="primary"
          size="base"
          shape="square"
          aria-label="More create options"
          onClick={() => setLastAction("More create options")}
        >
          <ChevronDown aria-hidden="true" />
        </Button>
      </ButtonGroup>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
