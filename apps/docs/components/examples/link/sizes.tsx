"use client";

import { Link } from "@minthe-ui/ui/link";

const SizesExample = () => (
  <div className="flex flex-col gap-3">
    <h3 className="text-h3 text-text-main-strong">
      Billing{" "}
      <Link className="text-h3" href="#billing">
        settings
      </Link>
    </h3>
    <p className="text-13-regular text-text-main-weak">
      Read the{" "}
      <Link className="text-13-regular" href="#guide">
        migration guide
      </Link>{" "}
      first.
    </p>
  </div>
);

export default SizesExample;