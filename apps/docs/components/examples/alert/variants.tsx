"use client"

import { Alert, AlertContent, AlertTitle } from "@minthe/ui/alert"

const AlertVariantsExample = () => (
  <div className="flex w-full flex-col gap-2">
    <Alert variant="default">
      <AlertContent>
        <AlertTitle variant="default">Trial ends soon</AlertTitle>
      </AlertContent>
    </Alert>
    <Alert variant="info">
      <AlertContent>
        <AlertTitle variant="info">New CLI version</AlertTitle>
      </AlertContent>
    </Alert>
    <Alert variant="success">
      <AlertContent>
        <AlertTitle variant="success">Domain verified</AlertTitle>
      </AlertContent>
    </Alert>
    <Alert variant="warning">
      <AlertContent>
        <AlertTitle variant="warning">Unpublished changes</AlertTitle>
      </AlertContent>
    </Alert>
    <Alert variant="destructive">
      <AlertContent>
        <AlertTitle variant="destructive">Deploy failed</AlertTitle>
      </AlertContent>
    </Alert>
  </div>
)

export default AlertVariantsExample
