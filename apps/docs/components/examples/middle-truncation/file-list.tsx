"use client"

import { File } from "lucide-react"
import { MiddleTruncation } from "@minthe/ui/middle-truncation"

const FILES = [
  {
    name: "quarterly-revenue-report-2026-final-revision-approved.pdf",
    size: "2.4 MB",
  },
  {
    name: "apps/dashboard/src/components/settings/billing/invoice-history-table.tsx",
    size: "18 KB",
  },
  { name: "README.md", size: "4 KB" },
]

export function MiddleTruncationFileListDemo() {
  return (
    <ul className="flex w-full max-w-96 flex-col divide-y divide-stroke-main-weak rounded-box-6 bg-surface-main-surface-1 shadow-weak forced-colors:border">
      {FILES.map((file) => (
        <li className="flex items-center gap-2 px-3 py-2" key={file.name}>
          <File className="size-4 shrink-0 text-icon-main-weak" />
          <MiddleTruncation className="text-14-regular text-text-main-strong">
            {file.name}
          </MiddleTruncation>
          <span className="ms-auto shrink-0 text-13-regular text-text-main-base">
            {file.size}
          </span>
        </li>
      ))}
    </ul>
  )
}
