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

const AlertDialogPublishExample = () => (
  <AlertDialog>
    <AlertDialogTrigger
      render={
        <Button size="base" variant="primary">
          Publish
        </Button>
      }
    />
    <AlertDialogPortal>
      <AlertDialogBackdrop />
      <AlertDialogViewport>
        <AlertDialogPopup>
          <AlertDialogContent>
            <AlertDialogTitle>Publish 12 changes?</AlertDialogTitle>
            <AlertDialogDescription>
              Readers see the new pages within a minute.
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
                <Button size="base" variant="primary">
                  Publish
                </Button>
              }
            />
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialogViewport>
    </AlertDialogPortal>
  </AlertDialog>
)

export default AlertDialogPublishExample
