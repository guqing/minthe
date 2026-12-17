"use client"

import { Button } from "@minthe/ui/button"
import {
  Tooltip,
  TooltipDescription,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipTitle,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

const TooltipDescriptionExample = () => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button size="base" variant="primary">
          Publish
        </Button>
      }
    />
    <TooltipPortal>
      <TooltipPositioner>
        <TooltipPopup>
          <TooltipTitle>Publish 12 changes</TooltipTitle>
          <TooltipDescription>
            Readers see them within a minute.
          </TooltipDescription>
        </TooltipPopup>
      </TooltipPositioner>
    </TooltipPortal>
  </Tooltip>
)

export default TooltipDescriptionExample
