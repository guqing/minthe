"use client";

import { Button } from "@minthe-ui/ui/button";
import { Dialog } from "@minthe-ui/ui/dialog";
import { Input } from "@minthe-ui/ui/input";
import { useState } from "react";

const RenameExample = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Getting started");

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Trigger
        render={
          <Button size="base" variant="secondary">
            Rename page
          </Button>
        }
      />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Viewport>
          <Dialog.Popup>
            <Dialog.Header>
              <Dialog.Title>Rename page</Dialog.Title>
              <Dialog.Description>
                Links to the old URL redirect to the new one.
              </Dialog.Description>
            </Dialog.Header>
            <Dialog.Content>
              <Input.Root name="title">
                <Input.Header>
                  <Input.Label>Title</Input.Label>
                </Input.Header>
                <Input.Group size="base">
                  <Input.Control onValueChange={setTitle} value={title} />
                </Input.Group>
              </Input.Root>
            </Dialog.Content>
            <Dialog.Footer>
              <Dialog.Close
                render={
                  <Button size="base" variant="secondary">
                    Cancel
                  </Button>
                }
              />
              <Button
                disabled={title.trim() === ""}
                onClick={() => {
                  setOpen(false);
                }}
                size="base"
                variant="primary"
              >
                Rename
              </Button>
            </Dialog.Footer>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default RenameExample;
