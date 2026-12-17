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

  const save = (shouldFail: boolean) => {
    setStatus(shouldFail ? "Saving (will fail)…" : "Saving…")
    void manager
      .promise(
        new Promise<void>((resolve, reject) => {
          window.setTimeout(() => {
            if (shouldFail) reject(new Error("Upload failed"))
            else resolve()
          }, 1200)
        }),
        {
          loading: { title: "Saving", description: "Uploading changes." },
          success: { title: "Saved", description: "Changes are live." },
          error: { title: "Save failed", description: "Try again." },
        }
      )
      .then(() => setStatus("Saved"))
      .catch(() => setStatus("Save failed"))
  }

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="base" onClick={() => save(false)}>
            Save changes
          </Button>
          <Button variant="destructive" size="base" onClick={() => save(true)}>
            Save with error
          </Button>
        </div>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    </ToastProvider>
  )
}
