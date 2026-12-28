"use client";

import { Button } from "@minthe-ui/ui/button";
import { toast } from "@minthe-ui/ui/toast";

const ActionExample = () => (
  <Button
    onClick={() => {
      toast("Page moved to trash.", {
        action: {
          label: "Undo",
          onClick: () => {
            toast("Page restored.", { variant: "success" });
          },
        },
        timeout: 8000,
      });
    }}
    size="base"
    variant="secondary"
  >
    Delete page
  </Button>
);

export default ActionExample;