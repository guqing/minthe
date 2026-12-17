"use client"

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogViewport,
} from "@minthe/ui/alert-dialog"
import { Button } from "@minthe/ui/button"
import { useState } from "react"

const AlertDialogAsyncConfirmExample = () => {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)

  const handleRevoke = () => {
    setPending(true)
    setTimeout(() => {
      setPending(false)
      setOpen(false)
    }, 1200)
  }

  return (
    <AlertDialog onOpenChange={setOpen} open={open}>
      <AlertDialogTrigger
        render={
          <Button size="base" variant="secondary">
            Revoke API key
          </Button>
        }
      />
      <AlertDialogPortal>
        <AlertDialogBackdrop />
        <AlertDialogViewport>
          <AlertDialogPopup>
            <AlertDialogContent>
              <AlertDialogTitle>Revoke this key?</AlertDialogTitle>
              <AlertDialogDescription>
                Requests using it stop working right away.
              </AlertDialogDescription>
            </AlertDialogContent>
            <AlertDialogFooter>
              <AlertDialogClose
                render={
                  <Button size="base" variant="secondary">
                    Cancel
                  </Button>
                }
              />
              <Button
                loading={pending}
                onClick={handleRevoke}
                size="base"
                variant="destructive"
              >
                Revoke
              </Button>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialogViewport>
      </AlertDialogPortal>
    </AlertDialog>
  )
}

export default AlertDialogAsyncConfirmExample
