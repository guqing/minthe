"use client"

import { useState } from "react"
import { TriangleAlert } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"

export function AlertActionDemo() {
  const [resolved, setResolved] = useState(false)

  return (
    <div className="w-full max-w-xl">
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>{resolved ? "Links reviewed" : "Needs review"}</AlertTitle>
        <AlertDescription>
          {resolved
            ? "The warning has been acknowledged."
            : "Two links point to missing pages."}
        </AlertDescription>
        {resolved ? null : (
          <AlertAction onClick={() => setResolved(true)}>
            Mark reviewed
          </AlertAction>
        )}
      </Alert>
    </div>
  )
}
