"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type ColorPaletteVariant = "compact" | "table"

type ColorPaletteContextValue = {
  variant: ColorPaletteVariant
}

const ColorPaletteContext = React.createContext<ColorPaletteContextValue>({
  variant: "compact",
})

const rootBase =
  "@container/color-palette flex min-w-0 flex-col [--color-palette-backdrop:0.9765] [--color-palette-ink-dark:0.01444] [--color-palette-stroke:0.9098] has-data-needs-black:[--color-palette-ink-dark:0] dark:[--color-palette-backdrop:0.098] dark:[--color-palette-stroke:0.1922]"

const rootVariantClass: Record<ColorPaletteVariant, string> = {
  compact:
    "[--color-palette-columns:repeat(4,minmax(0,1fr))] [--color-palette-item-height:7rem] [--color-palette-item-padding:0.75rem]",
  table:
    "border-t border-stroke-main-base in-data-[component-item=frame-content]:border-stroke-main-strong [--color-palette-columns:repeat(auto-fill,11.625rem)] [--color-palette-item-height:5rem] [--color-palette-item-padding:0.5rem_0.625rem]",
}

const itemClass =
  "m-0 box-border flex min-h-(--color-palette-item-height) min-w-0 flex-col justify-end gap-0.5 rounded-box-8 border border-(--color-palette-border) bg-(--color-palette-surface) p-(--color-palette-item-padding) text-[color(from_var(--color-palette-surface)_srgb-linear_var(--color-palette-ink-channel)_var(--color-palette-ink-channel)_var(--color-palette-ink-channel))] forced-color-adjust-none [--color-palette-border:color(from_var(--color-palette-surface)_srgb_var(--color-palette-edge)_var(--color-palette-edge)_var(--color-palette-edge)/calc(var(--color-palette-near)+(1-var(--color-palette-near))*0.16))] [--color-palette-edge:calc(var(--color-palette-near)*var(--color-palette-stroke)+1-var(--color-palette-near))] [--color-palette-ink-channel:calc(var(--color-palette-white)+(1-var(--color-palette-white))*var(--color-palette-ink-dark))] [--color-palette-near:clamp(0,calc((0.03-max(-1*var(--color-palette-backdrop)+r,var(--color-palette-backdrop)-r,-1*var(--color-palette-backdrop)+g,var(--color-palette-backdrop)-g,-1*var(--color-palette-backdrop)+b,var(--color-palette-backdrop)-b))*100000),1)] [--color-palette-surface:color(from_var(--color-palette-fill)_srgb_clamp(0,calc(alpha*r+(1-alpha)*var(--color-palette-backdrop)),1)_clamp(0,calc(alpha*g+(1-alpha)*var(--color-palette-backdrop)),1)_clamp(0,calc(alpha*b+(1-alpha)*var(--color-palette-backdrop)),1)/1)] [--color-palette-white:clamp(0,calc((0.183-(0.2126*r+0.7152*g+0.0722*b))*100000),1)] [print-color-adjust:exact] print:break-inside-avoid forced-colors:border-[CanvasText]"

const itemsClass =
  "m-0 grid min-w-0 flex-1 list-none grid-cols-2 gap-2 p-0 @lg/color-palette:grid-cols-(--color-palette-columns)"

function parseMeasurableColor(value: string) {
  const input = value.trim()
  const hex = input.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (hex) {
    let h = hex[1]
    if (h.length === 3) h = h.split("").map((c) => c + c).join("")
    return {
      r: parseInt(h.slice(0, 2), 16) / 255,
      g: parseInt(h.slice(2, 4), 16) / 255,
      b: parseInt(h.slice(4, 6), 16) / 255,
    }
  }
  const rgb = input.match(
    /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)(?:[\s,/]+[\d.]+%?)?\s*\)$/i
  )
  if (!rgb) return null
  const channel = (part: string) =>
    part.endsWith("%") ? Number(part.slice(0, -1)) / 100 : Number(part) / 255
  const r = channel(rgb[1])
  const g = channel(rgb[2])
  const b = channel(rgb[3])
  if ([r, g, b].some((c) => Number.isNaN(c))) return null
  return { r, g, b }
}

function linearize(channel: number) {
  return channel <= 0.04045
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4)
}

function needsBlack(value: string) {
  const parsed = parseMeasurableColor(value)
  if (!parsed) return true
  const luminance =
    0.2126 * linearize(parsed.r) +
    0.7152 * linearize(parsed.g) +
    0.0722 * linearize(parsed.b)
  const darkInkLuminance = 0.01444
  const contrast = (luminance + 0.05) / (darkInkLuminance + 0.05)
  return contrast < 4.5
}

function isLikelyColor(value: string) {
  const input = value.trim()
  if (!input) return false
  if (/^currentColor$/i.test(input)) return false
  if (/^#[0-9a-f]{3,8}$/i.test(input)) return true
  if (
    /^(?:rgba?|hsla?|hsb|hwb|lab|lch|oklab|oklch|color|var|light-dark)\(/i.test(
      input
    )
  )
    return true
  if (/^[a-z]+$/i.test(input)) return true
  return false
}

function PaletteItem({
  color,
  className,
  children,
  style,
  ...props
}: React.ComponentProps<"li"> & { color: string }) {
  const black = needsBlack(color)
  const fill = isLikelyColor(color) ? color : "transparent"
  return (
    <li
      data-component-item="color-palette-item"
      data-needs-black={black ? "" : undefined}
      className={cn(itemClass, className)}
      style={{ "--color-palette-fill": fill, ...style } as React.CSSProperties}
      {...props}
    >
      {children}
    </li>
  )
}

export interface ColorPaletteRootProps
  extends React.ComponentProps<"div"> {
  variant?: ColorPaletteVariant
}

function ColorPalette({
  variant = "compact",
  className,
  children,
  ...props
}: ColorPaletteRootProps) {
  return (
    <ColorPaletteContext.Provider value={{ variant }}>
      <div
        data-component-item="color-palette"
        data-variant={variant}
        className={cn(rootBase, rootVariantClass[variant], className)}
        {...props}
      >
        {children}
      </div>
    </ColorPaletteContext.Provider>
  )
}

function ColorPaletteItems({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      role="list"
      data-component-item="color-palette-items"
      className={cn(itemsClass, className)}
      {...props}
    />
  )
}

export type ColorPaletteItemProps = React.ComponentProps<"li"> & {
  color: string
}

function ColorPaletteItem(props: ColorPaletteItemProps) {
  return <PaletteItem {...props} />
}

function ColorPaletteName({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="color-palette-name"
      dir="auto"
      className={cn(
        "truncate text-13-regular ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function ColorPaletteValue({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="color-palette-value"
      dir="ltr"
      className={cn("max-w-full self-start truncate font-mono text-13-mono", className)}
      {...props}
    />
  )
}

function ColorPaletteRow({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="color-palette-row"
      className={cn(
        "flex min-w-0 flex-col gap-2 border-b border-stroke-main-base py-4 in-data-[component-item=frame-content]:border-stroke-main-strong @lg/color-palette:flex-row @lg/color-palette:gap-6",
        className
      )}
      {...props}
    />
  )
}

function ColorPaletteTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="color-palette-title"
      className={cn(
        "min-w-0 shrink-0 wrap-anywhere text-text-main-base not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular @lg/color-palette:w-30",
        className
      )}
      {...props}
    />
  )
}

const ColorPaletteNamespace = Object.assign(ColorPalette, {
  Root: ColorPalette,
  Row: ColorPaletteRow,
  Title: ColorPaletteTitle,
  Item: ColorPaletteItem,
  Items: ColorPaletteItems,
  Name: ColorPaletteName,
  Value: ColorPaletteValue,
})

export {
  ColorPaletteNamespace as ColorPalette,
  ColorPaletteItems,
  ColorPaletteItem,
  ColorPaletteName,
  ColorPaletteRow,
  ColorPaletteTitle,
  ColorPaletteValue,
}
