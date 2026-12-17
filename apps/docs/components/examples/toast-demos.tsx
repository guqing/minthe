"use client"

import * as React from "react"
import { Button } from "@minthe/ui/button"
import {
  Toaster,
  ToastProvider,
  createToastManager,
  toast,
} from "@minthe/ui/toast"

export function ToastDemo() {
  return (
    <ToastProvider>
      <Toaster />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="base"
          onClick={() =>
            toast.add({
              title: "Published",
              description: "Your changes are live.",
            })
          }
        >
          Publish
        </Button>
        <Button
          variant="secondary"
          size="base"
          onClick={() =>
            toast.add({
              type: "success",
              title: "Saved",
              description: "Draft saved to the workspace.",
            })
          }
        >
          Show success
        </Button>
        <Button
          variant="destructive"
          size="base"
          onClick={() =>
            toast.add({
              type: "error",
              title: "Build failed",
              description: "Fix the type error and try again.",
            })
          }
        >
          Show error
        </Button>
      </div>
    </ToastProvider>
  )
}

export function ToastActionDemo() {
  const manager = React.useMemo(() => createToastManager(), [])

  return (
    <ToastProvider toastManager={manager}>
      <Toaster />
      <Button
        variant="secondary"
        size="base"
        onClick={() =>
          manager.add({
            title: "Page deleted",
            description: "The page was moved to trash.",
            actionProps: {
              children: "Undo",
              onClick: () =>
                manager.add({
                  title: "Restored",
                  description: "The page is back in your workspace.",
                }),
            },
          })
        }
      >
        Delete page
      </Button>
    </ToastProvider>
  )
}
