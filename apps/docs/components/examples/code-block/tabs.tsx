"use client"

import { CodeBlock, CodeBlockActions, CodeBlockCode, CodeBlockContent, CodeBlockCopy, CodeBlockHeader, CodeBlockPanel, CodeBlockTab, CodeBlockTabs } from "@minthe-ui/ui/code-block"

const CURL = "curl https://api.acme.dev/projects"

const PYTHON = `import requests

url = "https://api.acme.dev/projects"
print(requests.get(url).json())`

export function CodeBlockTabsDemo() {
  return (
    <CodeBlock className="w-full" defaultValue="curl">
      <CodeBlockHeader>
        <CodeBlockTabs aria-label="Language">
          <CodeBlockTab value="curl">cURL</CodeBlockTab>
          <CodeBlockTab value="python">Python</CodeBlockTab>
        </CodeBlockTabs>
        <CodeBlockActions>
          <CodeBlockCopy />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockPanel value="curl">
        <CodeBlockContent>
          <CodeBlockCode code={CURL} language="bash" />
        </CodeBlockContent>
      </CodeBlockPanel>
      <CodeBlockPanel value="python">
        <CodeBlockContent>
          <CodeBlockCode code={PYTHON} language="python" />
        </CodeBlockContent>
      </CodeBlockPanel>
    </CodeBlock>
  )
}
