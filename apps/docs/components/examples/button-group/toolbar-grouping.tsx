"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import { ButtonGroup } from "@minthe/ui/button-group"

export function ButtonGroupToolbarDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-2">
      <ButtonGroup role="toolbar" aria-label="Editor toolbar">
        <Button
          variant="ghost"
          size="base"
          onClick={() => setLastAction("Save draft")}
        >
          Save draft
        </Button>
        <Button
          variant="ghost"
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
