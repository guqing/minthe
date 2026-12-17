"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type ListMarker = "dot" | "number" | "box"

const rootBase =
  "m-0 mt-(--list-nested-gap,0px) flex min-w-0 list-none flex-col gap-1.5 p-0 [--list-line:1lh] [counter-reset:mentha-list] [print-color-adjust:exact] not-in-[.folium]:text-15-regular"

const markerClasses: Record<ListMarker, string> = {
  dot: "[--list-gutter:1.5rem] [--list-dot-next-1:var(--list-dot-2,1)] [--list-dot-next-2:var(--list-dot-3,2)] [--list-dot-next-3:var(--list-dot-1,0)] [--list-dot-ring:calc(var(--list-dot-1,0)*(2_-_var(--list-dot-1,0)))] [--list-dot-square:calc(var(--list-dot-1,0)*(var(--list-dot-1,0)_-_1)/2)] [--list-dot-fill-next-1:var(--list-dot-fill-2,transparent)] [--list-dot-fill-next-2:var(--list-dot-fill-3,var(--list-dot-fill))] [--list-dot-fill-next-3:var(--list-dot-fill-1,var(--list-dot-fill))] [--list-dot-fill:var(--alert-ink,var(--icon-main-weak))] [--list-marker-bg:var(--list-dot-fill-1,var(--list-dot-fill))] [--list-marker-border:0px] [--list-marker-color:var(--alert-ink,var(--icon-main-weak))] [--list-marker-end:calc(0.375rem_-_0.03125rem*var(--list-dot-square))] [--list-marker-h:calc(0.375rem_-_0.0625rem*var(--list-dot-square))] [--list-marker-px:0px] [--list-marker-radius:calc(9999px*(1_-_var(--list-dot-square)))] [--list-marker-ring:calc(1.25px*var(--list-dot-ring))] [--list-marker-top:calc(var(--list-line)/2_-_0.125rem_+_0.03125rem*var(--list-dot-square))] [--list-marker-w:calc(0.375rem_-_0.0625rem*var(--list-dot-square))] [--list-marker:''] *:[--list-dot-1:var(--list-dot-next-1)] *:[--list-dot-2:var(--list-dot-next-2)] *:[--list-dot-3:var(--list-dot-next-3)] *:[--list-dot-fill-1:var(--list-dot-fill-next-1)] *:[--list-dot-fill-2:var(--list-dot-fill-next-2)] *:[--list-dot-fill-3:var(--list-dot-fill-next-3)] forced-colors:[--list-dot-fill:CanvasText] forced-colors:[--list-marker-border:1px] [--list-marker-content:initial]",
  number:
    "[--list-marker-bg:transparent] [--list-marker-border:0px] [--list-marker-color:var(--alert-ink,var(--text-main-weak))] [--list-gutter:max(1.5rem,calc((var(--list-digits,1)+1)*0.4875rem))] [--list-marker-end:calc(var(--list-gutter)-0.5rem)] [--list-marker-h:var(--list-line)] [--list-marker-px:0px] [--list-marker-radius:0px] [--list-marker-ring:0px] [--list-marker-top:0px] [--list-marker-w:0px] [--list-marker:counter(mentha-list,var(--list-order-1,decimal))'.'] [--list-order-next-1:var(--list-order-2,lower-alpha)] [--list-order-next-2:var(--list-order-3,lower-roman)] [--list-order-next-3:var(--list-order-1,decimal)] *:[--list-order-1:var(--list-order-next-1)] *:[--list-order-2:var(--list-order-next-2)] *:[--list-order-3:var(--list-order-next-3)] rtl:[--list-order-2:decimal] rtl:[--list-order-3:decimal] [--list-marker-content:initial]",
  box: "[--list-marker-bg:var(--surface-special-gray)] [--list-marker-border:0px] [--list-marker-color:var(--text-special-gray)] [--list-gutter:max(1.5rem,calc(var(--list-digits,1)*0.4875rem+0.525rem))] [--list-marker-end:calc(var(--list-gutter)-0.5rem)] [--list-marker-h:1rem] [--list-marker-px:0.125rem] [--list-marker-radius:var(--corner-check)] [--list-marker-ring:0px] [--list-marker-top:calc(var(--list-line)/2_-_0.5rem)] [--list-marker-w:1rem] [--list-marker:counter(mentha-list,var(--list-order-1,decimal))] forced-colors:[--list-marker-border:1px] [--list-order-next-1:var(--list-order-2,lower-alpha)] [--list-order-next-2:var(--list-order-3,lower-roman)] [--list-order-next-3:var(--list-order-1,decimal)] *:[--list-order-1:var(--list-order-next-1)] *:[--list-order-2:var(--list-order-next-2)] *:[--list-order-3:var(--list-order-next-3)] rtl:[--list-order-2:decimal] rtl:[--list-order-3:decimal] [--list-marker-content:var(--list-marker)]",
}

const itemClass =
  "relative m-0 min-h-(--list-line) min-w-0 ps-(--list-gutter,1.5rem) wrap-anywhere text-(--alert-ink,var(--text-main-base)) [--list-nested-gap:0.375rem] [counter-increment:mentha-list_var(--list-step,1)] [&>*~:is([data-component-item]:not([data-component-item=list],[data-component-item=list-marker],[data-folium-inline]),img,picture,video,iframe,figure,div,pre,blockquote,table,hr,dl,details,h1,h2,h3,h4,h5,h6)]:mt-2 [&>*:is(table,hr,dl,details,h1,h2,h3,h4,h5,h6,pre,blockquote,figure,img,[data-component-item]:not([data-component-item=list-marker],[data-folium-inline]))+p]:mt-2 data-opens-list:[&>[data-component-item=list]:first-child]:mt-0 [&>p]:my-0 [&>p+p]:mt-1.5 before:pointer-events-none before:absolute before:end-[calc(100%_-_var(--list-marker-end))] before:top-(--list-marker-top) before:box-border before:h-(--list-marker-h) before:min-w-(--list-marker-w) before:rounded-(--list-marker-radius) before:border-(length:--list-marker-border) before:border-icon-main-weak before:bg-(--list-marker-bg) before:px-(--list-marker-px) before:text-center before:font-mono before:text-13-mono before:leading-(--list-marker-h) before:whitespace-nowrap before:text-(--list-marker-color) before:shadow-[inset_0_0_0_var(--list-marker-ring)_var(--alert-ink,var(--icon-main-weak))] before:content-(--list-marker) supports-[content:''/'']:before:content-(--list-marker-content,var(--list-marker)/'') has-[>[data-component-item=list-marker]]:before:hidden has-[>[data-component-item=list-marker]_:is([data-checked],:checked)]:text-(--alert-ink,var(--text-main-weak))"

function countItems(children: React.ReactNode): number {
  let count = 0
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    if (child.type === ListItem) {
      count += 1
    } else if (child.type === React.Fragment) {
      count += countItems(
        (child.props as { children?: React.ReactNode }).children
      )
    }
  })
  return count
}

export interface ListRootProps
  extends Omit<React.ComponentProps<"ul">, "type"> {
  marker?: ListMarker
  start?: number
  reversed?: boolean
}

function List({
  marker = "dot",
  start: startProp,
  reversed = false,
  className,
  style,
  children,
  ...props
}: ListRootProps) {
  const itemCount = countItems(children)
  const computedStart =
    startProp ?? (reversed ? Math.max(1, itemCount) : undefined)
  const maxNumber = Math.max(
    1,
    (computedStart ?? 1) + Math.max(0, itemCount - 1)
  )
  const digits = String(maxNumber).length
  const isOrdered = marker !== "dot"

  const listStyle = {
    ...style,
    ...(isOrdered ? { ["--list-digits" as string]: digits } : null),
    ...(isOrdered && computedStart !== undefined && computedStart !== 1
      ? {
          counterReset: reversed
            ? `mentha-list ${computedStart + 1}`
            : `mentha-list ${computedStart - 1}`,
        }
      : null),
  } as React.CSSProperties

  const shared = {
    "data-slot": "list",
    "data-component": "list",
    "data-component-item": "list",
    "data-marker": marker,
    role: "list",
    style: listStyle,
    className: cn(
      rootBase,
      reversed ? "[--list-step:-1]" : "[--list-step:1]",
      markerClasses[marker],
      className
    ),
  }

  if (isOrdered) {
    return (
      <ol
        {...shared}
        start={computedStart}
        reversed={reversed || undefined}
        {...(props as React.ComponentProps<"ol">)}
      >
        {children}
      </ol>
    )
  }

  return (
    <ul {...shared} {...props}>
      {children}
    </ul>
  )
}

export interface ListItemProps extends React.ComponentProps<"li"> {
  value?: number
}

function ListItem({ className, style, value, children, ...props }: ListItemProps) {
  let opensList = false
  React.Children.forEach(children, (child, index) => {
    if (index > 0) return
    if (React.isValidElement(child) && child.type === List) opensList = true
  })
  return (
    <li
      data-slot="list-item"
      data-component-item="list-item"
      data-opens-list={opensList ? "" : undefined}
      className={cn(itemClass, className)}
      style={
        value === undefined
          ? style
          : {
              ...style,
              counterSet: `mentha-list ${value - 1}`,
            }
      }
      {...props}
    >
      {children}
    </li>
  )
}

export interface ListMarkerProps extends React.ComponentProps<"span"> {}

function ListMarker({ className, ...props }: ListMarkerProps) {
  return (
    <span
      data-slot="list-marker"
      data-component-item="list-marker"
      className={cn(
        "absolute start-0 top-0 flex h-(--list-line) w-4 items-center justify-center [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-(--alert-ink,var(--icon-main-weak))",
        className
      )}
      {...props}
    />
  )
}

const ListNamespace = Object.assign(List, {
  Root: List,
  Item: ListItem,
  Marker: ListMarker,
})

export { ListNamespace as List, ListItem, ListMarker }
