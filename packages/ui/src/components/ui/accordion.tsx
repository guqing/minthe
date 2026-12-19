"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "@/lib/cn"
import { useExpandTiming } from "@/components/ui/use-expand-timing"

export type AccordionVariant = "simple" | "filled" | "joined"
export type AccordionSize = "small" | "base"
export type AccordionSide = "start" | "end"
export type AccordionIndicatorRotation = 90 | -90 | 180

const rootBase =
  "flex flex-col [--accordion-box-mt:0px] [--accordion-box-pb:0.75rem] [--accordion-box-pt:0px] [--accordion-edge-radius:var(--corner-box-6)] [--accordion-edge:0.75rem] [--accordion-indented:0] [--accordion-indicator-color:var(--icon-main-base)] [--accordion-indicator-hover:var(--icon-main-base)] [--accordion-item-hover:linear-gradient(var(--surface-hover-base),var(--surface-hover-base))] [--accordion-item-radius:var(--corner-box-6)] [--accordion-trigger-hover:var(--text-main-strong)] [--accordion-trigger-open-pb:0.25rem] [--accordion-trigger-p:0.75rem] *:[print-color-adjust:exact] [:not([data-component-item=accordion-panel-box])>&]:[--accordion-nest-bg:var(--surface-special-gray)] [:not([data-component-item=accordion-panel-box])>&]:[--accordion-nest-inset:0.875rem] [:not([data-component-item=accordion-panel-box])>&]:[--accordion-nest-line:0px] [:not([data-component-item=accordion-panel-box])>&]:[--accordion-nest-pad:0px] [:not([data-component-item=accordion-panel-box])>&]:[--accordion-nest-radius:var(--corner-box-6)]"

const rootVariant: Record<AccordionVariant, string> = {
  simple: "[--accordion-item-bg:transparent]",
  filled: "[--accordion-item-bg:var(--surface-main-surface-sunken-1)]",
  joined:
    "gap-0 rounded-box-6 bg-surface-main-surface-sunken-1 [print-color-adjust:exact] forced-colors:border *:border-stroke-main-base *:not-first:border-t [--accordion-item-radius:0px] [--accordion-item-bg:transparent]",
}

const rootSizeSmallSimple =
  "gap-1 [--accordion-box-pb:0px] [--accordion-box-pt:0.25rem] [--accordion-edge-radius:0px] [--accordion-edge:0px] [--accordion-indicator-hover:color-mix(in_srgb,rgb(from_var(--surface-hover-inverse)_r_g_b_/_1)_32%,var(--icon-main-base))] [--accordion-item-hover:none] [--accordion-item-radius:0px] [--accordion-trigger-hover:color-mix(in_srgb,rgb(from_var(--surface-hover-inverse)_r_g_b_/_1)_32%,var(--text-main-strong))] [--accordion-trigger-open-pb:0px] [--accordion-trigger-p:0px]"

const rootSide: Record<AccordionSide, string> = {
  start:
    "[--accordion-indicator-order:-1] [--accordion-indicator-push:0px] [--accordion-indicator-s:1.625rem]",
  end: "[--accordion-indicator-order:1] [--accordion-indicator-push:auto] [--accordion-indicator-s:0px]",
}

export interface AccordionProps<Value = any>
  extends AccordionPrimitive.Root.Props<Value> {
  variant: AccordionVariant
  size?: AccordionSize
  side?: AccordionSide
}

function Accordion<Value = any>({
  className,
  variant,
  size = "small",
  side = "start",
  ...props
}: AccordionProps<Value>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      data-component="accordion"
      data-component-item="accordion"
      data-orientation="vertical"
      data-variant={variant}
      data-size={size}
      data-side={side}
      className={cn(
        rootBase,
        size === "base" ? "gap-2.5" : null,
        size === "small" && variant === "simple" ? rootSizeSmallSimple : null,
        rootVariant[variant],
        rootSide[side],
        className
      )}
      {...(props as AccordionPrimitive.Root.Props<Value>)}
    />
  )
}

const itemClass =
  "flex flex-col rounded-(--accordion-item-radius) bg-(--accordion-item-bg) pb-[calc(var(--accordion-trigger-p)-var(--accordion-trigger-open-pb))] first:rounded-t-(--accordion-edge-radius) last:rounded-b-(--accordion-edge-radius) has-[>*>*>[data-component-item=accordion-trigger-indicator]]:[--accordion-indented:1] data-disabled:opacity-50 [:not([data-size=small][data-variant=simple])>&]:has-[>*>[data-accordion-trigger]:focus-visible]:relative [:not([data-size=small][data-variant=simple])>&]:has-[>*>[data-accordion-trigger]:focus-visible]:z-1 [:not([data-size=small][data-variant=simple])>&]:has-[>*>[data-accordion-trigger]:focus-visible]:shadow-focus-ring [@media(hover:hover)]:not-data-disabled:has-[>*>[data-accordion-trigger]:hover]:bg-(image:--accordion-item-hover)"

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      data-component-item="accordion-item"
      className={cn(itemClass, className)}
      {...props}
    />
  )
}

function AccordionHeader({
  className,
  ...props
}: AccordionPrimitive.Header.Props) {
  return (
    <AccordionPrimitive.Header
      data-slot="accordion-header"
      data-component-item="accordion-header"
      className={cn(
        "m-0 tracking-[inherit] text-inherit [font:inherit] print:break-after-avoid",
        className
      )}
      {...props}
    />
  )
}

const triggerClass =
  "mb-[calc(var(--accordion-trigger-open-pb)-var(--accordion-trigger-p))] flex w-full cursor-interactive touch-manipulation items-start gap-x-2.5 bg-transparent p-(--accordion-trigger-p) text-start wrap-anywhere text-(--alert-ink,var(--text-main-strong)) not-in-[.folium]:text-15-regular in-[.folium]:tracking-[inherit] in-[.folium]:[font:inherit] data-disabled:cursor-not-allowed not-data-disabled:hover:text-(--accordion-trigger-hover) not-data-disabled:hover:[--accordion-indicator-color:var(--accordion-indicator-hover)] focus-visible:outline-hidden [[data-size=small][data-variant=simple]>*>*>&]:focus-visible:relative [[data-size=small][data-variant=simple]>*>*>&]:focus-visible:z-1 [[data-size=small][data-variant=simple]>*>*>&]:focus-visible:rounded-box-4 [[data-size=small][data-variant=simple]>*>*>&]:focus-visible:shadow-focus-ring"

function AccordionTrigger({
  className,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      data-component-item="accordion-trigger"
      data-accordion-trigger=""
      className={cn(triggerClass, className)}
      {...props}
    />
  )
}

function rotationClass(rotation: AccordionIndicatorRotation) {
  const rtl =
    "[&:is(:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)):has(>:only-child)]:rotate-180"
  if (rotation === 90) {
    return cn(
      "[[data-panel-open]>&:has(>:only-child)]:rotate-90 print:[&:has(>:only-child)]:rotate-90",
      rtl
    )
  }
  if (rotation === -90) {
    return cn(
      "[[data-panel-open]>&:has(>:only-child)]:-rotate-90 print:[&:has(>:only-child)]:-rotate-90",
      rtl
    )
  }
  return "[[data-panel-open]>&:has(>:only-child)]:rotate-180 print:[&:has(>:only-child)]:rotate-180"
}

export interface AccordionIndicatorProps
  extends React.ComponentProps<"span"> {
  rotation?: AccordionIndicatorRotation
}

function AccordionIndicator({
  className,
  rotation = 90,
  ...props
}: AccordionIndicatorProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="accordion-indicator"
      data-component-item="accordion-trigger-indicator"
      className={cn(
        "order-(--accordion-indicator-order) ms-(--accordion-indicator-push) flex h-[1lh] shrink-0 items-center text-(--accordion-indicator-color) transition-[rotate,color] duration-150 ease-[cubic-bezier(0.165,0.84,0.44,1)] select-none motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0",
        rotationClass(rotation),
        className
      )}
      {...props}
    />
  )
}

function AccordionExpandIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="accordion-expand-icon"
      data-component-item="accordion-expand-icon"
      className={cn(
        "flex print:hidden [[data-panel-open]>&]:hidden",
        className
      )}
      {...props}
    />
  )
}

function AccordionCollapseIcon({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="accordion-collapse-icon"
      data-component-item="accordion-collapse-icon"
      className={cn(
        "hidden print:flex [[data-panel-open]>&]:flex",
        className
      )}
      {...props}
    />
  )
}

function AccordionTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="accordion-title"
      data-component-item="accordion-title"
      className={cn("min-w-0 flex-1", className)}
      {...props}
    />
  )
}

function AccordionPanel({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Panel>) {
  const panelRef = useExpandTiming<HTMLDivElement>(
    "--accordion-panel-height",
    ref
  )
  return (
    <AccordionPrimitive.Panel
      ref={panelRef}
      data-slot="accordion-panel"
      data-component-item="accordion-panel"
      data-folium-flow=""
      className={cn(
        "h-[min(var(--accordion-panel-height),var(--expand-cap,100dvh))] overflow-x-clip overflow-y-visible text-(--alert-ink,var(--text-main-base)) transition-[height] duration-(--expand-duration,200ms) ease-[cubic-bezier(0.32,0.72,0,1)] [clip-path:inset(min(0px,var(--accordion-box-mt,0px))_0_0_0)] not-in-[.folium]:text-15-regular data-ending-style:ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0 print:block! print:h-auto! print:overflow-visible print:[clip-path:none]",
        className
      )}
      {...props}
    >
      <div
        data-slot="accordion-content-inner"
        data-component-item="accordion-panel-box"
        className="mt-(--accordion-box-mt) ps-[calc(var(--accordion-edge)+var(--accordion-nest-s))] pe-(--accordion-edge) pt-(--accordion-box-pt) pb-[calc(var(--accordion-box-pb)-var(--accordion-trigger-p)+var(--accordion-trigger-open-pb))] transition-opacity duration-120 ease-[cubic-bezier(0.23,1,0.32,1)] [--accordion-nest-s:calc(var(--accordion-indicator-s)*var(--accordion-indented))] motion-reduce:transition-none [[data-ending-style]>&]:opacity-0 [[data-ending-style]>&]:duration-(--expand-fade,100ms) [[data-ending-style]>&]:ease-[cubic-bezier(0.32,0,0.67,0)] [[data-size=small][data-variant=simple]>*>*>&]:pe-1 [[data-starting-style]>&]:opacity-0"
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPanel
      data-slot="accordion-content"
      className={className}
      {...props}
    >
      {children}
    </AccordionPanel>
  )
}

const AccordionNamespace = Object.assign(Accordion, {
  Root: Accordion,
  CollapseIcon: AccordionCollapseIcon,
  ExpandIcon: AccordionExpandIcon,
  Header: AccordionHeader,
  Indicator: AccordionIndicator,
  Item: AccordionItem,
  Panel: AccordionPanel,
  Title: AccordionTitle,
  Trigger: AccordionTrigger,
})

export {
  AccordionNamespace as Accordion,
  AccordionCollapseIcon,
  AccordionContent,
  AccordionExpandIcon,
  AccordionHeader,
  AccordionIndicator,
  AccordionItem,
  AccordionPanel,
  AccordionTitle,
  AccordionTrigger,
}
