"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
import { Label } from "@minthe/ui/label"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@minthe/ui/drawer"

export function DrawerSideDemo() {
  const [status, setStatus] = React.useState("No changes saved")

  return (
    <div className="flex flex-col items-start gap-2">
      <Drawer>
        <DrawerTrigger render={<Button variant="secondary" size="base" />}>
          Open drawer
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Project settings</DrawerTitle>
            <DrawerDescription>
              Update the project name, domain, and visibility.
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="drawer-project-name">Project name</Label>
            <Input id="drawer-project-name" defaultValue="Minthe docs" />
          </div>
          <DrawerFooter>
            <DrawerClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Changes discarded")}
            >
              Cancel
            </DrawerClose>
            <DrawerClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Changes saved")}
            >
              Save changes
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
