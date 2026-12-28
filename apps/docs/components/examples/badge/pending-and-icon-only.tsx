"use client"

import { Badge } from "@minthe-ui/ui/badge";
import { Spinner } from "@minthe-ui/ui/spinner";

const PendingAndIconOnlyExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Badge color="info" icon={<Spinner />} size="base">
      Deploying…
    </Badge>
    <Badge aria-label="Passed" color="success" size="base" />
    <Badge aria-label="Failed" color="destructive" size="base" />
  </div>
);

export default PendingAndIconOnlyExample;
