import { CodeBlock, CodeBlockActions, CodeBlockCode, CodeBlockContent, CodeBlockCopy, CodeBlockHeader, CodeBlockTitle, CodeBlockWrap } from "@minthe-ui/ui/code-block"

const SOURCE = `import { deploy } from "./api";

const result = await deploy("docs");
console.log(result.url);`

export function CodeBlockServerDemo() {
  return (
    <CodeBlock className="w-full">
      <CodeBlockHeader>
        <CodeBlockTitle>publish.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockWrap />
          <CodeBlockCopy />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockCode code={SOURCE} language="ts" />
      </CodeBlockContent>
    </CodeBlock>
  )
}
