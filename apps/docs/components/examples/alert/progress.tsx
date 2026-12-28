"use client"

import { Alert } from "@minthe-ui/ui/alert";
import { Spinner } from "@minthe-ui/ui/spinner";

const ProgressExample = () => (
  <Alert.Root>
    <Alert.Content>
      <Alert.Title icon={<Spinner />}>Importing 12 pages…</Alert.Title>
      <Alert.Description>
        New pages appear in the sidebar as they finish.
      </Alert.Description>
    </Alert.Content>
  </Alert.Root>
);

export default ProgressExample;
