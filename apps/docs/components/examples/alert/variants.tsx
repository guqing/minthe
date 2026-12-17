"use client"

import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@minthe/ui/alert"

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
