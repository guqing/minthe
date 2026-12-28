"use client"

import { AlertDialog } from "@minthe-ui/ui/alert-dialog";
import { Button } from "@minthe-ui/ui/button";

const PublishExample = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger
      render={
        <Button size="base" variant="primary">
          Publish
        </Button>
      }
    />
    <AlertDialog.Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Viewport>
        <AlertDialog.Popup>
          <AlertDialog.Content>
            <AlertDialog.Title>Publish 12 changes?</AlertDialog.Title>
            <AlertDialog.Description>
              Readers see the new pages within a minute.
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
                <Button size="base" variant="primary">
                  Publish
                </Button>
              }
            />
          </AlertDialog.Footer>
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);

export default PublishExample;
