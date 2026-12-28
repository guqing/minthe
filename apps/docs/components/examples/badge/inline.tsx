"use client"

import { Badge } from "@minthe-ui/ui/badge";

const InlineExample = () => (
  <p className="max-w-120 text-15-regular text-text-main-base">
    Deploys from{" "}
    <Badge color="violet" size="inline" type="color">
      main
    </Badge>{" "}
    go live once checks{" "}
    <span className="whitespace-nowrap">
      <Badge color="success" size="inline">
        Passed
      </Badge>
      .
    </span>
  </p>
);

export default InlineExample;
