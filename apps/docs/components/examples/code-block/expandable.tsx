"use client"

import { CodeBlock, CodeBlockActions, CodeBlockCode, CodeBlockContent, CodeBlockCopy, CodeBlockExpand, CodeBlockHeader, CodeBlockTitle } from "@minthe-ui/ui/code-block"

const SOURCE = `name: Deploy docs
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm i -g mint
      - run: mint broken-links
      - run: mint deploy`

export function CodeBlockExpandableDemo() {
  return (
    <CodeBlock className="w-full" collapsedLines={6} expandable>
      <CodeBlockHeader>
        <CodeBlockTitle>deploy.yml</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopy />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockCode code={SOURCE} language="yaml" />
      </CodeBlockContent>
      <CodeBlockExpand />
    </CodeBlock>
  )
}
