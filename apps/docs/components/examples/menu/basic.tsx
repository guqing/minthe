"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

export function MenuBasicDemo() {
  const [lastAction, setLastAction] = React.useState("none")

  return (
    <div className="flex flex-col items-start gap-2">
      <Menu>
        <MenuTrigger render={<Button variant="secondary" size="base" />}>
          Actions
        </MenuTrigger>
        <MenuContent>
          <MenuGroup>
            <MenuLabel>Page</MenuLabel>
            <MenuItem onClick={() => setLastAction("Duplicate")}>
              Duplicate
            </MenuItem>
            <MenuItem onClick={() => setLastAction("Rename")}>Rename</MenuItem>
          </MenuGroup>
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
