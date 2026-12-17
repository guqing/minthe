"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@minthe/ui/dialog"
import { Button } from "@minthe/ui/button"
import { Input } from "@minthe/ui/input"

export function DialogInviteTeammateDemo() {
  const [open, setOpen] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [invited, setInvited] = React.useState("None")

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setInvited(email.trim())
    setEmail("")
    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-3">
      <Button variant="primary" size="base" onClick={() => setOpen(true)}>
        Invite teammate
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite teammate</DialogTitle>
            <DialogDescription>
              They will get access to this project as an editor.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="dialog-invite-email"
                className="text-label text-foreground"
              >
                Email address
              </label>
              <Input
                id="dialog-invite-email"
                type="email"
                placeholder="teammate@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="secondary"
                size="base"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="base"
                disabled={!email.trim()}
              >
                Send invite
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p className="text-meta-sm text-muted-foreground">
        Last invited: {invited}
      </p>
    </div>
  )
}
