"use client"

import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuCheckboxItemIndicator,
  MenuCheckboxItemSwitch,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

const MenuViewOptionsExample = () => (
  <Menu>
    <MenuTrigger
      render={
        <Button size="base" variant="secondary">
          View
        </Button>
      }
    />
    <MenuPortal>
      <MenuPositioner align="start">
        <MenuPopup>
          <MenuCheckboxItem defaultChecked>
            Line numbers
            <MenuCheckboxItemSwitch />
          </MenuCheckboxItem>
          <MenuCheckboxItem>
            Word wrap
            <MenuCheckboxItemSwitch />
          </MenuCheckboxItem>
          <MenuSeparator />
          <MenuCheckboxItem defaultChecked>
            Navigation
            <MenuCheckboxItemIndicator side="end" />
          </MenuCheckboxItem>
          <MenuCheckboxItem>
            Page history
            <MenuCheckboxItemIndicator side="end" />
          </MenuCheckboxItem>
        </MenuPopup>
      </MenuPositioner>
    </MenuPortal>
  </Menu>
)

export default MenuViewOptionsExample
