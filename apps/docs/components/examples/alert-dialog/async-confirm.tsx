"use client";

import { AlertDialog } from "@minthe-ui/ui/alert-dialog";
import { Button } from "@minthe-ui/ui/button";
import { useState } from "react";

const AsyncConfirmExample = () => {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  const handleRevoke = () => {
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setOpen(false);
    }, 1200);
  };

  return (
    <AlertDialog.Root onOpenChange={setOpen} open={open}>
      <AlertDialog.Trigger
        render={
          <Button size="base" variant="secondary">
            Revoke API key
          </Button>
        }
      />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Viewport>
          <AlertDialog.Popup>
            <AlertDialog.Content>
              <AlertDialog.Title>Revoke this key?</AlertDialog.Title>
              <AlertDialog.Description>
                Requests using it stop working right away.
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
              <Button
                loading={pending}
                onClick={handleRevoke}
                size="base"
                variant="destructive"
              >
                Revoke
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Popup>
        </AlertDialog.Viewport>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};

export default AsyncConfirmExample;
