"use client";

import { Button } from "@minthe-ui/ui/button";
import { Input } from "@minthe-ui/ui/input";
import { Popover } from "@minthe-ui/ui/popover";

const RenameExample = () => (
  <Popover.Root>
    <Popover.Trigger
      render={
        <Button size="base" variant="secondary">
          Rename page
        </Button>
      }
    />
    <Popover.Portal>
      <Popover.Positioner align="start">
        <Popover.Popup className="w-80">
          <Popover.Header>
            <Popover.Title>Rename page</Popover.Title>
            <Popover.Description>
              The slug updates with the title.
            </Popover.Description>
          </Popover.Header>
          <Input.Root name="title">
            <Input.Header>
              <Input.Label>Title</Input.Label>
            </Input.Header>
            <Input.Group size="base" surface={2}>
              <Input.Control defaultValue="Getting started" />
            </Input.Group>
          </Input.Root>
          <Popover.Footer>
            <Popover.Close
              render={
                <Button size="small" variant="secondary">
                  Cancel
                </Button>
              }
            />
            <Popover.Close
              render={
                <Button size="small" variant="primary">
                  Save
                </Button>
              }
            />
          </Popover.Footer>
        </Popover.Popup>
      </Popover.Positioner>
    </Popover.Portal>
  </Popover.Root>
);

export default RenameExample;