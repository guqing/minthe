"use client"

import { useState } from "react"
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"

export function AlertVariantsDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <Alert>
        <Info />
        <AlertTitle>Default alert</AlertTitle>
        <AlertDescription>Use for neutral notes and context.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>Deployment failed</AlertTitle>
        <AlertDescription>Check the build logs before retrying.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheck />
        <AlertTitle>Published</AlertTitle>
        <AlertDescription>Readers can see the new version now.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>Needs review</AlertTitle>
        <AlertDescription>Two links point to missing pages.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <Info />
        <AlertTitle>New version</AlertTitle>
        <AlertDescription>A component update is available.</AlertDescription>
      </Alert>
    </div>
  )
}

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
      <Alert variant="info" banner>
        <Info />
        <AlertTitle>Migration guide updated</AlertTitle>
        <AlertDescription>
          Follow the new steps before upgrading to v2.
        </AlertDescription>
        <AlertAction onClick={() => setVisible(false)}>Dismiss</AlertAction>
      </Alert>
    </div>
  )
}
