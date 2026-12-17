"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

type IconProps = React.ComponentProps<"svg">

const File = (props: IconProps) => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
    {...props}
  >
    <path
      d="M9 1.83H4.5a.67.67 0 0 0-.67.67v11c0 .37.3.67.67.67h7c.37 0 .67-.3.67-.67V5M9 1.83 12.17 5M9 1.83V5h3.17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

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
          <File className="shrink-0 text-icon-main-weak" />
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
