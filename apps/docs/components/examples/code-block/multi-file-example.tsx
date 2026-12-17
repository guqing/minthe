"use client"

import { CodeBlock, type CodeBlockTab } from "@minthe/ui/code-block"

const TABS: CodeBlockTab[] = [
  {
    id: "client",
    label: "client.ts",
    language: "ts",
    code: `export async function loadDoc(slug: string) {
  const response = await fetch(\`/api/docs/\${slug}\`)
  if (!response.ok) throw new Error("Failed to load doc")
  return response.json()
}`,
  },
  {
    id: "server",
    label: "server.ts",
    language: "ts",
    code: `import { readFile } from "node:fs/promises"

export async function readDoc(slug: string) {
  const source = await readFile(\`content/\${slug}.mdx\`, "utf8")
  return source
}`,
  },
]

export function CodeBlockMultiFileExampleDemo() {
  return (
    <div className="w-full max-w-2xl">
      <CodeBlock tabs={TABS} defaultValue="client" />
    </div>
  )
}
