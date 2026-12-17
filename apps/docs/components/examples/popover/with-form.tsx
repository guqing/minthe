"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"
import { Label } from "@minthe/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@minthe/ui/popover"

export function PopoverWithFormDemo() {
  const [open, setOpen] = React.useState(false)
  const [note, setNote] = React.useState("")
  const [saved, setSaved] = React.useState("No note saved")

  return (
    <div className="flex flex-col items-start gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="secondary" size="base" />}>
          Edit note
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Quick note</PopoverTitle>
            <PopoverDescription>Visible to workspace editors.</PopoverDescription>
          </PopoverHeader>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="popover-note">Note</Label>
            <Input
              id="popover-note"
              value={note}
              placeholder="Add a short note"
              onChange={(event) => setNote(event.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              size="small"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="small"
              onClick={() => {
                setSaved(note.trim() || "Empty note")
                setOpen(false)
              }}
            >
              Save
            </Button>
          </div>
        </PopoverContent>
      </Popover>
      <p className="text-meta-sm text-muted-foreground">Saved: {saved}</p>
    </div>
  )
}
