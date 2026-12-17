"use client"

import { Alert, AlertContent, AlertDescription, AlertTitle } from "@minthe/ui/alert"
import { Spinner } from "@minthe/ui/spinner"

const AlertProgressExample = () => (
  <Alert>
    <AlertContent>
      <AlertTitle icon={<Spinner />}>Importing 12 pages…</AlertTitle>
      <AlertDescription>
        New pages appear in the sidebar as they finish.
      </AlertDescription>
    </AlertContent>
  </Alert>
)

export default AlertProgressExample
