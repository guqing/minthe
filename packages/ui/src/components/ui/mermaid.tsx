"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/cn"

export type TextMeasurer = {
  measureText: (text: string, fontSize?: number) => number
  regular?: ArrayBuffer | Uint8Array
  bold?: ArrayBuffer | Uint8Array
  mono?: ArrayBuffer | Uint8Array
}

export function createFontMeasurer(options: {
  regular: ArrayBuffer | Uint8Array
  bold?: ArrayBuffer | Uint8Array
  mono?: ArrayBuffer | Uint8Array
}): TextMeasurer {
  return {
    measureText: (text: string, fontSize = 14) => text.length * fontSize * 0.6,
    regular: options.regular,
    bold: options.bold,
    mono: options.mono,
  }
}

type MermaidRenderResult =
  | { svg: string; width: number; height: number; type: string }
  | { error: { message: string } }


function sequenceConfig(
  themeVariables?: Record<string, string>
): Record<string, unknown> {
  return {
    theme: "base",
    themeCSS:
      ".edgeLabel { font-size: 11px } .edgeLabel rect { stroke: none; rx: 3px }",
    themeVariables: {
      fontSize: "13px",
      fontFamily: "var(--font-sans)",
      nodePaddingX: "18px",
      nodePaddingY: "14px",
      ...themeVariables,
    },
    flowchart: {
      diagramPadding: 8,
      nodeSpacing: 30,
      rankSpacing: 48,
      padding: 8,
      wrappingWidth: 100,
      minNodeWidth: 0,
    },
    sequence: {
      actorFontSize: 13,
      actorFontFamily: "var(--font-sans)",
      messageFontSize: 11,
      messageFontFamily: "var(--font-sans)",
      noteFontSize: 13,
      noteFontFamily: "var(--font-sans)",
      actorMargin: 18,
      width: 84,
      height: 40,
      boxMargin: { x: 10, y: 10 },
      boxTextMargin: { x: 5, y: 5 },
      noteMargin: { x: 10, y: 10 },
      messageMargin: 33,
      diagramMarginX: 0,
      diagramMarginY: 0.5,
      mirrorActors: true,
      useMaxWidth: true,
    },
  }
}

export async function renderMermaid(
  source: string,
  options: { id: string; measurer?: TextMeasurer; now?: Date | number }
): Promise<MermaidRenderResult> {
  try {
    if (typeof document === "undefined") {
      return {
        error: {
          message:
            "renderMermaid needs a browser document. Pass the source to Mermaid instead.",
        },
      }
    }
    const mod = await import("mermaid")
    const mermaid = (mod.default ?? mod) as unknown as {
      initialize: (config: Record<string, unknown>) => void
      render: (
        id: string,
        text: string,
        options?: Record<string, unknown>
      ) => Promise<{ svg: string }>
    }
    const config = sequenceConfig()
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      ...config,
    })
    const { svg } = await mermaid.render(
      `minthe-mermaid-${options.id.replace(/[^a-zA-Z0-9_-]/g, "")}`,
      source,
      { config }
    )
    const dims = parseSvgDimensions(svg)
    return {
      svg,
      width: dims.width,
      height: dims.height,
      type: detectDiagramType(source),
    }
  } catch (error) {
    return {
      error: {
        message: error instanceof Error ? error.message : String(error),
      },
    }
  }
}

function detectDiagramType(source: string) {
  const first = source.trim().split("\n")[0]?.trim() ?? ""
  return first.split(/\s+/)[0] ?? "diagram"
}

function parseSvgDimensions(svg: string) {
  const viewBox = svg.match(/viewBox="([^"]+)"/)
  if (viewBox) {
    const parts = viewBox[1].trim().split(/[\s,]+/).map(Number)
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { width: parts[2], height: parts[3] }
    }
  }
  const width = Number(svg.match(/\swidth="([\d.]+)"/)?.[1])
  const height = Number(svg.match(/\sheight="([\d.]+)"/)?.[1])
  if (width > 0 && height > 0) return { width, height }
  return { width: 480, height: 240 }
}

type MermaidContextValue = {
  svg: string | null
  error: { message: string } | null
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  pan: { x: number; y: number }
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  open: boolean
  setOpen: (open: boolean) => void
  reset: () => void
  dimensions: { width: number; height: number }
}

const MermaidContext = React.createContext<MermaidContextValue | null>(null)

function useMermaid() {
  const value = React.useContext(MermaidContext)
  if (!value) throw new Error("Mermaid parts must be rendered inside Mermaid")
  return value
}

type DialogZoomContextValue = {
  zoom: number
  setZoom: React.Dispatch<React.SetStateAction<number>>
  pan: { x: number; y: number }
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  reset: () => void
}

const DialogZoomContext = React.createContext<DialogZoomContextValue | null>(null)

function readThemeVariables(): Record<string, string> | undefined {
  if (typeof window === "undefined") return undefined
  const styles = getComputedStyle(document.documentElement)
  const entries: [string, string][] = [
    ["primaryColor", "--surface-main-surface-1"],
    ["primaryTextColor", "--text-main-base"],
    ["primaryBorderColor", "--stroke-main-base"],
    ["lineColor", "--stroke-main-strong"],
    ["secondaryColor", "--surface-main-surface-sunken-1"],
    ["tertiaryColor", "--surface-main-surface-2"],
    ["background", "--surface-main-surface-0"],
    ["mainBkg", "--surface-main-surface-1"],
    ["nodeBorder", "--stroke-main-base"],
    ["clusterBkg", "--surface-main-surface-sunken-1"],
    ["clusterBorder", "--stroke-main-base"],
    ["titleColor", "--text-main-strong"],
    ["textColor", "--text-main-base"],
    ["edgeLabelBackground", "--surface-main-surface-0"],
    ["actorBkg", "--surface-main-surface-1"],
    ["actorBorder", "--stroke-main-base"],
    ["actorTextColor", "--text-main-strong"],
    ["actorLineColor", "--stroke-main-base"],
    ["signalColor", "--stroke-main-strong"],
    ["signalTextColor", "--text-main-weak"],
    ["labelTextColor", "--text-main-weak"],
    ["loopTextColor", "--text-main-weak"],
    ["noteBkgColor", "--surface-main-surface-1"],
    ["noteBorderColor", "--stroke-main-base"],
    ["noteTextColor", "--text-main-strong"],
    ["activationBkgColor", "--surface-main-surface-sunken-1"],
    ["activationBorderColor", "--stroke-main-base"],
    ["sequenceNumberColor", "--text-main-on-color"],
    ["fontFamily", "--font-inter"],
    ["fontSize", "13px"],
  ]
  const variables = entries
    .map(([key, token]): [string, string] => [
      key,
      styles.getPropertyValue(token).trim(),
    ])
    .filter(([, value]) => value.length > 0)
  variables.push(
    ["labelBoxBkgColor", "transparent"],
    ["labelBoxBorderColor", "transparent"]
  )
  return variables.length > 0 ? Object.fromEntries(variables) : undefined
}

const CANVAS_CLASS =
  "relative min-w-0 cursor-grab touch-pan-y overflow-hidden rounded-(--corner-box-8-inset) bg-surface-main-surface-0 shadow-weak-no-inset outline-hidden select-none after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-(--corner-box-8-inset) after:shadow-(--shadow-part-inset) focus-visible:shadow-weak-focus data-dragging:cursor-grabbing forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 bg-[radial-gradient(circle,var(--stroke-main-base)_1px,transparent_1px)] bg-size-[16px_16px] print:overflow-visible print:bg-none [--pele-accent:var(--text-main-base)] [--pele-bg:var(--surface-main-surface-0)] [--pele-border:var(--stroke-main-base)] [--pele-fg-on-dark:var(--text-main-on-color)] [--pele-fg-on-light:var(--black-a12)] [--pele-fg:var(--text-main-base)] [--pele-font-mono:var(--font-mono)] [--pele-font:var(--font-sans)] [--pele-line:var(--stroke-main-strong)] [--pele-muted:var(--text-main-weak)] [--pele-radius:var(--corner-6)] [--pele-surface-alt:var(--surface-main-surface-sunken-1)] [--pele-surface:var(--surface-main-surface-1)] [--pele-series-1:var(--icon-special-chart-gray)] [--pele-series-2:var(--icon-special-violet)] [--pele-series-3:var(--icon-special-crimson)] [--pele-series-4:var(--icon-special-sky)] [--pele-series-5:var(--icon-special-teal)] [--pele-series-6:var(--icon-special-chart-gray)] [--pele-series-7:var(--icon-special-violet)] [--pele-series-8:var(--icon-special-crimson)] forced-colors:[--pele-accent:LinkText] forced-colors:[--pele-bg:Canvas] forced-colors:[--pele-border:CanvasText] forced-colors:[--pele-fg-on-dark:CanvasText] forced-colors:[--pele-fg-on-light:CanvasText] forced-colors:[--pele-fg:CanvasText] forced-colors:[--pele-line:CanvasText] forced-colors:[--pele-muted:CanvasText] forced-colors:[--pele-surface-alt:Canvas] forced-colors:[--pele-surface:Canvas] [&_.pele-cluster>rect]:stroke-none [&_.pele-cluster>rect]:[fill-opacity:1] forced-colors:[&_.pele-cluster>rect]:stroke-[CanvasText] [&_.pele-edge-label_text]:fill-text-main-weak forced-colors:[&_.pele-edge-label_text]:fill-[CanvasText] [&_.pele-edges]:stroke-[1.25] [&_.pele-slice-labels]:fill-text-main-strong [&_.pele-slice-labels]:stroke-surface-main-surface-0 [&_.pele-slice-labels]:stroke-3 [&_.pele-slice-labels]:[paint-order:stroke]"

const STAGE_CLASS =
  "origin-top-left in-data-animating:transition-[translate,scale] in-data-animating:duration-200 in-data-animating:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-w-full min-w-(--mermaid-min-width) print:min-w-0 print:translate-none! print:scale-100! [&_svg]:h-auto [&_svg]:max-w-full! [&_svg]:w-[min(var(--mermaid-width),calc(max(30rem,var(--mermaid-min-height))*var(--mermaid-ratio)))] print:[&_svg]:max-w-full [--mermaid-actorBkg:var(--surface-main-surface-1)] [--mermaid-actorBorder:var(--stroke-main-base)] [--mermaid-actorTextColor:var(--text-main-strong)] [--mermaid-actorLineColor:var(--stroke-main-base)] [--mermaid-fontSize:13px] [--mermaid-signalColor:var(--stroke-main-strong)] [--mermaid-signalTextColor:var(--text-main-weak)] [--mermaid-strokeWidth:1.25px] [--mermaid-mainBkg:var(--surface-main-surface-1)] [--mermaid-nodeBorder:var(--stroke-main-base)] [--mermaid-nodeTextColor:var(--text-main-strong)] [--mermaid-lineColor:var(--stroke-main-strong)] [--mermaid-arrowheadColor:var(--stroke-main-strong)] [--mermaid-edgeLabelBackground:var(--surface-main-surface-0)] [--mermaid-flowchartEdgeLabelColor:var(--text-main-weak)] [&_rect.actor]:[rx:var(--corner-6)] [&_g.node_rect]:[rx:var(--corner-6)] [&_g.edgeLabel]:text-[11px] [&_g.edgeLabel_rect]:stroke-none [&_g.edgeLabel_rect]:[rx:3]"

const ACTION_BUTTON_CLASS =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 forced-colors:data-active:outline-2 forced-colors:data-active:-outline-offset-2 forced-colors:data-active:outline-[Highlight] forced-colors:data-active:outline-solid forced-colors:data-active:focus-visible:outline-offset-2 forced-colors:data-active:focus-visible:outline-[ButtonText] aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong w-7 px-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:not-data-disabled:hover:bg-transparent"

const DIALOG_ZOOM_BUTTON_CLASS =
  "relative my-(--inset-hairline) flex w-8 cursor-interactive touch-manipulation items-center justify-center self-stretch text-text-main-base outline-hidden [--inset-hairline:max(var(--dp,0px),round(var(--hairline,0.5px),var(--dp,0.015625px)))] first:ms-(--inset-hairline) first:rounded-s-[calc(var(--corner-6)-var(--inset-hairline))] last:me-(--inset-hairline) last:rounded-e-[calc(var(--corner-6)-var(--inset-hairline))] focus-visible:shadow-weak-focus forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 hover:bg-surface-hover-base [&_svg]:size-4 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"

type MermaidRootProps = Omit<React.ComponentProps<"div">, "children"> & {
  svg?: string
  error?: { message?: string } | null
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  source?: string
  code?: string
  children?: React.ReactNode
}

function Mermaid({
  className,
  svg: svgProp,
  error: errorProp,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  source,
  code,
  children,
  ...props
}: MermaidRootProps) {
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const open = openProp ?? uncontrolledOpen
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )

  const inputSource = source ?? code
  const [rendered, setRendered] = React.useState<{
    source: string
    svg: string | null
    error?: { message: string }
    dimensions?: { width: number; height: number }
  } | null>(null)

  React.useEffect(() => {
    if (!inputSource) return
    const sourceText = inputSource
    let cancelled = false
    async function run() {
      try {
        const mod = await import("mermaid")
        const mermaid = (mod.default ?? mod) as unknown as {
          initialize: (config: Record<string, unknown>) => void
          render: (
        id: string,
        text: string,
        options?: Record<string, unknown>
      ) => Promise<{ svg: string }>
        }
        const themeVariables = readThemeVariables()
        const config = sequenceConfig(themeVariables)
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          ...config,
        })
        const { svg } = await mermaid.render(
          `minthe-mermaid-${reactId}`,
          sourceText,
          { config }
        )
        if (!cancelled) {
          setRendered({
            source: sourceText,
            svg,
            dimensions: parseSvgDimensions(svg),
          })
        }
      } catch (err) {
        if (!cancelled) {
          setRendered({
            source: sourceText,
            svg: null,
            error: { message: err instanceof Error ? err.message : String(err) },
          })
        }
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [inputSource, reactId])

  const settled = rendered?.source === inputSource
  const resolvedSvg = svgProp ?? (settled ? rendered?.svg ?? null : null)
  const resolvedError =
    errorProp ??
    (settled && rendered?.error ? rendered.error : null)

  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  const reset = React.useCallback(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }, [])

  const dimensions =
    (settled && rendered?.dimensions) ||
    (resolvedSvg ? parseSvgDimensions(resolvedSvg) : { width: 480, height: 240 })

  return (
    <MermaidContext.Provider
      value={{
        svg: resolvedSvg,
        error: resolvedError
          ? { message: resolvedError.message ?? "Unable to render diagram." }
          : null,
        zoom,
        setZoom,
        pan,
        setPan,
        open,
        setOpen,
        reset,
        dimensions,
      }}
    >
      <div
        data-slot="mermaid"
        data-component-item="mermaid"
        data-component="mermaid"
        data-error={resolvedError ? "" : undefined}
        className={cn(
          "flex min-w-0 w-full flex-col gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 [print-color-adjust:exact] print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </MermaidContext.Provider>
  )
}

function MermaidHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mermaid-header"
      data-component-item="mermaid-header"
      className={cn("flex min-w-0 items-center", className)}
      {...props}
    />
  )
}

function MermaidTitle({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mermaid-title"
      data-component-item="mermaid-title"
      dir={dir ?? "auto"}
      className={cn(
        "min-w-0 flex-1 truncate py-1.5 text-15-regular text-text-main-base ltr:pr-1 ltr:pl-1.5 ltr:text-left rtl:pr-1.5 rtl:pl-1 rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function MermaidActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mermaid-actions"
      data-component-item="mermaid-actions"
      className={cn(
        "ms-auto flex shrink-0 items-center gap-px p-1 print:hidden",
        className
      )}
      {...props}
    />
  )
}

function MermaidLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("sr-only select-none", className)} {...props} />
}

function adjustZoom(
  setZoom: React.Dispatch<React.SetStateAction<number>>,
  delta: number
) {
  setZoom((value) =>
    Math.min(4, Math.max(0.25, Math.round((value + delta) * 100) / 100))
  )
}

function MermaidZoomOut({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useMermaid()
  const dialog = React.useContext(DialogZoomContext)
  const disabled = Boolean(ctx.error)
  return (
    <button
      data-slot="mermaid-zoom-out"
      data-component-item="mermaid-zoom-out"
      data-disabled={disabled ? "" : undefined}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      tabIndex={0}
      type="button"
      className={cn(
        dialog ? DIALOG_ZOOM_BUTTON_CLASS : ACTION_BUTTON_CLASS,
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || disabled) return
        adjustZoom(dialog ? dialog.setZoom : ctx.setZoom, -0.25)
      }}
      {...props}
    >
      {dialog ? children : <span className="px-1">{children}</span>}
    </button>
  )
}

function MermaidZoomIn({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useMermaid()
  const dialog = React.useContext(DialogZoomContext)
  const disabled = Boolean(ctx.error)
  return (
    <button
      data-slot="mermaid-zoom-in"
      data-component-item="mermaid-zoom-in"
      data-disabled={disabled ? "" : undefined}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      tabIndex={0}
      type="button"
      className={cn(
        dialog ? DIALOG_ZOOM_BUTTON_CLASS : ACTION_BUTTON_CLASS,
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || disabled) return
        adjustZoom(dialog ? dialog.setZoom : ctx.setZoom, 0.25)
      }}
      {...props}
    >
      {dialog ? children : <span className="px-1">{children}</span>}
    </button>
  )
}

function MermaidExpand({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useMermaid()
  const disabled = Boolean(ctx.error)
  return (
    <button
      data-slot="mermaid-expand"
      data-component-item="mermaid-expand"
      data-disabled={disabled ? "" : undefined}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      tabIndex={0}
      type="button"
      className={cn(ACTION_BUTTON_CLASS, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || disabled) return
        ctx.setOpen(true)
      }}
      {...props}
    >
      <span className="px-1">{children}</span>
    </button>
  )
}

function MermaidStage({
  className,
  dialog = false,
}: {
  className?: string
  dialog?: boolean
}) {
  const ctx = useMermaid()
  const dialogZoom = React.useContext(DialogZoomContext)
  const zoom = dialog && dialogZoom ? dialogZoom.zoom : ctx.zoom
  const pan = dialog && dialogZoom ? dialogZoom.pan : ctx.pan
  const { width, height } = ctx.dimensions
  const ratio = height > 0 ? width / height : 2
  const style = {
    "--mermaid-min-height": `${height / 2 / 16}rem`,
    "--mermaid-min-width": `${width / 2 / 16}rem`,
    "--mermaid-ratio": String(ratio),
    "--mermaid-width": `${width / 16}rem`,
    translate: `${pan.x}px ${pan.y}px`,
    scale: String(zoom),
  } as React.CSSProperties
  return (
    <div
      data-component-item="mermaid-stage"
      dir="ltr"
      style={style}
      className={cn(
        dialog
          ? "origin-top-left in-data-animating:transition-[translate,scale] in-data-animating:duration-200 in-data-animating:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none absolute start-0 top-0 [&_svg]:max-w-full!"
          : STAGE_CLASS,
        className
      )}
      dangerouslySetInnerHTML={{ __html: ctx.svg ?? "" }}
    />
  )
}

function usePanZoom(
  containerRef: React.RefObject<HTMLDivElement | null>,
  zoom: number,
  setZoom: React.Dispatch<React.SetStateAction<number>>,
  pan: { x: number; y: number },
  setPan: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>,
  reset: () => void,
  card: boolean
) {
  const [dragging, setDragging] = React.useState(false)
  const dragRef = React.useRef<{ x: number; y: number } | null>(null)

  return {
    "data-dragging": dragging ? "" : undefined,
    onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return
      dragRef.current = { x: event.clientX - pan.x, y: event.clientY - pan.y }
      setDragging(true)
      event.currentTarget.setPointerCapture?.(event.pointerId)
    },
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragRef.current) return
      setPan({
        x: event.clientX - dragRef.current.x,
        y: event.clientY - dragRef.current.y,
      })
    },
    onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => {
      dragRef.current = null
      setDragging(false)
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    },
    onWheel: (event: React.WheelEvent<HTMLDivElement>) => {
      if (card && !(event.ctrlKey || event.metaKey)) return
      event.preventDefault()
      if (event.ctrlKey || event.metaKey) {
        adjustZoom(setZoom, event.deltaY < 0 ? 0.25 : -0.25)
      } else {
        setPan((value) => ({
          x: value.x - event.deltaX,
          y: value.y - event.deltaY,
        }))
      }
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = event.shiftKey ? 40 : 16
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        setPan((value) => ({ ...value, x: value.x + step }))
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        setPan((value) => ({ ...value, x: value.x - step }))
      } else if (event.key === "ArrowUp") {
        event.preventDefault()
        setPan((value) => ({ ...value, y: value.y + step }))
      } else if (event.key === "ArrowDown") {
        event.preventDefault()
        setPan((value) => ({ ...value, y: value.y - step }))
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault()
        adjustZoom(setZoom, 0.25)
      } else if (event.key === "-") {
        event.preventDefault()
        adjustZoom(setZoom, -0.25)
      } else if (event.key === "0") {
        event.preventDefault()
        reset()
      }
    },
    ref: containerRef,
    zoom,
  }
}

function MermaidCanvas({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & { "aria-label": string }) {
  const ctx = useMermaid()
  const ref = React.useRef<HTMLDivElement | null>(null)
  const panZoom = usePanZoom(
    ref,
    ctx.zoom,
    ctx.setZoom,
    ctx.pan,
    ctx.setPan,
    ctx.reset,
    true
  )
  if (ctx.error) return null
  return (
    <div
      ref={panZoom.ref}
      aria-label={ariaLabel}
      data-slot="mermaid-canvas"
      data-component-item="mermaid-canvas"
      role="group"
      tabIndex={0}
      data-dragging={panZoom["data-dragging"]}
      className={cn(CANVAS_CLASS, "flex justify-center-safe p-6", className)}
      onPointerDown={panZoom.onPointerDown}
      onPointerMove={panZoom.onPointerMove}
      onPointerUp={panZoom.onPointerUp}
      onWheel={panZoom.onWheel}
      onKeyDown={panZoom.onKeyDown}
      {...props}
    >
      {ctx.svg ? <MermaidStage /> : null}
    </div>
  )
}

function MermaidError({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = useMermaid()
  if (!ctx.error) return null
  return (
    <div
      role="alert"
      data-slot="mermaid-error"
      data-component-item="mermaid-error"
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-(--corner-box-8-inset) bg-surface-main-surface-0 px-3 py-2.5 text-14-regular text-text-main-base shadow-weak forced-colors:border",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function MermaidErrorMessage({
  className,
  ...props
}: React.ComponentProps<"pre">) {
  const ctx = useMermaid()
  if (!ctx.error) return null
  return (
    <pre
      data-slot="mermaid-error-message"
      data-component-item="mermaid-error-message"
      title={ctx.error.message}
      className={cn(
        "max-h-20 overflow-auto font-mono text-13-mono whitespace-pre-wrap text-text-main-base [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    >
      {ctx.error.message}
    </pre>
  )
}

function MermaidDialogRoot({ children }: { children?: React.ReactNode }) {
  const ctx = useMermaid()
  const [zoom, setZoom] = React.useState(1)
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  const reset = React.useCallback(() => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }, [])

  React.useEffect(() => {
    if (!ctx.open) {
      setZoom(1)
      setPan({ x: 0, y: 0 })
    }
  }, [ctx.open])

  return (
    <DialogPrimitive.Root
      open={ctx.open}
      onOpenChange={(next) => ctx.setOpen(next)}
    >
      <DialogZoomContext.Provider value={{ zoom, setZoom, pan, setPan, reset }}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-backdrop" />
          <div
            data-component-item="mermaid-dialog-viewport"
            role="presentation"
            className="fixed inset-0 z-50 flex items-center justify-center px-[clamp(1rem,5.787vw,6.25rem)] py-[clamp(1rem,8.953dvh,6.25rem)] data-ending-style:pointer-events-none"
          >
            <DialogPrimitive.Popup
              data-component-item="mermaid-dialog"
              data-slot="mermaid-dialog"
              className="relative flex size-full flex-col gap-2 rounded-box-10 bg-surface-main-surface-sunken-1 p-2 outline-hidden transition-[opacity,scale] duration-[70ms,250ms] ease-[cubic-bezier(0.23,1,0.32,1),cubic-bezier(0.22,1,0.36,1)] data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-[120ms,150ms] data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none forced-colors:border"
            >
              {children}
            </DialogPrimitive.Popup>
          </div>
        </DialogPrimitive.Portal>
      </DialogZoomContext.Provider>
    </DialogPrimitive.Root>
  )
}

function MermaidDialogViewport({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-backdrop" />
      <div
        data-component-item="mermaid-dialog-viewport"
        role="presentation"
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center px-[clamp(1rem,5.787vw,6.25rem)] py-[clamp(1rem,8.953dvh,6.25rem)] data-ending-style:pointer-events-none",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </DialogPrimitive.Portal>
  )
}

function MermaidDialog({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <MermaidDialogViewport>
      <DialogPrimitive.Popup
        data-component-item="mermaid-dialog"
        data-slot="mermaid-dialog"
        className={cn(
          "relative flex size-full flex-col gap-2 rounded-box-10 bg-surface-main-surface-sunken-1 p-2 outline-hidden transition-[opacity,scale] duration-[70ms,250ms] ease-[cubic-bezier(0.23,1,0.32,1),cubic-bezier(0.22,1,0.36,1)] data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-[120ms,150ms] data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none forced-colors:border",
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Popup>
    </MermaidDialogViewport>
  )
}

function MermaidDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="mermaid-dialog-header"
      className={cn("flex min-w-0 items-center", className)}
      {...props}
    />
  )
}

function MermaidDialogTitle({
  className,
  dir,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-component-item="mermaid-dialog-title"
      dir={dir ?? "auto"}
      className={cn(
        "min-w-0 flex-1 truncate py-1 text-15-regular text-text-main-base ltr:pr-1 ltr:pl-1.5 ltr:text-left rtl:pr-1.5 rtl:pl-1 rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function MermaidDialogClose({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useMermaid()
  return (
    <button
      data-component-item="mermaid-close"
      type="button"
      tabIndex={0}
      className={cn(ACTION_BUTTON_CLASS, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ctx.setOpen(false)
      }}
      {...props}
    >
      <span className="px-1">{children}</span>
    </button>
  )
}

function MermaidDialogCanvas({
  className,
  "aria-label": ariaLabel,
  children,
  ...props
}: React.ComponentProps<"div"> & { "aria-label": string }) {
  const ctx = useMermaid()
  const dialog = React.useContext(DialogZoomContext)
  const ref = React.useRef<HTMLDivElement | null>(null)
  const zoom = dialog?.zoom ?? 1
  const pan = dialog?.pan ?? { x: 0, y: 0 }
  const setZoom = dialog?.setZoom ?? ctx.setZoom
  const setPan = dialog?.setPan ?? ctx.setPan
  const reset = dialog?.reset ?? ctx.reset
  const panZoom = usePanZoom(ref, zoom, setZoom, pan, setPan, reset, false)

  return (
    <div
      ref={panZoom.ref}
      aria-label={ariaLabel}
      data-component-item="mermaid-dialog-canvas"
      role="group"
      tabIndex={0}
      data-dragging={panZoom["data-dragging"]}
      className={cn(CANVAS_CLASS, "flex-1 touch-none overscroll-contain", className)}
      onPointerDown={panZoom.onPointerDown}
      onPointerMove={panZoom.onPointerMove}
      onPointerUp={panZoom.onPointerUp}
      onWheel={panZoom.onWheel}
      onKeyDown={panZoom.onKeyDown}
      {...props}
    >
      <MermaidStage dialog />
      {children}
    </div>
  )
}

function MermaidDialogToolbar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="mermaid-toolbar"
      className={cn(
        "absolute start-4 top-4 z-2 flex max-w-[calc(100%-2rem)] flex-wrap items-center gap-1.5 print:hidden",
        className
      )}
      {...props}
    />
  )
}

function MermaidDialogZoom({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="mermaid-zoom"
      className={cn(
        "relative flex h-8 items-center rounded-6 bg-surface-main-surface-2 [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak forced-colors:border",
        className
      )}
      {...props}
    />
  )
}

function MermaidDialogZoomLevel({
  className,
  ...props
}: React.ComponentProps<"output">) {
  const ctx = useMermaid()
  const dialog = React.useContext(DialogZoomContext)
  const zoom = dialog?.zoom ?? ctx.zoom
  return (
    <output
      data-component-item="mermaid-zoom-level"
      className={cn(
        "flex w-18.25 justify-center text-14-regular text-text-main-weak tabular-nums",
        className
      )}
      {...props}
    >
      {Math.round(zoom * 100)}%
    </output>
  )
}

function MermaidDialogResetIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("inline-flex [&_svg]:size-4", className)}
      {...props}
    />
  )
}

function MermaidDialogReset({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button">) {
  const ctx = useMermaid()
  const dialog = React.useContext(DialogZoomContext)
  return (
    <button
      data-component-item="mermaid-reset"
      type="button"
      tabIndex={0}
      className={cn(
        "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border focus-visible:shadow-weak-focus focus-visible:outline-hidden h-8 px-2.5 py-1.5 bg-surface-main-surface-2 text-text-main-strong shadow-weak [&_svg]:size-4 [&_svg]:shrink-0 [&_:where(svg)]:text-icon-main-base hover:bg-hover-base-surface-main-surface-2",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        ;(dialog?.reset ?? ctx.reset)()
      }}
      {...props}
    >
      <span className="px-1 inline-flex items-center gap-1">{children}</span>
    </button>
  )
}

const MermaidNamespace = Object.assign(Mermaid, {
  Root: Mermaid,
  Actions: MermaidActions,
  Canvas: MermaidCanvas,
  Error: MermaidError,
  ErrorMessage: MermaidErrorMessage,
  Expand: MermaidExpand,
  Header: MermaidHeader,
  Label: MermaidLabel,
  Title: MermaidTitle,
  ZoomIn: MermaidZoomIn,
  ZoomOut: MermaidZoomOut,
})

const MermaidDialogNamespace = Object.assign(MermaidDialogRoot, {
  Root: MermaidDialogRoot,
  Canvas: MermaidDialogCanvas,
  Close: MermaidDialogClose,
  Header: MermaidDialogHeader,
  Reset: MermaidDialogReset,
  ResetIcon: MermaidDialogResetIcon,
  Title: MermaidDialogTitle,
  Toolbar: MermaidDialogToolbar,
  Zoom: MermaidDialogZoom,
  ZoomLevel: MermaidDialogZoomLevel,
})

export {
  MermaidNamespace as Mermaid,
  MermaidActions,
  MermaidCanvas,
  MermaidDialogNamespace as MermaidDialog,
  MermaidDialogCanvas,
  MermaidDialogClose,
  MermaidDialogHeader,
  MermaidDialogReset,
  MermaidDialogResetIcon,
  MermaidDialogRoot,
  MermaidDialogTitle,
  MermaidDialogToolbar,
  MermaidDialogViewport,
  MermaidDialogZoom,
  MermaidDialogZoomLevel,
  MermaidError,
  MermaidErrorMessage,
  MermaidExpand,
  MermaidHeader,
  MermaidLabel,
  MermaidTitle,
  MermaidZoomIn,
  MermaidZoomOut,
}
