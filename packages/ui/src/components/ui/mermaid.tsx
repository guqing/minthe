"use client"

import * as React from "react"
import {
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/cn"

export type MermaidProps = {
  code: string
  title?: React.ReactNode
  ariaLabel?: string
  zoomable?: boolean
  fullscreen?: boolean
  onRenderError?: (error: unknown) => void
  className?: string
}

type MermaidApi = {
  initialize: (config: Record<string, unknown>) => void
  render: (id: string, text: string) => Promise<{ svg: string }>
}

const MIN_ZOOM = 0.5
const MAX_ZOOM = 2.5
const ZOOM_STEP = 0.25

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100))
}

function readThemeVariables(): Record<string, string> | undefined {
  if (typeof window === "undefined" || typeof getComputedStyle !== "function") {
    return undefined
  }
  const styles = getComputedStyle(document.documentElement)
  const entries: [string, string][] = [
    ["primaryColor", "--card"],
    ["primaryTextColor", "--foreground"],
    ["primaryBorderColor", "--border"],
    ["lineColor", "--stroke-strong"],
    ["secondaryColor", "--muted"],
    ["tertiaryColor", "--secondary"],
    ["background", "--background"],
    ["mainBkg", "--card"],
    ["nodeBorder", "--border"],
    ["clusterBkg", "--muted"],
    ["clusterBorder", "--border"],
    ["titleColor", "--foreground"],
    ["textColor", "--foreground"],
    ["edgeLabelBackground", "--card"],
    ["fontFamily", "--font-inter"],
  ]
  const variables = entries
    .map(([key, token]): [string, string] => [
      key,
      styles.getPropertyValue(token).trim(),
    ])
    .filter(([, value]) => value.length > 0)
  return variables.length > 0 ? Object.fromEntries(variables) : undefined
}

function DiagramCanvas({
  html,
  zoom,
  slot,
}: {
  html: string
  zoom: number
  slot: string
}) {
  return (
    <div
      data-slot={slot}
      data-zoom={zoom}
      style={{
        transform: `scale(${zoom})`,
        transformOrigin: "top left",
      }}
      className="w-full transition-transform duration-150 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

function Mermaid({
  code,
  title,
  ariaLabel,
  zoomable = true,
  fullscreen = true,
  onRenderError,
  className,
}: MermaidProps) {
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const runCounter = React.useRef(0)
  const onRenderErrorRef = React.useRef(onRenderError)
  React.useEffect(() => {
    onRenderErrorRef.current = onRenderError
  }, [onRenderError])

  const [result, setResult] = React.useState<{
    code: string
    svg: string | null
    error?: unknown
  } | null>(null)
  const [zoom, setZoom] = React.useState(1)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false
    const runId = ++runCounter.current
    setZoom(1)

    async function renderDiagram() {
      try {
        const module = await import("mermaid")
        const mermaid = (module.default ?? module) as unknown as MermaidApi
        const themeVariables = readThemeVariables()
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          ...(themeVariables ? { themeVariables } : {}),
        })
        const { svg } = await mermaid.render(
          `minthe-mermaid-${reactId}-${runId}`,
          code
        )
        if (!cancelled) setResult({ code, svg })
      } catch (error) {
        if (!cancelled) {
          setResult({ code, svg: null, error })
          onRenderErrorRef.current?.(error)
        }
      }
    }

    renderDiagram()
    return () => {
      cancelled = true
    }
  }, [code, reactId])

  const settled = result?.code === code
  const svg = settled ? result?.svg : null
  const hasError = settled && result?.error !== undefined
  const state = svg ? "ready" : hasError ? "error" : "pending"

  const canZoomOut = zoom > MIN_ZOOM
  const canZoomIn = zoom < MAX_ZOOM

  const fallback = (
    <div data-slot="mermaid-fallback" data-fallback="">
      {hasError ? (
        <p
          data-slot="mermaid-fallback-note"
          className="mb-2 text-meta-sm text-muted-foreground"
        >
          Unable to render diagram. Showing the Mermaid source.
        </p>
      ) : null}
      <pre
        data-slot="mermaid-source"
        className="m-0 overflow-x-auto font-mono text-code-sm leading-5 whitespace-pre-wrap text-foreground"
      >
        {code}
      </pre>
    </div>
  )

  return (
    <article
      data-slot="mermaid"
      data-component="mermaid"
      data-state={state}
      aria-label={ariaLabel}
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card text-foreground",
        className
      )}
    >
      <header
        data-slot="mermaid-header"
        className="flex min-h-10 items-center justify-between gap-2 border-b border-border bg-muted/40 px-3 py-1"
      >
        <span
          data-slot="mermaid-title"
          className="truncate text-meta-sm text-muted-foreground"
        >
          {title ?? "Mermaid"}
        </span>
        {svg ? (
          <div
            data-slot="mermaid-actions"
            className="flex shrink-0 items-center gap-0.5"
          >
            {zoomable ? (
              <>
                <span data-slot="mermaid-zoom-out" className="contents">
                  <Button
                    variant="ghost"
                    size="small"
                    shape="square"
                    aria-label="Zoom out"
                    disabled={!canZoomOut}
                    onClick={() =>
                      setZoom((value) => clampZoom(value - ZOOM_STEP))
                    }
                  >
                    <Minus />
                  </Button>
                </span>
                <span
                  data-slot="mermaid-zoom-label"
                  aria-live="polite"
                  className="min-w-10 text-center font-mono text-meta-sm text-muted-foreground tabular-nums"
                >
                  {Math.round(zoom * 100)}%
                </span>
                <span data-slot="mermaid-zoom-in" className="contents">
                  <Button
                    variant="ghost"
                    size="small"
                    shape="square"
                    aria-label="Zoom in"
                    disabled={!canZoomIn}
                    onClick={() =>
                      setZoom((value) => clampZoom(value + ZOOM_STEP))
                    }
                  >
                    <Plus />
                  </Button>
                </span>
                <span data-slot="mermaid-zoom-reset" className="contents">
                  <Button
                    variant="ghost"
                    size="small"
                    shape="square"
                    aria-label="Reset zoom"
                    disabled={zoom === 1}
                    onClick={() => setZoom(1)}
                  >
                    <RotateCcw />
                  </Button>
                </span>
              </>
            ) : null}
            {fullscreen ? (
              <span data-slot="mermaid-fullscreen-trigger" className="contents">
                <Button
                  variant="ghost"
                  size="small"
                  shape="square"
                  aria-label="Fullscreen"
                  onClick={() => setOpen(true)}
                >
                  <Maximize2 />
                </Button>
              </span>
            ) : null}
          </div>
        ) : null}
      </header>
      <div
        data-slot="mermaid-body"
        className="relative min-h-24 w-full overflow-auto bg-card p-4"
      >
        {svg ? (
          open ? null : (
            <DiagramCanvas html={svg} zoom={zoom} slot="mermaid-diagram" />
          )
        ) : (
          fallback
        )}
      </div>
      {fullscreen ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-5xl">
            <DialogHeader>
              <DialogTitle>{title ?? "Mermaid"}</DialogTitle>
            </DialogHeader>
            <div
              data-slot="mermaid-fullscreen"
              className="max-h-[70vh] w-full overflow-auto rounded-md border border-border bg-background p-4"
            >
              {svg ? (
                <DiagramCanvas
                  html={svg}
                  zoom={zoom}
                  slot="mermaid-fullscreen-diagram"
                />
              ) : (
                fallback
              )}
            </div>
          </DialogContent>
        </Dialog>
      ) : null}
    </article>
  )
}

export { Mermaid }
