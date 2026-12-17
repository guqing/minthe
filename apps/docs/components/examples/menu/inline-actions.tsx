"use client"

import * as React from "react"
import { MoreHorizontal } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

export function MenuInlineActionsDemo() {
  const [lastAction, setLastAction] = React.useState("none")

  return (
    <div className="flex flex-col items-start gap-2">
      <Menu>
        <MenuTrigger
          render={
            <Button
              variant="ghost"
              size="small"
              shape="square"
              aria-label="More actions"
            />
          }
        >
          <MoreHorizontal />
        </MenuTrigger>
        <MenuContent>
          <MenuItem onClick={() => setLastAction("Duplicate")}>Duplicate</MenuItem>
          <MenuItem onClick={() => setLastAction("Rename")}>Rename</MenuItem>
          <MenuSeparator />
          <MenuItem onClick={() => setLastAction("Move to trash")}>
            Move to trash
          </MenuItem>
        </MenuContent>
      </Menu>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
