"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"

export function ButtonGroupHorizontalDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-2">
      <ButtonGroup aria-label="Publish actions">
        <Button
          variant="secondary"
          size="base"
          onClick={() => setLastAction("Preview")}
        >
          Preview
        </Button>
        <Button
          variant="primary"
          size="base"
          onClick={() => setLastAction("Publish")}
        >
          Publish
        </Button>
      </ButtonGroup>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
