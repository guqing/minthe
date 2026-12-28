"use client";

import { Button } from "@minthe-ui/ui/button";
import { useState } from "react";

const LoadingExample = () => {
  const [saving, setSaving] = useState(false);

  return (
    <Button
      loading={saving}
      onClick={() => {
        setSaving(true);
        setTimeout(() => {
          setSaving(false);
        }, 1500);
      }}
      size="base"
      variant="primary"
    >
      Save
    </Button>
  );
};

export default LoadingExample;
