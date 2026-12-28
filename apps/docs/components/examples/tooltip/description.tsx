"use client";

import { Button } from "@minthe-ui/ui/button";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const DescriptionExample = () => (
  <Tooltip.Root>
    <Tooltip.Trigger
      render={
        <Button size="base" variant="primary">
          Publish
        </Button>
      }
    />
    <Tooltip.Portal>
      <Tooltip.Positioner>
        <Tooltip.Popup>
          <Tooltip.Title>Publish 12 changes</Tooltip.Title>
          <Tooltip.Description>
            Readers see them within a minute.
          </Tooltip.Description>
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  </Tooltip.Root>
);

export default DescriptionExample;