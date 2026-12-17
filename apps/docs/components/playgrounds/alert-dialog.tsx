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
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { AlertDialog } from "@mintlify/mentha/alert-dialog";
import { Button } from "@mintlify/mentha/button";

const AlertDialogHero = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger
      render={
        <Button size="base" variant="secondary">
          Discard draft
        </Button>
      }
    />
    <AlertDialog.Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Viewport>
        <AlertDialog.Popup>
          <AlertDialog.Content>
            <AlertDialog.Title>Discard draft?</AlertDialog.Title>
            <AlertDialog.Description>
              You can’t undo this action.
            </AlertDialog.Description>
          </AlertDialog.Content>
          <AlertDialog.Footer>
            <AlertDialog.Close
              render={
                <Button size="base" variant="secondary">
                  Cancel
                </Button>
              }
            />
            <AlertDialog.Close
              render={
                <Button size="base" variant="destructive">
                  Discard
                </Button>
              }
            />
          </AlertDialog.Footer>
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);

export default AlertDialogHero;`

const adaptedCode = code
  .replace('import { AlertDialog } from "@mintlify/mentha/alert-dialog";', `import {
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
} from "@minthe/ui/alert-dialog";`)
  .replace('import { Button } from "@mintlify/mentha/button";', 'import { Button } from "@minthe/ui/button";')
  .replace(/AlertDialog\.Root/g, "AlertDialog")
  .replace(/AlertDialog\.Trigger/g, "AlertDialogTrigger")
  .replace(/AlertDialog\.Portal/g, "AlertDialogPortal")
  .replace(/AlertDialog\.Backdrop/g, "AlertDialogBackdrop")
  .replace(/AlertDialog\.Viewport/g, "AlertDialogViewport")
  .replace(/AlertDialog\.Popup/g, "AlertDialogPopup")
  .replace(/AlertDialog\.Content/g, "AlertDialogContent")
  .replace(/AlertDialog\.Title/g, "AlertDialogTitle")
  .replace(/AlertDialog\.Description/g, "AlertDialogDescription")
  .replace(/AlertDialog\.Footer/g, "AlertDialogFooter")
  .replace(/AlertDialog\.Close/g, "AlertDialogClose")

export function AlertDialogPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Alert dialog playground preview"
      language="tsx"
      code={adaptedCode}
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
