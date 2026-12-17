"use client"

import { Alert, AlertAction, AlertActions, AlertClose, AlertContent, AlertDescription, AlertTitle } from "@minthe/ui/alert"
import { Button } from "@minthe/ui/button"
import { useState } from "react"

const AlertDismissableExample = () => {
  const [open, setOpen] = useState(true)

  if (!open) {
    return (
      <Button
        onClick={() => {
          setOpen(true)
        }}
        size="base"
        variant="secondary"
      >
        Show alert
      </Button>
    )
  }

  return (
    <Alert variant="warning">
      <AlertContent>
        <AlertTitle variant="warning">API key expires soon</AlertTitle>
        <AlertDescription>
          Rotate it before requests start failing.
        </AlertDescription>
      </AlertContent>
      <AlertActions>
        <AlertClose
          onClick={() => {
            setOpen(false)
          }}
        >
          Dismiss
        </AlertClose>
        <AlertAction>Rotate key</AlertAction>
      </AlertActions>
    </Alert>
  )
}

export default AlertDismissableExample
