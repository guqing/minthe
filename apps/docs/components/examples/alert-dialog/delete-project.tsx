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

const AlertDialogDeleteProjectExample = () => (
  <AlertDialog>
    <AlertDialogTrigger
      render={
        <Button size="base" variant="destructive">
          Delete project
        </Button>
      }
    />
    <AlertDialogPortal>
      <AlertDialogBackdrop />
      <AlertDialogViewport>
        <AlertDialogPopup>
          <AlertDialogContent>
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
            <AlertDialogDescription>
              The site goes offline. This cannot be undone.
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
            <AlertDialogClose
              render={
                <Button size="base" variant="destructive">
                  Delete
                </Button>
              }
            />
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialogViewport>
    </AlertDialogPortal>
  </AlertDialog>
)

export default AlertDialogDeleteProjectExample
