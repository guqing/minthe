"use client"

import { MiddleTruncation } from "@minthe-ui/ui/middle-truncation"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { MiddleTruncation } from "@minthe-ui/ui/middle-truncation";

const MiddleTruncationExample = () => (
  <div className="flex w-60">
    <MiddleTruncation className="text-14-regular text-text-main-strong">
      apps/dashboard/src/components/billing/invoice-history-table.tsx
    </MiddleTruncation>
  </div>
);

export default MiddleTruncationExample;`

export function MiddleTruncationPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Middle truncation demo"
      language="tsx"
      code={code}
      preview={
        <div className="flex w-60">
          <MiddleTruncation className="text-14-regular text-text-main-strong">
            apps/dashboard/src/components/billing/invoice-history-table.tsx
          </MiddleTruncation>
        </div>
      }
    />
  )
}
