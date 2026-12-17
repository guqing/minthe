"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type FormulaVariant = "inline" | "block"

export type FormulaProps = {
  children?: string
  tex?: string
  variant?: FormulaVariant
  label?: React.ReactNode
  ariaLabel?: string
  id?: string
  className?: string
  fallbackClassName?: string
  onError?: (error: unknown) => void
}

function Formula({
  children,
  tex,
  variant = "inline",
  label,
  ariaLabel,
  id,
  className,
  fallbackClassName,
  onError,
}: FormulaProps) {
  const source = tex ?? children ?? ""
  const key = `${variant}:${source}`
  const [result, setResult] = React.useState<{
    key: string
    html: string | null
    error?: unknown
  } | null>(null)
  const onErrorRef = React.useRef(onError)
  React.useEffect(() => {
    onErrorRef.current = onError
  }, [onError])

  React.useEffect(() => {
    let cancelled = false
    import("katex")
      .then((module) => {
        const katex = module.default ?? module
        const html = katex.renderToString(source, {
          displayMode: variant === "block",
          throwOnError: true,
          strict: "ignore",
        })
        if (!cancelled) setResult({ key, html })
      })
      .catch((error) => {
        if (!cancelled) {
          setResult({ key, html: null, error })
          onErrorRef.current?.(error)
        }
      })
    return () => {
      cancelled = true
    }
  }, [key, source, variant])

  const settled = result?.key === key
  const html = settled ? result?.html : null
  const hasError = settled && result?.error !== undefined
  const state = hasError ? "error" : html ? "ready" : "loading"

  if (variant === "block") {
    return (
      <div
        id={id}
        data-slot="formula"
        data-component="formula"
        data-variant="block"
        data-state={state}
        className={cn("w-full", className)}
      >
        <div
          data-slot="formula-card"
          className="flex w-full flex-col gap-3 rounded-lg border border-border bg-card p-4 text-foreground"
        >
          {label ? (
            <div
              data-slot="formula-label"
              className="text-meta-sm text-muted-foreground"
            >
              {label}
            </div>
          ) : null}
          <div
            data-slot="formula-body"
            className="flex min-h-12 w-full items-center justify-center overflow-x-auto py-2"
            role="math"
            aria-label={ariaLabel ?? source}
          >
            {html ? (
              <div
                data-slot="formula-content"
                data-rendered=""
                className="max-w-full [&_.katex-display]:m-0"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            ) : (
              <pre
                data-slot="formula-fallback"
                data-fallback=""
                className={cn(
                  "whitespace-pre-wrap font-mono text-code-sm text-muted-foreground",
                  fallbackClassName
                )}
              >
                {source}
              </pre>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <span
      id={id}
      data-slot="formula"
      data-component="formula"
      data-variant="inline"
      data-state={state}
      role={html ? "math" : undefined}
      aria-label={html ? (ariaLabel ?? source) : undefined}
      className={cn(
        "inline-flex max-w-full items-baseline align-middle text-foreground",
        className
      )}
    >
      {html ? (
        <span
          data-slot="formula-content"
          data-rendered=""
          className="inline-block max-w-full overflow-x-auto align-middle [&_.katex-display]:m-0"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <code
          data-slot="formula-fallback"
          data-fallback=""
          aria-label={ariaLabel ?? source}
          className={cn(
            "font-mono text-code-sm text-muted-foreground",
            fallbackClassName
          )}
        >
          {source}
        </code>
      )}
    </span>
  )
}

function FormulaInline(props: Omit<FormulaProps, "variant">) {
  return <Formula {...props} variant="inline" />
}

function FormulaBlock(props: Omit<FormulaProps, "variant">) {
  return <Formula {...props} variant="block" />
}

export { Formula, FormulaInline, FormulaBlock }
