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
  const [name, setName] = React.useState("Minthe")
  const [domain, setDomain] = React.useState("docs.minthe.dev")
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
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="drawer-edit-name">Project name</Label>
              <Input
                id="drawer-edit-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="drawer-edit-domain">Custom domain</Label>
              <Input
                id="drawer-edit-domain"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
              />
            </div>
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
              onClick={() => setStatus(`Saved ${name} at ${domain}`)}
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
