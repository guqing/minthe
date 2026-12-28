"use client";

import { Button } from "@minthe-ui/ui/button";
import { Input } from "@minthe-ui/ui/input";
import { Kbd } from "@minthe-ui/ui/kbd";

const InControlsExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <Input.Root className="w-60" name="search">
      <Input.Group size="base">
        <Input.Control
          aria-keyshortcuts="Meta+K Control+K"
          aria-label="Search"
          placeholder="Search docs"
          type="search"
        />
        <Input.Shortcut>
          <Kbd meta>K</Kbd>
        </Input.Shortcut>
      </Input.Group>
    </Input.Root>
    <Button
      aria-keyshortcuts="Meta+Enter Control+Enter"
      shortcut={<Kbd enter meta />}
      size="base"
      variant="primary"
    >
      Publish
    </Button>
  </div>
);

export default InControlsExample;