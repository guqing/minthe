"use client";

import { Spinner } from "@minthe-ui/ui/spinner";

const ColorExample = () => (
  <div className="flex items-center gap-4">
    <Spinner />
    <Spinner className="text-text-alert-destructive" />
    <Spinner className="size-6 [--spinner-arc:var(--icon-special-violet)]" />
  </div>
);

export default ColorExample;