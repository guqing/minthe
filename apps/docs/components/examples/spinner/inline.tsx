"use client";

import { Spinner } from "@minthe-ui/ui/spinner";

const InlineExample = () => (
  <p className="flex items-center gap-2 text-14-regular text-text-main-weak">
    <Spinner />
    Checking your DNS records…
  </p>
);

export default InlineExample;