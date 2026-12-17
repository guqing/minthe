"use client"

import { TooltipLink } from "@minthe/ui/tooltip"

const TooltipLinkPreviewExample = () => (
  <p className="max-w-80 text-15-regular text-text-main-base">
    Read{" "}
    <TooltipLink href="https://mintlify.com/docs/quickstart" iconRight>
      the quickstart
    </TooltipLink>{" "}
    before you add a domain.
  </p>
)

export default TooltipLinkPreviewExample
