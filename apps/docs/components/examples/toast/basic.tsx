"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
} from "@minthe/ui/toast"

export function ToastBasicDemo() {
  const manager = React.useMemo(() => createToastManager(), [])
  const [lastToast, setLastToast] = React.useState("none")

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="base"
            onClick={() => {
              manager.add({
                title: "Published",
                description: "Your changes are live.",
              })
              setLastToast("Published")
            }}
          >
            Publish
          </Button>
          <Button
            variant="secondary"
            size="base"
            onClick={() => {
              manager.add({
                type: "success",
                title: "Saved",
                description: "Draft saved to the workspace.",
              })
              setLastToast("Saved")
            }}
          >
            Show success
          </Button>
          <Button
            variant="destructive"
            size="base"
            onClick={() => {
              manager.add({
                type: "error",
                title: "Build failed",
                description: "Fix the type error and try again.",
              })
              setLastToast("Build failed")
            }}
          >
            Show error
          </Button>
        </div>
        <p className="text-meta-sm text-muted-foreground">
          Last toast: {lastToast}
        </p>
      </div>
    </ToastProvider>
  )
}
