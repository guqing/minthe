"use client";

import { Button } from "@minthe-ui/ui/button";
import { toast } from "@minthe-ui/ui/toast";

const ProgressExample = () => (
  <Button
    onClick={() => {
      const id = toast("Uploading 3 images…", { timeout: 0 });
      setTimeout(() => {
        toast.update(id, {
          message: "3 images uploaded.",
          timeout: 5000,
          variant: "success",
        });
      }, 2000);
    }}
    size="base"
    variant="secondary"
  >
    Upload images
  </Button>
);

export default ProgressExample;