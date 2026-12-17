"use client"

import { useState } from "react"
import { Link } from "@minthe/ui/link"
import { MiddleTruncation } from "@minthe/ui/middle-truncation"
import { Tooltip, TooltipContent, TooltipTrigger } from "@minthe/ui/tooltip"

const BRANCHES = [
  "main",
  "feature/eng-11204-middle-truncation-with-shared-engine",
]

function BranchLink({ branch }: { branch: string }) {
  const [truncated, setTruncated] = useState(false)

  return (
    <Tooltip disableHoverablePopup disabled={!truncated}>
      <TooltipTrigger render={<Link href="#branches" truncate />}>
        <MiddleTruncation onTruncatedChange={setTruncated}>
          {branch}
        </MiddleTruncation>
      </TooltipTrigger>
      <TooltipContent>{branch}</TooltipContent>
    </Tooltip>
  )
}

export function MiddleTruncationTooltipDemo() {
  return (
    <div className="flex w-full max-w-64 flex-col items-start gap-2">
      {BRANCHES.map((branch) => (
        <BranchLink branch={branch} key={branch} />
      ))}
    </div>
  )
}
