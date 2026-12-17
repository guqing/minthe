"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
} from "@minthe/ui/toast"

export function ToastActionDemo() {
  const manager = React.useMemo(() => createToastManager(), [])
  const [status, setStatus] = React.useState("Page exists")

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <Button
          variant="secondary"
          size="base"
          onClick={() => {
            manager.add({
              title: "Page deleted",
              description: "The page was moved to trash.",
              actionProps: {
                children: "Undo",
                onClick: () => {
                  setStatus("Page restored")
                  manager.add({
                    title: "Restored",
                    description: "The page is back in your workspace.",
                  })
                },
              },
            })
            setStatus("Page deleted")
          }}
        >
          Delete page
        </Button>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    </ToastProvider>
  )
}
