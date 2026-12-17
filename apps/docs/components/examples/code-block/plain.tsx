"use client"

import { CodeBlock } from "@minthe/ui/code-block"

const plainCode = `This tray skips Shiki and always renders a plain pre fallback.
Use it for long single-line output that needs wrapping instead of highlighting.`

export function CodeBlockPlainDemo() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock
        title="output.txt"
        language="text"
        code={plainCode}
        highlight={false}
      />
    </div>
  )
}
