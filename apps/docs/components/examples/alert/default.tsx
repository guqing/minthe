"use client"

import { Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@minthe/ui/alert"

export function AlertDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <Alert role="status">
        <Info />
        <AlertTitle>Draft saved</AlertTitle>
        <AlertDescription>Your changes are saved automatically.</AlertDescription>
      </Alert>
    </div>
  )
}
