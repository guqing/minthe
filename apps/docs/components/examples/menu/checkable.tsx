"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

export function MenuCheckableDemo() {
  const [grid, setGrid] = React.useState(true)
  const [sidebar, setSidebar] = React.useState(false)
  const [density, setDensity] = React.useState("comfortable")

  return (
    <div className="flex flex-col items-start gap-2">
      <Menu>
        <MenuTrigger render={<Button variant="secondary" size="base" />}>
          View options
        </MenuTrigger>
        <MenuContent>
          <MenuCheckboxItem
            checked={grid}
            onCheckedChange={(checked) => setGrid(Boolean(checked))}
          >
            Show grid
          </MenuCheckboxItem>
          <MenuCheckboxItem
            checked={sidebar}
            onCheckedChange={(checked) => setSidebar(Boolean(checked))}
          >
            Show sidebar
          </MenuCheckboxItem>
          <MenuSeparator />
          <MenuRadioGroup
            value={density}
            onValueChange={(value) => setDensity(String(value))}
          >
            <MenuLabel>Density</MenuLabel>
            <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
            <MenuRadioItem value="compact">Compact</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
      <p className="text-meta-sm text-muted-foreground">
        Grid: {grid ? "shown" : "hidden"} · Sidebar:{" "}
        {sidebar ? "shown" : "hidden"} · Density: {density}
      </p>
    </div>
  )
}
