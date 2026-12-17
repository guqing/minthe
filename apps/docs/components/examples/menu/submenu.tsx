"use client"

import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@minthe/ui/menu"

const MenuSubmenuExample = () => (
  <Menu>
    <MenuTrigger
      render={
        <Button size="base" variant="secondary">
          Organize
        </Button>
      }
    />
    <MenuPortal>
      <MenuPositioner align="start">
        <MenuPopup>
          <MenuItem>Rename</MenuItem>
          <MenuSubmenu>
            <MenuSubmenuTrigger>Move to</MenuSubmenuTrigger>
            <MenuPortal>
              <MenuPositioner>
                <MenuPopup>
                  <MenuItem>Getting started</MenuItem>
                  <MenuItem>Guides</MenuItem>
                  <MenuItem>API reference</MenuItem>
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </MenuSubmenu>
          <MenuSeparator />
          <MenuItem variant="destructive">Archive</MenuItem>
        </MenuPopup>
      </MenuPositioner>
    </MenuPortal>
  </Menu>
)

export default MenuSubmenuExample
