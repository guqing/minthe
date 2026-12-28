"use client";

import { Tooltip } from "@minthe-ui/ui/tooltip";

const LinkPreviewExample = () => (
  <p className="max-w-80 text-15-regular text-text-main-base">
    Read{" "}
    <Tooltip.Link href="https://example.com/docs/quickstart" iconRight>
      the quickstart
    </Tooltip.Link>{" "}
    before you add a domain.
  </p>
);

export default LinkPreviewExample;