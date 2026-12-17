"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
} from "@minthe/ui/toast"

export function ToastPriorityDemo() {
  const manager = React.useMemo(() => createToastManager(), [])
  const [status, setStatus] = React.useState("Session active")

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="destructive"
            size="base"
            onClick={() => {
              manager.add({
                title: "Session expired",
                description: "Sign in again to keep editing.",
                priority: "high",
                timeout: 0,
              })
              setStatus("Session expired")
            }}
          >
            Expire session
          </Button>
          <Button variant="secondary" size="base" onClick={() => manager.close()}>
            Dismiss all
          </Button>
        </div>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    </ToastProvider>
  )
}
