import type { TextMeasurer } from "./mermaid-font"

export type MermaidRenderResult = {
  svg?: string
  width?: number
  height?: number
  type?: string
  error?: { message: string }
}

const BOLD = 1
const ITALIC = 2
const MONO = 4
const SUB = 8
const SUP = 16

type PeleMeasurer = {
  width: (text: string, size: number, style: number) => number
}

function toPeleMeasurer(measurer?: TextMeasurer): PeleMeasurer | undefined {
  if (!measurer) return undefined
  if (measurer.width) return { width: measurer.width.bind(measurer) }
  const fallback = measurer.measureText
  if (!fallback) return undefined
  return { width: (text, size) => fallback(text, size) }
}

function readFontFamily(): { family: string; mono: string } | null {
  if (typeof document === "undefined" || !document.body) return null
  const family = getComputedStyle(document.body).fontFamily
  if (!family) return null
  const root = getComputedStyle(document.documentElement)
  const mono =
    root.getPropertyValue("--font-mono").trim() || "ui-monospace, monospace"
  return { family, mono }
}

function createCanvasMeasurer(
  family: string,
  mono: string
): PeleMeasurer | null {
  let ctx: CanvasRenderingContext2D | null = null
  try {
    ctx = document.createElement("canvas").getContext("2d")
  } catch {
    ctx = null
  }
  if (!ctx) return null
  const caches = new Map<string, Map<string, number>>()
  const fonts = document.fonts
  let faces = fonts?.size

  return {
    width(text, size, style) {
      const effective = style & (SUB | SUP) ? size / 1.2 : size
      const font =
        (style & ITALIC ? "italic " : "") +
        (style & BOLD ? "bold " : "") +
        effective +
        "px " +
        (style & MONO ? mono : family)
      if (fonts && fonts.size !== faces) {
        faces = fonts.size
        caches.clear()
      }
      let cache = caches.get(font)
      if (!cache) {
        cache = new Map()
        caches.set(font, cache)
      }
      const cached = cache.get(text)
      if (cached !== undefined) return cached
      ctx.font = font
      if ("fontKerning" in ctx) {
        ctx.fontKerning = "none"
      }
      const width = ctx.measureText(text).width
      let known = true
      try {
        known = fonts?.check(font, text) ?? true
      } catch {
        known = true
      }
      if (known && cache.size < 20000) cache.set(text, width)
      return width
    },
  }
}

async function waitForFonts(
  family: string,
  mono: string
): Promise<void> {
  try {
    await Promise.allSettled([
      document.fonts.load(`13px ${family}`),
      document.fonts.load(`bold 13px ${family}`),
      document.fonts.load(`italic 13px ${family}`),
      document.fonts.load(`13px ${mono}`),
    ])
    await document.fonts.ready
  } catch {
    // Measure with whatever the browser has loaded.
  }
}

export async function renderMermaid(
  source: string,
  options: { id: string; measurer?: TextMeasurer; now?: Date | number }
): Promise<MermaidRenderResult> {
  try {
    const { render } = await import("pele")
    let measurer = toPeleMeasurer(options.measurer)
    if (!measurer && typeof document !== "undefined") {
      const fonts = readFontFamily()
      if (fonts) {
        await waitForFonts(fonts.family, fonts.mono)
        measurer = createCanvasMeasurer(fonts.family, fonts.mono) ?? undefined
      }
    }
    const result = render(source, {
      fontSize: 13,
      idPrefix: options.id,
      measurer,
      now: options.now,
    })
    return {
      svg: result.svg,
      width: result.width,
      height: result.height,
      type: result.type,
    }
  } catch (error) {
    return {
      error: {
        message: error instanceof Error ? error.message : String(error),
      },
    }
  }
}
