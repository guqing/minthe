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

const changes = [
  "3 pages updated",
  "Navigation order changed",
  "Assistant answers regenerated",
]

export function DialogPublishConfirmationDemo() {
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="primary" size="base" />}>
          Review and publish
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Publish 3 changes?</DialogTitle>
            <DialogDescription>
              These updates go live for every reader at once.
            </DialogDescription>
          </DialogHeader>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-body text-muted-foreground marker:text-icon">
            {changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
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
              Publish now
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
