"use client"

import { Button } from "@minthe-ui/ui/button";

const VariantsExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Button size="base" variant="primary">
      Publish
    </Button>
    <Button size="base" variant="brand">
      Upgrade
    </Button>
    <Button size="base" variant="secondary">
      Preview
    </Button>
    <Button size="base" variant="tertiary">
      Share
    </Button>
    <Button size="base" variant="ghost">
      Cancel
    </Button>
    <Button size="base" variant="destructive">
      Delete page
    </Button>
  </div>
);

export default VariantsExample;
