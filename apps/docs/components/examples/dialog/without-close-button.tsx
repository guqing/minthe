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

export function DialogWithoutCloseButtonDemo() {
  const [status, setStatus] = React.useState("None")

  return (
    <div className="flex flex-col gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" size="base" />}>
          Invite teammate
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Invite teammate</DialogTitle>
            <DialogDescription>
              They will receive an email invitation to this workspace.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose
              render={<Button variant="secondary" size="base" />}
              onClick={() => setStatus("Cancelled")}
            >
              Cancel
            </DialogClose>
            <DialogClose
              render={<Button variant="primary" size="base" />}
              onClick={() => setStatus("Invitation sent")}
            >
              Send invite
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
