"use client"

import { CodeBlock } from "@minthe/ui/code-block"

const basicCode = `import { Button } from "@minthe/ui/button"

export function PublishButton() {
  return (
    <Button variant="primary" size="base">
      Publish
    </Button>
  )
}`

export function CodeBlockBasicDemo() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock
        title="publish-button.tsx"
        language="tsx"
        languages={["tsx", "bash", "json"]}
        code={basicCode}
      />
    </div>
  )
}
