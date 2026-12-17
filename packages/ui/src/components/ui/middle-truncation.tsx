"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export interface MiddleTruncationProps
  extends Omit<React.ComponentProps<"span">, "children"> {
  children: string
  onTruncatedChange?: (truncated: boolean) => void
}

function splitGraphemes(text: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const Segmenter = (
      Intl as unknown as {
        Segmenter: new (
          locale?: string,
          options?: { granularity: "grapheme" }
        ) => { segment: (value: string) => Iterable<{ segment: string }> }
      }
    ).Segmenter
    return Array.from(
      new Segmenter(undefined, { granularity: "grapheme" }).segment(text),
      (part) => part.segment
    )
  }
  return Array.from(text)
}

function measureWithCanvas(text: string, font: string) {
  if (typeof document === "undefined") return 0
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("2d")
  if (!context) return 0
  context.font = font
  return context.measureText(text).width
}

type Parts = { head: string; middle: string; tail: string }

function MiddleTruncation({
  children,
  onTruncatedChange,
  className,
  dir,
  ...props
}: MiddleTruncationProps) {
  const text = String(children ?? "")
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const contentRef = React.useRef<HTMLSpanElement>(null)
  const [measured, setMeasured] = React.useState(false)
  const [truncated, setTruncated] = React.useState(false)
  const [parts, setParts] = React.useState<Parts>({
    head: text,
    middle: "",
    tail: "",
  })
  const lastTruncatedRef = React.useRef<boolean | null>(null)
  const onTruncatedChangeRef = React.useRef(onTruncatedChange)

  React.useEffect(() => {
    onTruncatedChangeRef.current = onTruncatedChange
  }, [onTruncatedChange])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return

    let frame = 0

    const measure = () => {
      const width = root.clientWidth
      if (width <= 0) return
      const content = contentRef.current
      const style = content
        ? getComputedStyle(content)
        : getComputedStyle(root)
      const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      const letterSpacing = Number.parseFloat(style.letterSpacing) || 0
      const natural = measureWithCanvas(text, font)
      const ellipsisWidth = measureWithCanvas("…", font)
      const fullWidth =
        natural || (root.scrollWidth > width ? root.scrollWidth : natural)

      if (fullWidth <= width + 0.5) {
        setMeasured(true)
        setTruncated(false)
        setParts({ head: text, middle: "", tail: "" })
        if (lastTruncatedRef.current === true) {
          lastTruncatedRef.current = false
          onTruncatedChangeRef.current?.(false)
        } else if (lastTruncatedRef.current === null) {
          lastTruncatedRef.current = false
        }
        return
      }

      const graphemes = splitGraphemes(text)
      const budget = Math.max(0, width - ellipsisWidth)
      const half = budget / 2

      let headCount = 0
      let headWidth = 0
      while (headCount < graphemes.length) {
        const next = graphemes[headCount]
        const w = measureWithCanvas(next, font) + letterSpacing
        if (headWidth + w > half) break
        headWidth += w
        headCount += 1
      }

      let tailCount = 0
      let tailWidth = 0
      while (
        headCount + tailCount < graphemes.length &&
        headWidth + tailWidth + measureWithCanvas(graphemes[graphemes.length - 1 - tailCount], font) + letterSpacing <=
          budget
      ) {
        tailWidth +=
          measureWithCanvas(graphemes[graphemes.length - 1 - tailCount], font) +
          letterSpacing
        tailCount += 1
      }

      if (headCount + tailCount >= graphemes.length) {
        setMeasured(true)
        setTruncated(false)
        setParts({ head: text, middle: "", tail: "" })
        if (lastTruncatedRef.current === true) {
          lastTruncatedRef.current = false
          onTruncatedChangeRef.current?.(false)
        } else if (lastTruncatedRef.current === null) {
          lastTruncatedRef.current = false
        }
        return
      }

      const head = graphemes.slice(0, headCount).join("")
      const tail =
        tailCount > 0 ? graphemes.slice(graphemes.length - tailCount).join("") : ""
      const middle = graphemes
        .slice(headCount, graphemes.length - tailCount)
        .join("")
      setMeasured(true)
      setTruncated(true)
      setParts({ head, middle, tail })
      if (lastTruncatedRef.current !== true) {
        lastTruncatedRef.current = true
        onTruncatedChangeRef.current?.(true)
      }
    }

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    schedule()

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null
    observer?.observe(root)
    window.addEventListener("resize", schedule)
    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {})
    }

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener("resize", schedule)
    }
  }, [text])

  React.useEffect(() => {
    if (!measured) return
    const next = truncated
    if (lastTruncatedRef.current === null) {
      lastTruncatedRef.current = next
      if (next) onTruncatedChangeRef.current?.(true)
    }
  }, [measured, truncated])

  return (
    <span
      ref={rootRef}
      data-slot="middle-truncation"
      data-component-item="middle-truncation"
      data-component="middle-truncation"
      data-middle-truncation=""
      data-measured={measured ? "" : undefined}
      data-truncated={truncated ? "" : undefined}
      dir={dir ?? "auto"}
      className={cn(
        "group/middle-truncation relative inline-grid max-w-full min-w-0 grid-cols-[minmax(0,max-content)] overflow-x-clip whitespace-nowrap",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 w-max select-none"
      >
        {text}
      </span>
      <span
        ref={contentRef}
        className="col-start-1 row-start-1 min-w-0 overflow-x-clip group-not-data-measured/middle-truncation:text-ellipsis"
      >
        <span className="[unicode-bidi:isolate] group-data-truncated/middle-truncation:after:content-['…'/'']">
          {parts.head}
        </span>
        <span className="text-[0px] leading-0 tracking-normal [word-spacing:0]">
          {parts.middle}
        </span>
        <span className="[unicode-bidi:isolate]">{parts.tail}</span>
      </span>
    </span>
  )
}

function MiddleTruncationScript({ nonce }: { nonce?: string }) {
  return (
    <script
      nonce={nonce}
      data-component-item="middle-truncation-script"
      dangerouslySetInnerHTML={{ __html: "void 0;" }}
    />
  )
}

const MiddleTruncationNamespace = Object.assign(MiddleTruncation, {
  Root: MiddleTruncation,
})

export { MiddleTruncationNamespace as MiddleTruncation, MiddleTruncationScript }
