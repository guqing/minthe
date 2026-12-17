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

export function DrawerEditFormDemo() {
  const [status, setStatus] = React.useState("Ready")

  return (
    <div className="flex flex-col items-start gap-2">
      <Drawer>
        <DrawerTrigger render={<Button variant="secondary" size="base" />}>
          Edit project
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Edit project</DrawerTitle>
            <DrawerDescription>Changes apply immediately.</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="drawer-edit-name">Project name</Label>
            <Input id="drawer-edit-name" defaultValue="Minthe" />
          </div>
          <DrawerFooter>
            <DrawerClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Cancelled")}
            >
              Cancel
            </DrawerClose>
            <DrawerClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Saved")}
            >
              Save
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
