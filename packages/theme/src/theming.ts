import { formatHex, parse, wcagContrast } from "culori"

export type BrandTheme = {
  light?: string
  dark?: string
}

export type MintheTheme = {
  light: Record<string, string>
  dark: Record<string, string>
}

export const DEFAULT_BRAND = "#16433C"
export const DEFAULT_BRAND_DARK = "#004744"

type Surface = {
  name: string
  light: string
  dark: string
}

const SURFACES: Surface[] = [
  { name: "background", light: "#F9F9F9", dark: "#191919" },
  { name: "card", light: "#FCFCFC", dark: "#222222" },
  { name: "popover", light: "#FFFFFF", dark: "#313131" },
  { name: "muted", light: "#F0F0F0", dark: "#111111" },
]

const INK = ["#FFFFFF", "#000000"]

function normalize(color: string | undefined, fallback: string): string {
  if (!color) return fallback
  const parsed = parse(color)
  if (!parsed) {
    throw new Error(`Minthe: unsupported color "${color}"`)
  }
  return formatHex(parsed)
}

function normalizeOrNull(color: string | undefined): string | null {
  if (!color) return null
  const parsed = parse(color)
  if (!parsed) {
    throw new Error(`Minthe: unsupported color "${color}"`)
  }
  return formatHex(parsed)
}

function bestForeground(background: string): string {
  let best = INK[0]
  let bestContrast = 0
  for (const ink of INK) {
    const contrast = wcagContrast(ink, background)
    if (contrast > bestContrast) {
      best = ink
      bestContrast = contrast
    }
  }
  return best
}

function ensureContrastOnSurfaces(color: string, surfaces: string[], target: number): string {
  const min = Math.min(...surfaces.map((surface) => wcagContrast(color, surface)))
  if (min >= target) return color
  const raw = parse(color) as { l?: number; c?: number; h?: number } | undefined
  if (!raw) return color
  const parsed = {
    l: raw.l ?? 0.5,
    c: raw.c ?? 0,
    h: raw.h ?? 0,
  }

  // Lighten or darken towards the pole with higher contrast until the target is met.
  const lightContrast = Math.max(...surfaces.map((surface) => wcagContrast("#FFFFFF", surface)))
  const darkContrast = Math.max(...surfaces.map((surface) => wcagContrast("#000000", surface)))
  const towardWhite = lightContrast >= darkContrast

  for (let step = 1; step <= 20; step++) {
    const t = step / 20
    const mixed = {
      mode: "oklch" as const,
      l: towardWhite ? parsed.l * (1 - t) + 0.98 * t : parsed.l * (1 - t) + 0.08 * t,
      c: parsed.c * (1 - t),
      h: parsed.h,
    }
    const hex = formatHex(mixed)
    if (hex) {
      const contrast = Math.min(...surfaces.map((surface) => wcagContrast(hex, surface)))
      if (contrast >= target) return hex
    }
  }

  return towardWhite ? "#FFFFFF" : "#000000"
}

function foregroundFor(background: string): string {
  return wcagContrast("#FFFFFF", background) >= wcagContrast("#000000", background)
    ? "#FFFFFF"
    : "#000000"
}

function buildMode(brandInput: string, mode: "light" | "dark", overrides: { dark?: string }): Record<string, string> {
  const surfaces = SURFACES.map((surface) => surface[mode])
  const brand = brandInput
  const brandForeground = foregroundFor(brand)
  const focus = ensureContrastOnSurfaces(brand, surfaces, 3)
  const selection = `color-mix(in oklch, ${brand} ${mode === "light" ? 18 : 22}%, var(--surface-main-surface-0))`

  const vars: Record<string, string> = {
    "--brand": brand,
    "--brand-foreground": brandForeground,
    "--ring": focus,
    "--selection": selection,
  }

  if (overrides.dark) {
    vars["--brand-dark"] = overrides.dark
  }

  return vars
}

/**
 * Build brand, focus, and selection variables for `<html data-minthe-theme>`.
 * Brand fills are kept verbatim; text on brand and the focus ring are
 * adjusted until they reach 4.5:1 / 3:1 against the Minthe surfaces.
 */
export function createTheme({ brand = {} }: { brand?: BrandTheme } = {}): MintheTheme {
  const defaultBrand = normalize(DEFAULT_BRAND, DEFAULT_BRAND)
  const defaultDarkBrand = normalize(DEFAULT_BRAND_DARK, DEFAULT_BRAND_DARK)
  const light = normalize(brand.light, defaultBrand)
  const dark =
    normalizeOrNull(brand.dark) ??
    (brand.light ? normalize(brand.light, defaultBrand) : defaultDarkBrand)
  const darkIsExplicit = Boolean(brand.dark)

  return {
    light: buildMode(light, "light", { dark: darkIsExplicit ? dark : undefined }),
    dark: buildMode(dark, "dark", { dark: darkIsExplicit ? dark : undefined }),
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

export { SURFACES }
