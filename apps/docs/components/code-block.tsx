"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@minthe/ui/button"

export function CodeBlock({
  code,
  language = "tsx",
  title,
}: {
  code: string
  language?: string
  title?: string
}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard can be unavailable in embedded previews.
    }
  }

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="font-mono text-meta-sm text-muted-foreground">
          {title ?? language}
        </span>
        <Button
          variant="ghost"
          size="small"
          shape="square"
          aria-label="Copy code"
          onClick={copy}
        >
          {copied ? <Check /> : <Copy />}
        </Button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-code-sm leading-5 text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  )
}
