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
} from "@minthe-ui/ui/alert-dialog"
import { Button } from "@minthe-ui/ui/button"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import {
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
} from "@minthe-ui/ui/alert-dialog";
import { Button } from "@minthe-ui/ui/button";

const AlertDialogHero = () => (
  <AlertDialog>
    <AlertDialogTrigger
      render={
        <Button size="base" variant="secondary">
          Discard draft
        </Button>
      }
    />
    <AlertDialogPortal>
      <AlertDialogBackdrop />
      <AlertDialogViewport>
        <AlertDialogPopup>
          <AlertDialogContent>
            <AlertDialogTitle>Discard draft?</AlertDialogTitle>
            <AlertDialogDescription>
              You can’t undo this action.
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
                  Discard
                </Button>
              }
            />
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialogViewport>
    </AlertDialogPortal>
  </AlertDialog>
);

export default AlertDialogHero;`

export function AlertDialogPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Alert dialog demo"
      language="tsx"
      code={code}
      preview={
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button size="base" variant="secondary">
                Discard draft
              </Button>
            }
          />
          <AlertDialogPortal>
            <AlertDialogBackdrop />
            <AlertDialogViewport>
              <AlertDialogPopup>
                <AlertDialogContent>
                  <AlertDialogTitle>Discard draft?</AlertDialogTitle>
                  <AlertDialogDescription>
                    You can’t undo this action.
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
                        Discard
                      </Button>
                    }
                  />
                </AlertDialogFooter>
              </AlertDialogPopup>
            </AlertDialogViewport>
          </AlertDialogPortal>
        </AlertDialog>
      }
    />
  )
}
