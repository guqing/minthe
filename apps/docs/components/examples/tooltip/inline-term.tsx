"use client"

import {
  Tooltip,
  TooltipDescription,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

const TooltipInlineTermExample = () => (
  <p className="max-w-80 text-15-regular text-text-main-base">
    Each API key has a{" "}
    <Tooltip type="description">
      <TooltipTrigger iconRight>rate limit</TooltipTrigger>
      <TooltipPortal>
        <TooltipPositioner>
          <TooltipPopup>
            <TooltipDescription>
              100 requests per minute. Extra requests get a 429.
            </TooltipDescription>
          </TooltipPopup>
        </TooltipPositioner>
      </TooltipPortal>
    </Tooltip>
    .
  </p>
)

export default TooltipInlineTermExample
