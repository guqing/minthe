"use client"

import { Badge } from "@minthe-ui/ui/badge";

const StatusExample = () => (
  <div className="flex flex-col items-start gap-3 max-sm:items-center">
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Badge color="info" size="base">
        Queued
      </Badge>
      <Badge color="success" size="base">
        Passed
      </Badge>
      <Badge color="warning" size="base">
        Needs review
      </Badge>
      <Badge color="destructive" size="base">
        Failed
      </Badge>
    </div>
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Badge color="info" size="base" type="default">
        Queued
      </Badge>
      <Badge color="success" size="base" type="default">
        Passed
      </Badge>
      <Badge color="warning" size="base" type="default">
        Needs review
      </Badge>
      <Badge color="destructive" size="base" type="default">
        Failed
      </Badge>
    </div>
  </div>
);

export default StatusExample;
