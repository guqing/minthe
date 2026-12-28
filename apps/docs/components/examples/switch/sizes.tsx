"use client";

import { Switch } from "@minthe-ui/ui/switch";

const SizesExample = () => (
  <div className="flex items-center gap-6">
    <Switch.Root aria-label="Email notifications" defaultChecked size="base">
      <Switch.Thumb />
    </Switch.Root>
    <Switch.Root aria-label="Push notifications" defaultChecked size="small">
      <Switch.Thumb />
    </Switch.Root>
  </div>
);

export default SizesExample;