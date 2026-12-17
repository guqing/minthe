"use client"

import { useState } from "react"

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

  const absolutePageUrl = resolveUrl(pageUrl)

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
    <button
      type="button"
      data-component-item="button"
      data-variant="secondary"
      onClick={copyMarkdown}
      aria-label={title ? `Copy ${title} page` : "Copy page"}
      className="relative inline-flex h-7 cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 px-2 py-1 text-14-bold whitespace-nowrap text-text-main-strong outline-hidden select-none bg-surface-main-surface-2 shadow-weak hover:bg-hover-base-surface-main-surface-2 focus-visible:shadow-weak-focus forced-colors:border [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-base"
    >
      <span className="flex items-center gap-0.5 transition-[opacity,filter,translate] duration-150 ease-in-out motion-reduce:transition-none">
        {copied ? (
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path
              d="M5 12L10 17L19 8"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        ) : (
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            <path
              d="M15 5H17C18.1 5 19 5.9 19 7V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V7C5 5.9 5.9 5 7 5H9M15 5V7H9V5M15 5C15 3.9 14.1 3 13 3H11C9.9 3 9 3.9 9 5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        )}
        <span className="px-1" data-component-item="button-label">
          {copied ? "Copied" : "Copy page"}
        </span>
      </span>
      <span aria-live="polite" className="sr-only select-none">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  )
}
