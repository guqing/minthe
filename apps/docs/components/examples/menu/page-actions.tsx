"use client"

import { Button } from "@minthe/ui/button"
import { Kbd } from "@minthe/ui/kbd"
import {
  Menu,
  MenuItem,
  MenuItemShortcut,
  MenuPopup,
  MenuPortal,
  MenuPositioner,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

type IconProps = { children: React.ReactNode; className?: string }

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
)

const Copy = () => (
  <Icon>
    <rect height="7.5" rx="2" width="7.5" x="6" y="6" />
    <path d="M10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6" />
  </Icon>
)

const Dots = () => (
  <Icon>
    <path d="M8 8.67C8.37 8.67 8.67 8.37 8.67 8C8.67 7.63 8.37 7.33 8 7.33C7.63 7.33 7.33 7.63 7.33 8C7.33 8.37 7.63 8.67 8 8.67Z" />
    <path d="M13.5 8.67C13.87 8.67 14.17 8.37 14.17 8C14.17 7.63 13.87 7.33 13.5 7.33C13.13 7.33 12.83 7.63 12.83 8C12.83 8.37 13.13 8.67 13.5 8.67Z" />
    <path d="M2.5 8.67C2.87 8.67 3.17 8.37 3.17 8C3.17 7.63 2.87 7.33 2.5 7.33C2.13 7.33 1.83 7.63 1.83 8C1.83 8.37 2.13 8.67 2.5 8.67Z" />
  </Icon>
)

const Link = () => (
  <Icon>
    <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75" />
    <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75" />
  </Icon>
)

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
)

const Trash = () => (
  <Icon>
    <path d="M2.75 4.5h10.5M6.25 4.5V3h3.5v1.5M12 4.5l-.6 8.75H4.6L4 4.5" />
  </Icon>
)

const MenuPageActionsExample = () => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label="Page actions"
          iconLeft={<Dots />}
          shape="square"
          size="base"
          variant="secondary"
        />
      }
    />
    <MenuPortal>
      <MenuPositioner align="start">
        <MenuPopup>
          <MenuItem aria-keyshortcuts="Meta+E">
            <Pencil />
            Edit page
            <MenuItemShortcut>
              <Kbd meta>E</Kbd>
            </MenuItemShortcut>
          </MenuItem>
          <MenuItem aria-keyshortcuts="Meta+D">
            <Copy />
            Duplicate
            <MenuItemShortcut>
              <Kbd meta>D</Kbd>
            </MenuItemShortcut>
          </MenuItem>
          <MenuItem>
            <Link />
            Copy link
          </MenuItem>
          <MenuSeparator />
          <MenuItem variant="destructive">
            <Trash />
            Delete page
          </MenuItem>
        </MenuPopup>
      </MenuPositioner>
    </MenuPortal>
  </Menu>
)

export default MenuPageActionsExample
