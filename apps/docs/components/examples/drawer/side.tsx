"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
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
          <dl className="flex flex-col gap-3 text-body">
            <div className="flex flex-col gap-0.5">
              <dt className="text-meta-sm text-muted-foreground">Name</dt>
              <dd className="text-foreground">Minthe docs</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-meta-sm text-muted-foreground">Domain</dt>
              <dd className="text-foreground">docs.minthe.dev</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="text-meta-sm text-muted-foreground">Visibility</dt>
              <dd className="text-foreground">Public</dd>
            </div>
          </dl>
          <DrawerFooter>
            <DrawerClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Drawer closed")}
            >
              Close
            </DrawerClose>
            <DrawerClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Settings saved")}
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
