"use client"

import { Button } from "@minthe/ui/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from "@minthe/ui/dialog"
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"
import { useState } from "react"

const DialogRenameExample = () => {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("Getting started")

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger
        render={
          <Button size="base" variant="secondary">
            Rename page
          </Button>
        }
      />
      <DialogPortal>
        <DialogBackdrop />
        <DialogViewport>
          <DialogPopup>
            <DialogHeader>
              <DialogTitle>Rename page</DialogTitle>
              <DialogDescription>
                Links to the old URL redirect to the new one.
              </DialogDescription>
            </DialogHeader>
            <DialogContent>
              <InputRoot name="title">
                <InputHeader>
                  <InputLabel>Title</InputLabel>
                </InputHeader>
                <InputGroup size="base">
                  <InputControl
                    onChange={(event) => setTitle(event.target.value)}
                    value={title}
                  />
                </InputGroup>
              </InputRoot>
            </DialogContent>
            <DialogFooter>
              <DialogClose
                render={
                  <Button size="base" variant="secondary">
                    Cancel
                  </Button>
                }
              />
              <Button
                disabled={title.trim() === ""}
                onClick={() => {
                  setOpen(false)
                }}
                size="base"
                variant="primary"
              >
                Rename
              </Button>
            </DialogFooter>
          </DialogPopup>
        </DialogViewport>
      </DialogPortal>
    </Dialog>
  )
}

export default DialogRenameExample
