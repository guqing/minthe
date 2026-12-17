"use client"

import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuItemDescription,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuTrigger,
} from "@minthe/ui/menu"

const MenuSortExample = () => (
  <Menu>
    <MenuTrigger
      render={
        <Button size="base" variant="secondary">
          Sort
        </Button>
      }
    />
    <MenuPortal>
      <MenuPositioner align="start">
        <MenuPopup className="max-w-75">
          <MenuRadioGroup defaultValue="updated">
            <MenuRadioItem value="updated">
              <MenuRadioItemIndicator />
              Last updated
              <MenuItemDescription>Recently edited first</MenuItemDescription>
            </MenuRadioItem>
            <MenuRadioItem value="views">
              <MenuRadioItemIndicator />
              Most viewed
              <MenuItemDescription>
                Views in the last 30 days
              </MenuItemDescription>
            </MenuRadioItem>
            <MenuRadioItem value="title">
              <MenuRadioItemIndicator />
              Title
              <MenuItemDescription>A to Z</MenuItemDescription>
            </MenuRadioItem>
          </MenuRadioGroup>
        </MenuPopup>
      </MenuPositioner>
    </MenuPortal>
  </Menu>
)

export default MenuSortExample
