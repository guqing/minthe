"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type HighlightColor = "red" | "orange" | "green" | "blue" | "violet" | "plum"
export type HighlightBackground = "gray" | HighlightColor

const colorText = {
  red: "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-red-11 selection:bg-red-11 selection:text-red-3 contrast-more:text-red-12",
  orange:
    "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-orange-11 selection:bg-orange-11 selection:text-orange-3 contrast-more:text-orange-12",
  green:
    "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-green-11 selection:bg-green-11 selection:text-green-3 contrast-more:text-green-12",
  blue: "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-blue-11 selection:bg-blue-11 selection:text-blue-3 contrast-more:text-blue-12",
  violet:
    "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-violet-11 selection:bg-violet-11 selection:text-violet-3 contrast-more:text-violet-12",
  plum: "[--folium-strong:currentColor] forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText] text-plum-11 selection:bg-plum-11 selection:text-plum-3 contrast-more:text-plum-12",
} as const

const backgroundBase =
  "rounded-[min(var(--corner-2),0.25em)] box-decoration-clone [print-color-adjust:exact] forced-colors:bg-[Mark] forced-colors:text-[MarkText] forced-colors:forced-color-adjust-none forced-colors:**:forced-color-adjust-auto forced-colors:selection:bg-[Highlight] forced-colors:selection:text-[HighlightText]"

const backgroundFill = {
  gray: "bg-surface-special-gray",
  red: "bg-red-3",
  orange: "bg-orange-3",
  green: "bg-green-3",
  blue: "bg-blue-3",
  violet: "bg-violet-3",
  plum: "bg-plum-3",
} as const

export interface HighlightProps
  extends Omit<React.ComponentProps<"span">, "color"> {
  /** Text color: palette step 11, or 12 under prefers-contrast: more. Inherited when unset. */
  color?: HighlightColor
  /** Fill: palette step 3, or surface-special-gray for "gray". No fill by default. */
  background?: HighlightBackground
  /** Rendered instead of the <span>, such as <mark />. */
  render?: React.ReactElement
}

function Highlight({
  color,
  background,
  render,
  children,
  className,
  ...props
}: HighlightProps) {
  const classes = cn(
    background
      ? cn(
          backgroundBase,
          backgroundFill[background],
          !color && "text-inherit"
        )
      : undefined,
    color ? colorText[color] : undefined,
    color && !background ? "bg-transparent" : undefined
  )

  const dataProps: Record<string, unknown> = {
    "data-component-item": "highlight",
    "data-folium-inline": "",
    ...(color ? { "data-color": color } : {}),
    ...(background ? { "data-background": background } : {}),
  }

  if (render && React.isValidElement(render)) {
    const rendered = render as React.ReactElement<Record<string, unknown>>
    return React.cloneElement(
      rendered,
      {
        ...props,
        ...dataProps,
        className: cn(
          rendered.props.className as string | undefined,
          classes,
          className
        ),
      },
      children
    )
  }

  return (
    <span
      data-component-item="highlight"
      data-folium-inline=""
      data-color={color}
      data-background={background}
      className={cn(classes, className)}
      {...props}
    >
      {children}
    </span>
  )
}

const HighlightNamespace = Object.assign(Highlight, {
  Root: Highlight,
})

export { HighlightNamespace as Highlight }
