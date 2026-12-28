"use client"

import { Alert } from "@minthe-ui/ui/alert";

const VariantsExample = () => (
  <div className="flex w-full flex-col gap-2">
    <Alert.Root variant="default">
      <Alert.Content>
        <Alert.Title variant="default">Trial ends soon</Alert.Title>
      </Alert.Content>
    </Alert.Root>
    <Alert.Root variant="info">
      <Alert.Content>
        <Alert.Title variant="info">New CLI version</Alert.Title>
      </Alert.Content>
    </Alert.Root>
    <Alert.Root variant="success">
      <Alert.Content>
        <Alert.Title variant="success">Domain verified</Alert.Title>
      </Alert.Content>
    </Alert.Root>
    <Alert.Root variant="warning">
      <Alert.Content>
        <Alert.Title variant="warning">Unpublished changes</Alert.Title>
      </Alert.Content>
    </Alert.Root>
    <Alert.Root variant="destructive">
      <Alert.Content>
        <Alert.Title variant="destructive">Deploy failed</Alert.Title>
      </Alert.Content>
    </Alert.Root>
  </div>
);

export default VariantsExample;
