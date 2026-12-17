"use client"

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

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="primary" size="base" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Publish this page?</DialogTitle>
          <DialogDescription>
            Readers will see the new version as soon as it is published.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" size="base" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button variant="primary" size="base" />}>
            Publish
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
