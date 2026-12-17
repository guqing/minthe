"use client"

import { useState } from "react"
import { Check, ChevronDown, Copy, ExternalLink } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuTrigger,
} from "@minthe/ui/menu"

export function CopyPageButton({
  markdownUrl,
  pageUrl,
  title,
}: {
  markdownUrl: string
  pageUrl: string
  title?: string
}) {
  const [copied, setCopied] = useState(false)

  function resolveUrl(value: string) {
    if (typeof window === "undefined") return value
    return new URL(value, window.location.origin).toString()
  }

  const absoluteMarkdownUrl = resolveUrl(markdownUrl)
  const absolutePageUrl = resolveUrl(pageUrl)
  const prompt = `Read the Minthe documentation page${title ? ` about ${title}` : ""}: ${absoluteMarkdownUrl}`
  const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(prompt)}`
  const chatgptUrl = `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`

  async function copyMarkdown() {
    try {
      const response = await fetch(markdownUrl)
      if (!response.ok) throw new Error("Failed to load Markdown")
      await navigator.clipboard.writeText(await response.text())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      try {
        await navigator.clipboard.writeText(absolutePageUrl)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      } catch {
        // Clipboard can be unavailable in embedded previews.
      }
    }
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="secondary"
        size="small"
        onClick={copyMarkdown}
        aria-label="Copy page Markdown"
      >
        {copied ? <Check /> : <Copy />}
        {copied ? "Copied" : "Copy page"}
      </Button>
      <Menu>
        <MenuTrigger
          render={
            <Button
              variant="secondary"
              size="small"
              shape="square"
              aria-label="Page options"
            />
          }
        >
          <ChevronDown />
        </MenuTrigger>
        <MenuContent align="end">
          <MenuItem onClick={copyMarkdown}>
            <Copy />
            Copy Markdown
          </MenuItem>
          <MenuLinkItem
            href={markdownUrl}
            target="_blank"
            rel="noreferrer"
            closeOnClick
          >
            <ExternalLink />
            View as Markdown
          </MenuLinkItem>
          <MenuSeparator />
          <MenuLinkItem
            href={claudeUrl}
            target="_blank"
            rel="noreferrer"
            closeOnClick
          >
            Open in Claude
          </MenuLinkItem>
          <MenuLinkItem
            href={chatgptUrl}
            target="_blank"
            rel="noreferrer"
            closeOnClick
          >
            Open in ChatGPT
          </MenuLinkItem>
        </MenuContent>
      </Menu>
    </div>
  )
}
