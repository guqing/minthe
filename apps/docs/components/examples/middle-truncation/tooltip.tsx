"use client";

import { Link } from "@minthe-ui/ui/link";
import { MiddleTruncation } from "@minthe-ui/ui/middle-truncation";
import { Tooltip } from "@minthe-ui/ui/tooltip";
import { useState } from "react";

const BRANCHES = [
  "main",
  "feature/eng-11204-middle-truncation-with-shared-engine",
];

type BranchLinkProps = {
  branch: string;
};

const BranchLink = ({ branch }: BranchLinkProps) => {
  const [truncated, setTruncated] = useState(false);

  return (
    <Tooltip.Root disableHoverablePopup disabled={!truncated}>
      <Tooltip.Trigger render={<Link href="#branches" truncate />}>
        <MiddleTruncation onTruncatedChange={setTruncated}>
          {branch}
        </MiddleTruncation>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>{branch}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
};

const TooltipExample = () => (
  <div className="flex w-full max-w-64 flex-col items-start gap-2">
    {BRANCHES.map((branch) => (
      <BranchLink branch={branch} key={branch} />
    ))}
  </div>
);

export default TooltipExample;