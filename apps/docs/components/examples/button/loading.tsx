"use client";

import { useState } from "react";
import { Button } from "@minthe/ui/button";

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
