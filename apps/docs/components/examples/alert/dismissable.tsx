"use client";

import { Alert } from "@minthe-ui/ui/alert";
import { Button } from "@minthe-ui/ui/button";
import { useState } from "react";

const DismissableExample = () => {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button
        onClick={() => {
          setOpen(true);
        }}
        size="base"
        variant="secondary"
      >
        Show alert
      </Button>
    );
  }

  return (
    <Alert.Root variant="warning">
      <Alert.Content>
        <Alert.Title variant="warning">API key expires soon</Alert.Title>
        <Alert.Description>
          Rotate it before requests start failing.
        </Alert.Description>
      </Alert.Content>
      <Alert.Actions>
        <Alert.Close
          onClick={() => {
            setOpen(false);
          }}
        >
          Dismiss
        </Alert.Close>
        <Alert.Action>Rotate key</Alert.Action>
      </Alert.Actions>
    </Alert.Root>
  );
};

export default DismissableExample;
