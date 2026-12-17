"use client"

import { Alert, AlertAction, AlertActions, AlertClose, AlertContent, AlertTitle } from "@minthe/ui/alert"
import { useState } from "react"

const AlertBannerExample = () => {
  const [open, setOpen] = useState(true)
  const [retrying, setRetrying] = useState(false)

  if (!open) {
    return null
  }

  return (
    <Alert layout="banner" variant="destructive">
      <AlertContent>
        <AlertTitle variant="destructive">Deploy failed</AlertTitle>
      </AlertContent>
      <AlertActions>
        <AlertAction
          loading={retrying}
          onClick={() => {
            setRetrying(true)
            setTimeout(() => {
              setRetrying(false)
            }, 1500)
          }}
          variant="primary"
        >
          Retry
        </AlertAction>
        <AlertClose
          onClick={() => {
            setOpen(false)
          }}
        >
          Dismiss
        </AlertClose>
      </AlertActions>
    </Alert>
  )
}

export default AlertBannerExample
