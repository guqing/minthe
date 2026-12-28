"use client"

import { AlertDialog } from "@minthe-ui/ui/alert-dialog";
import { Button } from "@minthe-ui/ui/button";

const DeleteProjectExample = () => (
  <AlertDialog.Root>
    <AlertDialog.Trigger
      render={
        <Button size="base" variant="destructive">
          Delete project
        </Button>
      }
    />
    <AlertDialog.Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Viewport>
        <AlertDialog.Popup>
          <AlertDialog.Content>
            <AlertDialog.Title>Delete project?</AlertDialog.Title>
            <AlertDialog.Description>
              The site goes offline. This cannot be undone.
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
                  Delete
                </Button>
              }
            />
          </AlertDialog.Footer>
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);

export default DeleteProjectExample;
