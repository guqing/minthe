"use client"

import * as React from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@minthe/ui/dialog"
import { Button } from "@minthe/ui/button"

export function DialogDefaultDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="primary" size="base" />}>
          Publish page
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Publish this page?</DialogTitle>
            <DialogDescription>
              Readers will see the new version as soon as it is published.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setLastAction("Cancelled")}
            >
              Cancel
            </DialogClose>
            <DialogClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setLastAction("Published")}
            >
              Publish
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="text-meta-sm text-muted-foreground">
        Last action: {lastAction}
      </p>
    </div>
  )
}
