"use client"

import { useState } from "react"
import { CircleCheck } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"

export function AlertBannerDemo() {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return (
      <div className="flex w-full max-w-2xl items-center justify-between rounded-lg border border-border bg-card p-4 text-body text-muted-foreground">
        <span>Banner dismissed.</span>
        <AlertAction onClick={() => setVisible(true)}>Restore</AlertAction>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-border">
      <Alert variant="success" banner>
        <CircleCheck />
        <AlertTitle>Workspace upgraded</AlertTitle>
        <AlertDescription>
          The new editor is available to every member.
        </AlertDescription>
        <AlertAction onClick={() => setVisible(false)}>Dismiss</AlertAction>
      </Alert>
    </div>
  )
}
