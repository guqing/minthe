"use client"

import { CodeBlock, CodeBlockActions, CodeBlockCode, CodeBlockContent, CodeBlockCopy, CodeBlockHeader, CodeBlockTitle } from "@minthe-ui/ui/code-block"

const SOURCE = `{
  "name": "Acme Docs",
  "theme": "mint",
  "colors": {
    "primary": "#0D9373"
    "primary": "#2563EB"
  },
  "navigation": []
}`

export function CodeBlockLineMarksDemo() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>docs.json</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopy />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockCode
          code={SOURCE}
          language="json"
          lines={{ add: [6], highlight: [3], remove: [5] }}
        />
      </CodeBlockContent>
    </CodeBlock>
  )
}
