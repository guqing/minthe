"use client";

import { Button } from "@minthe-ui/ui/button";
import { Drawer } from "@minthe-ui/ui/drawer";
import { Input } from "@minthe-ui/ui/input";
import { useState } from "react";

const EditProfileExample = () => {
  const [open, setOpen] = useState(false);

  return (
    <Drawer.Root onOpenChange={setOpen} open={open}>
      <Drawer.Trigger
        render={
          <Button size="base" variant="secondary">
            Edit profile
          </Button>
        }
      />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Header>
              <Drawer.Title>Edit profile</Drawer.Title>
              <Drawer.Description>
                Your name and role show on pages you author.
              </Drawer.Description>
            </Drawer.Header>
            <Drawer.Content>
              <form
                className="flex flex-col gap-4"
                id="profile"
                onSubmit={(event) => {
                  event.preventDefault();
                  setOpen(false);
                }}
              >
                <Input.Root name="name">
                  <Input.Header>
                    <Input.Label>Name</Input.Label>
                  </Input.Header>
                  <Input.Group size="base" surface={2}>
                    <Input.Control
                      autoComplete="name"
                      defaultValue="Ada Park"
                    />
                  </Input.Group>
                </Input.Root>
                <Input.Root name="role">
                  <Input.Header>
                    <Input.Label>Role</Input.Label>
                  </Input.Header>
                  <Input.Group size="base" surface={2}>
                    <Input.Control defaultValue="Developer advocate" />
                  </Input.Group>
                </Input.Root>
              </form>
            </Drawer.Content>
            <Drawer.Footer>
              <Drawer.Close
                render={
                  <Button size="base" variant="secondary">
                    Cancel
                  </Button>
                }
              />
              <Button
                form="profile"
                size="base"
                type="submit"
                variant="primary"
              >
                Save
              </Button>
            </Drawer.Footer>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default EditProfileExample;
