"use client";

import { Alert } from "@minthe-ui/ui/alert";
import { Badge } from "@minthe-ui/ui/badge";
import { Spinner } from "@minthe-ui/ui/spinner";

const InComponentsExample = () => (
  <div className="flex w-full max-w-100 flex-col items-start gap-3">
    <Badge color="info" icon={<Spinner />} size="base">
      Deploying…
    </Badge>
    <Alert.Root>
      <Alert.Content>
        <Alert.Title icon={<Spinner />}>Importing 12 pages…</Alert.Title>
      </Alert.Content>
    </Alert.Root>
  </div>
);

export default InComponentsExample;