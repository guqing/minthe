"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@minthe/ui/menu"

export function MenuLinksDemo() {
  const [lastAction, setLastAction] = React.useState("none")

  return (
    <div className="flex flex-col items-start gap-2">
      <Menu>
        <MenuTrigger render={<Button variant="secondary" size="base" />}>
          Share
        </MenuTrigger>
        <MenuContent>
          <MenuLinkItem
            href="#menu-links"
            closeOnClick
            onClick={(event) => {
              event.preventDefault()
              setLastAction("Open docs")
            }}
          >
            Open docs
          </MenuLinkItem>
          <MenuItem onClick={() => setLastAction("Copy link")}>
            Copy link
          </MenuItem>
          <MenuSeparator />
          <MenuSubmenu>
            <MenuSubmenuTrigger>Export</MenuSubmenuTrigger>
            <MenuContent>
              <MenuItem onClick={() => setLastAction("Export Markdown")}>
                Markdown
              </MenuItem>
              <MenuItem onClick={() => setLastAction("Export PDF")}>
                PDF
              </MenuItem>
            </MenuContent>
          </MenuSubmenu>
        </MenuContent>
      </Menu>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
