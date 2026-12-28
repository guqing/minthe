"use client"

import { Button } from "@minthe-ui/ui/button";
import { Collapsible } from "@minthe-ui/ui/collapsible";
import { Input } from "@minthe-ui/ui/input";

const AdvancedOptionsExample = () => (
  <Collapsible.Root className="flex w-60 flex-col">
    <Collapsible.Trigger
      render={
        <Button
          className="w-fit"
          iconLeft={<Collapsible.Icon />}
          size="small"
          variant="ghost"
        >
          Advanced options
        </Button>
      }
    />
    <Collapsible.Panel>
      <div className="px-0.5 pt-2.5 pb-1">
        <Input.Root name="branch">
          <Input.Header>
            <Input.Label>Deploy branch</Input.Label>
          </Input.Header>
          <Input.Group size="base">
            <Input.Control defaultValue="main" />
          </Input.Group>
        </Input.Root>
      </div>
    </Collapsible.Panel>
  </Collapsible.Root>
);

export default AdvancedOptionsExample;
