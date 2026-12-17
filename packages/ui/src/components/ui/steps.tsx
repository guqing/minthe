"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type StepsVariant = "timeline" | "divided"
export type StepsMarkerVariant = "box" | "circle" | "number" | "dot"
export type StepsLine = "solid" | "dashed"

type StepsContextValue = {
  variant: StepsVariant
  marker: StepsMarkerVariant
  line: StepsLine
}

const StepsContext = React.createContext<StepsContextValue>({
  variant: "timeline",
  marker: "box",
  line: "solid",
})

const rootBase =
  "m-0 flex min-w-0 list-none flex-col p-0 [--steps-text-line:1lh] [print-color-adjust:exact] not-in-[.folium]:text-15-regular"

const timelineBase =
  "[--steps-content-end:1.75rem] [--steps-divider:transparent] [--steps-item-bg:transparent] [--steps-item-gap:1rem] [--steps-item-padding:0px] [--steps-item-radius:0px] [--steps-line-color:var(--stroke-main-base)] in-data-[component-item=alert]:[--steps-line-color:var(--alert-stroke-strong,var(--stroke-main-strong))] in-data-[component-item=frame-content]:[--steps-line-color:var(--stroke-main-strong)] [--steps-line:block] [--steps-rail-end:0.625rem] [--steps-symbol-justify:center] [--steps-dot-bg:transparent] [--steps-dot-size:auto] [--steps-icon-color:var(--icon-main-base)] [--steps-number:counter(mentha-steps)] [--steps-symbol-bg:var(--surface-special-gray)] [--steps-symbol-color:var(--text-special-gray)] [--steps-symbol-radius:var(--corner-3)] [--steps-line-style:solid]"

const markerVariant: Record<StepsMarkerVariant, string> = {
  box: "",
  circle: "[--steps-symbol-radius:9999px]",
  number:
    "[--steps-symbol-bg:transparent] [--steps-symbol-color:var(--text-main-weak)]",
  dot: "[--steps-symbol-bg:transparent] [--steps-symbol-color:transparent] [--steps-number:''] [--steps-dot-size:0.4375rem] [--steps-dot-bg:var(--icon-main-weak)]",
}

const dividedBase =
  "gap-[calc(1.25rem+1px)] [--steps-content-end:0px] [--steps-divider:var(--stroke-main-base)] in-data-[component-item=alert]:[--steps-divider:var(--alert-stroke-strong,var(--stroke-main-strong))] in-data-[component-item=frame-content]:[--steps-divider:var(--stroke-main-strong)] [--steps-dot-bg:transparent] [--steps-dot-size:auto] [--steps-icon-color:var(--icon-main-weak)] [--steps-item-gap:0.5rem] [--steps-item-padding:1rem] [--steps-item-radius:var(--corner-box-8)] [--steps-line:none] [--steps-number:counter(mentha-steps,decimal-leading-zero)] [--steps-rail-end:0px] [--steps-symbol-bg:transparent] [--steps-symbol-color:var(--text-main-weak)] [--steps-symbol-justify:flex-start] [--steps-symbol-radius:0px] forced-colors:[--steps-divider:CanvasText] [--steps-item-bg:transparent]"

export interface StepsProps extends Omit<React.ComponentProps<"ol">, "start"> {
  variant?: StepsVariant
  marker?: StepsMarkerVariant
  line?: StepsLine
  background?: boolean
  start?: number
}

function Steps({
  variant = "timeline",
  marker = "box",
  line = "solid",
  background = false,
  start = 1,
  className,
  style,
  children,
  ...props
}: StepsProps) {
  const isDivided = variant === "divided"
  return (
    <StepsContext.Provider value={{ variant, marker, line }}>
      <ol
        data-slot="steps"
        data-component="steps"
        data-component-item="steps"
        data-variant={variant}
        role="list"
        start={start}
        style={{
          counterReset: `mentha-steps ${start - 1}`,
          ...style,
        }}
        className={cn(
          rootBase,
          isDivided ? dividedBase : timelineBase,
          !isDivided && markerVariant[marker],
          !isDivided && line === "dashed" && "[--steps-line-style:dashed]",
          isDivided && background && "[--steps-item-bg:var(--surface-special-gray)]",
          className
        )}
        {...props}
      >
        {children}
      </ol>
    </StepsContext.Provider>
  )
}

export interface StepsItemProps extends React.ComponentProps<"li"> {
  index?: number
  status?: string
}

function StepsItem({ className, children, ...props }: StepsItemProps) {
  const { index: _index, status: _status, ...rest } = props
  return (
    <li
      data-slot="steps-item"
      data-component-item="steps-item"
      className={cn(
        "relative m-0 flex min-w-0 gap-(--steps-item-gap) rounded-(--steps-item-radius) bg-(--steps-item-bg) p-(--steps-item-padding) [counter-increment:mentha-steps] before:pointer-events-none before:absolute before:inset-x-0 before:-top-2.75 before:h-px before:bg-(--steps-divider) first:before:hidden",
        className
      )}
      {...rest}
    >
      {children}
    </li>
  )
}

export interface StepsMarkerProps extends React.ComponentProps<"span"> {}

function StepsMarker({ className, children, ...props }: StepsMarkerProps) {
  return (
    <span
      data-slot="steps-marker"
      data-component-item="steps-marker"
      className={cn(
        "flex shrink-0 flex-col items-center gap-2.5 self-stretch pb-(--steps-rail-end) after:[display:var(--steps-line)] after:w-0 after:flex-1 after:border-s after:[border-inline-start-style:var(--steps-line-style)] after:border-(--steps-line-color) [li:last-child>&]:pb-0 [li:last-child>&]:after:hidden",
        className
      )}
      {...props}
    >
      <span
        data-slot="steps-marker-symbol"
        data-component-item="steps-marker-symbol"
        className="mt-[calc((var(--steps-text-line)-1.5rem)/2)] flex size-6 shrink-0 items-center [justify-content:var(--steps-symbol-justify)] rounded-(--steps-symbol-radius) bg-(--steps-symbol-bg) font-mono text-13-mono text-(--steps-symbol-color) tabular-nums empty:before:size-(--steps-dot-size) empty:before:rounded-full empty:before:bg-(--steps-dot-bg) empty:before:content-(--steps-number) [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-(--steps-icon-color)"
      >
        {children}
      </span>
    </span>
  )
}

function StepsContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="steps-content"
      data-component-item="steps-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 pb-(--steps-content-end) wrap-anywhere text-(--alert-ink,var(--text-main-weak)) *:first:mt-0 *:last:mb-0 [li:last-child>&]:pb-0",
        className
      )}
      {...props}
    />
  )
}

function StepsTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="steps-title"
      data-component-item="steps-title"
      dir="auto"
      className={cn(
        "text-left font-medium text-(--alert-ink,var(--text-main-base)) print:break-after-avoid [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:text-right [&>:is(h1,h2,h3,h4,h5,h6,p)]:m-0 [&>:is(h1,h2,h3,h4,h5,h6,p)]:tracking-[inherit] [&>:is(h1,h2,h3,h4,h5,h6,p)]:text-inherit [&>:is(h1,h2,h3,h4,h5,h6,p)]:[font:inherit]",
        className
      )}
      {...props}
    />
  )
}

function StepsDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="steps-description"
      data-component-item="steps-description"
      data-folium-flow=""
      dir="auto"
      className={cn(
        "text-left text-(--alert-ink,var(--text-main-weak)) [&>:first-child]:mt-2 [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:text-right",
        className
      )}
      {...props}
    />
  )
}

const StepsIndicator = StepsMarker

const StepsNamespace = Object.assign(Steps, {
  Root: Steps,
  Content: StepsContent,
  Description: StepsDescription,
  Item: StepsItem,
  Marker: StepsMarker,
  Title: StepsTitle,
})

export {
  StepsNamespace as Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsMarker,
  StepsTitle,
}
