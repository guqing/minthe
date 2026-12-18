import { create as createFont, type Font } from "fontkit"

export type TextMeasurer = {
  width?: (text: string, size: number, style?: number) => number
  measureText?: (text: string, fontSize?: number) => number
  regular?: ArrayBuffer | Uint8Array
  bold?: ArrayBuffer | Uint8Array
  mono?: ArrayBuffer | Uint8Array
}

// Style flags match pele's TextMeasurer.
const BOLD = 1
const MONO = 4
const SUB = 8
const SUP = 16

function loadFont(bytes: ArrayBuffer | Uint8Array): Font {
  const input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  const font = createFont(input)
  if (!font || !("unitsPerEm" in font)) {
    throw new TypeError("Unsupported font file")
  }
  return font as Font
}

/**
 * Measures diagram text from font files (TTF, OTF, WOFF, or WOFF2), so server
 * renders lay out labels with the same advances the page will show.
 */
export function createFontMeasurer(options: {
  regular: ArrayBuffer | Uint8Array
  bold?: ArrayBuffer | Uint8Array
  mono?: ArrayBuffer | Uint8Array
}): TextMeasurer {
  const regular = loadFont(options.regular)
  const bold = options.bold ? loadFont(options.bold) : undefined
  const mono = options.mono ? loadFont(options.mono) : undefined
  const caches = new WeakMap<Font, Map<string, number>>()

  const measure = (font: Font, text: string, size: number) => {
    let cache = caches.get(font)
    if (!cache) {
      cache = new Map()
      caches.set(font, cache)
    }
    const key = `${size}\n${text}`
    const cached = cache.get(key)
    if (cached !== undefined) return cached
    // Sum glyph advances without kerning, matching pele's own measurer.
    let units = 0
    for (const char of text) {
      const glyph = font.glyphForCodePoint(char.codePointAt(0) ?? 0)
      units += glyph.advanceWidth
    }
    const width = (units * size) / font.unitsPerEm
    if (cache.size < 20000) cache.set(key, width)
    return width
  }

  const pick = (style: number) => {
    if (style & MONO && mono) return mono
    if (style & BOLD && bold) return bold
    return regular
  }

  return {
    width(text, size, style = 0) {
      const effective = style & (SUB | SUP) ? size / 1.2 : size
      return measure(pick(style), text, effective)
    },
    measureText(text, fontSize = 13) {
      return measure(regular, text, fontSize)
    },
    regular: options.regular,
    bold: options.bold,
    mono: options.mono,
  }
}
