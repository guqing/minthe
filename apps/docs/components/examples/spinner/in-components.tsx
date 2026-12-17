"use client"

import { Alert, AlertContent, AlertTitle } from "@minthe/ui/alert";
import { Badge } from "@minthe/ui/badge";
import { Spinner } from "@minthe/ui/spinner";

const InComponentsExample = () => (
  <div className="flex w-full max-w-100 flex-col items-start gap-3">
    <Badge color="info" icon={<Spinner />} size="base">
      Deploying…
    </Badge>
    <Alert>
      <AlertContent>
        <AlertTitle icon={<Spinner />}>Importing 12 pages…</AlertTitle>
      </AlertContent>
    </Alert>
  </div>
);

export default InComponentsExample;
