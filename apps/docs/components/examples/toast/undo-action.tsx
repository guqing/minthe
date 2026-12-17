"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
} from "@minthe/ui/toast"

export function ToastUndoActionDemo() {
  const manager = React.useMemo(() => createToastManager(), [])
  const [status, setStatus] = React.useState("Page active")

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <div className="flex flex-col items-start gap-2">
        <Button
          variant="secondary"
          size="base"
          onClick={() => {
            manager.add({
              title: "Page archived",
              description: "The page was moved out of the sidebar.",
              actionProps: {
                children: "Undo",
                onClick: () => {
                  setStatus("Page active")
                  manager.add({
                    title: "Page restored",
                    description: "The page is back in the sidebar.",
                  })
                },
              },
            })
            setStatus("Page archived")
          }}
        >
          Archive page
        </Button>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    </ToastProvider>
  )
}
