import { formatHex, parse, wcagContrast } from "culori"

export type BrandTheme = {
  light?: string
  dark?: string
}

export type MintheTheme = {
  light: Record<string, string>
  dark: Record<string, string>
}

const DEFAULT_BRAND = "#4CBBA5"

function normalize(color: string | undefined, fallback: string): string {
  if (!color) return fallback
  const parsed = parse(color)
  if (!parsed) {
    throw new Error(`Minthe: unsupported color "${color}"`)
  }
  return formatHex(parsed)
}

function foregroundFor(background: string): string {
  const white = "#ffffff"
  const black = "#000000"
  return wcagContrast(white, background) >= wcagContrast(black, background)
    ? white
    : black
}

/**
 * Build the brand/selection variables for `<html data-minthe-theme>`.
 * The 12-step brand scale is generated in Phase 6; this first pass keeps the
 * brand fill, foreground, focus ring, and selection band in sync.
 */
export function createTheme({ brand = {} }: { brand?: BrandTheme } = {}): MintheTheme {
  const light = normalize(brand.light, DEFAULT_BRAND)
  const dark = normalize(brand.dark, light)

  return {
    light: {
      "--brand": light,
      "--brand-foreground": foregroundFor(light),
      "--ring": light,
      "--selection": `color-mix(in oklch, ${light} 18%, var(--surface-main-surface-0))`,
    },
    dark: {
      "--brand": dark,
      "--brand-foreground": foregroundFor(dark),
      "--ring": dark,
      "--selection": `color-mix(in oklch, ${dark} 22%, var(--surface-main-surface-0))`,
    },
  }
}

export function themeToCss(theme: MintheTheme): string {
  const block = (selector: string, vars: Record<string, string>) =>
    `${selector} {\n${Object.entries(vars)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join("\n")}\n}`

  return `${block(":root[data-minthe-theme]", theme.light)}\n\n${block(
    ".dark[data-minthe-theme]",
    theme.dark
  )}\n`
}
