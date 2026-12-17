"use client"

import * as React from "react"
import {
  Bot,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Sparkles,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/cn"

export type PromptTarget = "claude" | "chatgpt" | "cursor"

const DEFAULT_TARGETS: PromptTarget[] = ["claude", "chatgpt", "cursor"]

const targetConfig: Record<
  PromptTarget,
  {
    label: string
    href: (prompt: string) => string
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  claude: {
    label: "Claude",
    href: (prompt) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`,
    icon: Sparkles,
  },
  chatgpt: {
    label: "ChatGPT",
    href: (prompt) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`,
    icon: Bot,
  },
  cursor: {
    label: "Cursor",
    href: (prompt) =>
      `cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(prompt)}`,
    icon: Code2,
  },
}

export type PromptProps = {
  title: string
  prompt: string
  description?: string
  targets?: PromptTarget[]
  actions?: React.ReactNode
  onCopy?: (prompt: string) => void
  className?: string
}

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  if (typeof document === "undefined") {
    throw new Error("Clipboard is unavailable")
  }
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  const copied =
    typeof document.execCommand === "function" && document.execCommand("copy")
  document.body.removeChild(textarea)
  if (!copied) throw new Error("Clipboard is unavailable")
}

function Prompt({
  title,
  prompt,
  description,
  targets = DEFAULT_TARGETS,
  actions,
  onCopy,
  className,
}: PromptProps) {
  const [copyState, setCopyState] = React.useState<
    "idle" | "copied" | "error"
  >("idle")
  const copyTimer = React.useRef<number | null>(null)
  React.useEffect(() => {
    return () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current)
      }
    }
  }, [])

  async function handleCopy() {
    try {
      await copyText(prompt)
      setCopyState("copied")
      onCopy?.(prompt)
    } catch {
      setCopyState("error")
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 1800)
  }

  return (
    <article
      data-slot="prompt"
      data-component="prompt"
      className={cn(
        "flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4 text-foreground shadow-weak",
        className
      )}
    >
      <header
        data-slot="prompt-header"
        className="flex items-start justify-between gap-3"
      >
        <div data-slot="prompt-heading" className="flex min-w-0 flex-col gap-1">
          <h3 data-slot="prompt-title" className="text-heading-sm">
            {title}
          </h3>
          {description ? (
            <p
              data-slot="prompt-description"
              className="text-meta-sm text-muted-foreground"
            >
              {description}
            </p>
          ) : null}
        </div>
        <div
          data-slot="prompt-actions"
          className="flex shrink-0 items-center gap-1"
        >
          {actions}
          <span data-slot="prompt-copy" className="contents">
            <Button
              variant="secondary"
              size="small"
              data-copy-state={copyState}
              aria-label={
                copyState === "copied"
                  ? "Copied"
                  : copyState === "error"
                    ? "Copy failed"
                    : "Copy prompt"
              }
              onClick={handleCopy}
            >
              {copyState === "copied" ? <Check /> : <Copy />}
              <span>{copyState === "copied" ? "Copied" : "Copy"}</span>
            </Button>
          </span>
        </div>
      </header>
      <div
        data-slot="prompt-body"
        className="rounded-md border border-border bg-muted px-3 py-2"
      >
        <p
          data-slot="prompt-text"
          className="line-clamp-4 text-body whitespace-pre-wrap break-words text-foreground"
        >
          {prompt}
        </p>
      </div>
      {targets.length > 0 ? (
        <footer
          data-slot="prompt-footer"
          className="flex flex-wrap items-center gap-1.5"
        >
          <span
            data-slot="prompt-open-label"
            className="mr-0.5 text-meta-sm text-muted-foreground"
          >
            Open in
          </span>
          {targets.map((target) => {
            const config = targetConfig[target]
            if (!config) return null
            const Icon = config.icon
            return (
              <a
                key={target}
                data-slot="prompt-open"
                data-target={target}
                aria-label={`Open in ${config.label}`}
                href={config.href(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "tertiary", size: "small" })}
              >
                <Icon />
                <span>{config.label}</span>
                <ExternalLink className="size-3 text-icon" />
              </a>
            )
          })}
        </footer>
      ) : null}
    </article>
  )
}

export { Prompt }
