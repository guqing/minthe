"use client"

import { CodeBlock } from "@minthe/ui/code-block"

const longCode = Array.from(
  { length: 18 },
  (_, index) => `export const item${index + 1} = ${index + 1}`
).join("\n")

export function CodeBlockCollapseDemo() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock
        title="long-file.ts"
        language="ts"
        code={longCode}
        collapsible
        defaultCollapsed
        maxLines={6}
        lineMarks={[2, 12]}
      />
    </div>
  )
}
