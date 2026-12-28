"use client"

import { useEffect, useState } from "react"
import { Button } from "@minthe-ui/ui/button"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@minthe-ui/ui/menu"

type Theme = "light" | "dark"

export function ProfileMenu() {
  const [theme, setTheme] = useState<Theme>("light")

  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light"
    )
  }, [])

  function applyTheme(next: Theme) {
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      window.localStorage.setItem("minthe-theme", next)
    } catch {
      // Storage can be unavailable in private windows; the class still applies.
    }
  }

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="ghost"
            size="base"
            shape="square"
            aria-label="Profile menu"
            title="Profile menu"
            className="size-8 rounded-md border border-border bg-card text-meta text-muted-foreground"
          />
        }
      >
        G
      </MenuTrigger>
      <MenuContent side="right" align="end" className="w-48">
        <MenuItemLabel>My profile</MenuItemLabel>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Theme</MenuLabel>
          <MenuRadioGroup
            value={theme}
            onValueChange={(value) =>
              applyTheme(value === "dark" ? "dark" : "light")
            }
          >
            <MenuRadioItem value="light">Light</MenuRadioItem>
            <MenuRadioItem value="dark">Dark</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuItemLabel>Log out</MenuItemLabel>
      </MenuContent>
    </Menu>
  )
}

function MenuItemLabel({ children }: { children: React.ReactNode }) {
  return <span className="px-2 py-1.5 text-body text-muted-foreground">{children}</span>
}
