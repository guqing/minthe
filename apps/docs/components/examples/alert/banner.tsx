"use client";

import { Alert } from "@minthe-ui/ui/alert";
import { useState } from "react";

const BannerExample = () => {
  const [open, setOpen] = useState(true);
  const [retrying, setRetrying] = useState(false);

  if (!open) {
    return null;
  }

  return (
    <Alert.Root layout="banner" variant="destructive">
      <Alert.Content>
        <Alert.Title variant="destructive">Deploy failed</Alert.Title>
      </Alert.Content>
      <Alert.Actions>
        <Alert.Action
          loading={retrying}
          onClick={() => {
            setRetrying(true);
            setTimeout(() => {
              setRetrying(false);
            }, 1500);
          }}
          variant="primary"
        >
          Retry
        </Alert.Action>
        <Alert.Close
          onClick={() => {
            setOpen(false);
          }}
        >
          Dismiss
        </Alert.Close>
      </Alert.Actions>
    </Alert.Root>
  );
};

export default BannerExample;
