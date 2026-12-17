"use client"

import { Button } from "@minthe/ui/button"
import { Toaster, toast } from "@minthe/ui/toast"

const ToastActionExample = () => (
  <>
    <Toaster />
    <Button
      onClick={() => {
        toast("Page moved to trash.", {
          action: {
            label: "Undo",
            onClick: () => {
              toast("Page restored.", { variant: "success" })
            },
          },
          timeout: 8000,
        })
      }}
      size="base"
      variant="secondary"
    >
      Delete page
    </Button>
  </>
)

export default ToastActionExample
