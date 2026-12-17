"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
} from "@minthe/ui/toast"

export function ToastPromiseDemo() {
  const manager = React.useMemo(() => createToastManager(), [])
  const [status, setStatus] = React.useState("Idle")

  const save = () => {
    setStatus("Saving…")
    void manager
      .promise(
        new Promise<void>((resolve) => {
          window.setTimeout(resolve, 1200)
        }),
        {
          loading: { title: "Saving", description: "Uploading changes." },
          success: { title: "Saved", description: "Changes are live." },
          error: { title: "Save failed", description: "Try again." },
        }
      )
      .then(() => setStatus("Saved"))
  }

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <Button variant="primary" size="base" onClick={save}>
          Save changes
        </Button>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    </ToastProvider>
  )
}
