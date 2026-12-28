"use client";

import { Tooltip } from "@minthe-ui/ui/tooltip";

const InlineTermExample = () => (
  <p className="max-w-80 text-15-regular text-text-main-base">
    Each API key has a{" "}
    <Tooltip.Root type="description">
      <Tooltip.Trigger iconRight>rate limit</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>
            <Tooltip.Description>
              100 requests per minute. Extra requests get a 429.
            </Tooltip.Description>
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
    .
  </p>
);

export default InlineTermExample;