"use client"

import { ArrowRight, TriangleAlert } from "lucide-react"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"

export function AlertTopNoticeDemo() {
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-border">
      <Alert variant="warning" banner role="status">
        <TriangleAlert />
        <AlertTitle>Action required before January 15</AlertTitle>
        <AlertDescription>
          The legacy API is removed in v2. Update your integration guide.
        </AlertDescription>
        <AlertAction
          variant="primary"
          render={<a href="#alert-migration" />}
          nativeButton={false}
        >
          Read the migration notes
          <ArrowRight />
        </AlertAction>
      </Alert>
    </div>
  )
}
