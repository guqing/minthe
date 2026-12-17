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

export function DrawerBottomDemo() {
  const [status, setStatus] = React.useState("No filters applied")

  return (
    <div className="flex flex-col items-start gap-2">
      <Drawer swipeDirection="down">
        <DrawerTrigger render={<Button variant="secondary" size="base" />}>
          Open bottom sheet
        </DrawerTrigger>
        <DrawerContent side="bottom">
          <DrawerHeader>
            <DrawerTitle>Filter results</DrawerTitle>
            <DrawerDescription>
              Narrow the list by status and owner before exporting.
            </DrawerDescription>
          </DrawerHeader>
          <p className="text-body text-muted-foreground">
            Sweep down or press Escape to dismiss the sheet.
          </p>
          <DrawerFooter>
            <DrawerClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("No filters applied")}
            >
              Close
            </DrawerClose>
            <DrawerClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Filters applied")}
            >
              Apply filters
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
