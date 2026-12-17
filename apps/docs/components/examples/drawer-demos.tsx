"use client"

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

export function DrawerDemo() {
  return (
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
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" size="base" />}>
            Cancel
          </DrawerClose>
          <Button variant="primary" size="base">
            Save changes
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export function DrawerBottomDemo() {
  return (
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
          <DrawerClose render={<Button variant="secondary" size="base" />}>
            Close
          </DrawerClose>
          <Button variant="primary" size="base">
            Apply filters
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
