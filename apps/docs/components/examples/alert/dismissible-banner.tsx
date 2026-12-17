"use client"

import { useState } from "react"
import { Info } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"

export function AlertDismissibleBannerDemo() {
  const [visible, setVisible] = useState(true)

  return (
    <div className="w-full max-w-2xl">
      {visible ? (
        <div className="overflow-hidden rounded-lg border border-border">
          <Alert variant="info" banner>
            <Info />
            <AlertTitle>Migration guide updated</AlertTitle>
            <AlertDescription>
              Follow the new steps before upgrading to v2.
            </AlertDescription>
            <AlertAction onClick={() => setVisible(false)}>
              Dismiss
            </AlertAction>
          </Alert>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 text-body text-muted-foreground">
          <span>Migration notice hidden.</span>
          <AlertAction onClick={() => setVisible(true)}>Show again</AlertAction>
        </div>
      )}
    </div>
  )
}
