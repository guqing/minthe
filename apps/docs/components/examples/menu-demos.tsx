"use client"

import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

export function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" size="base" />}>
        Actions
      </MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Page</MenuLabel>
          <MenuItem>Duplicate</MenuItem>
          <MenuItem>Rename</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem>Move to trash</MenuItem>
      </MenuContent>
    </Menu>
  )
}

export function MenuCheckableDemo() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" size="base" />}>
        View options
      </MenuTrigger>
      <MenuContent>
        <MenuCheckboxItem defaultChecked>Show grid</MenuCheckboxItem>
        <MenuCheckboxItem>Show sidebar</MenuCheckboxItem>
        <MenuSeparator />
        <MenuRadioGroup defaultValue="comfortable">
          <MenuLabel>Density</MenuLabel>
          <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
          <MenuRadioItem value="compact">Compact</MenuRadioItem>
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}
