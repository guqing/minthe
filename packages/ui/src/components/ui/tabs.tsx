"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "@/lib/cn"

export type TabsVariant = "underline" | "segmented"

const contextReset =
  "in-data-[component-item=accordion-panel-box]:[--tabs-list-bleed:0px] in-data-[component-item=alert]:[--tabs-list-bleed:0px] in-data-[component-item=card]:[--tabs-list-bleed:0px] in-data-[component-item=conditional-content]:[--tabs-list-bleed:0px] in-data-[component-item=frame-content]:[--tabs-list-bleed:0px]"

const underlineRoot =
  "[--tabs-duration:150ms] [--tabs-ease:cubic-bezier(0,0,0.2,1)] [--tabs-indicator-bg:var(--stroke-main-stronger)] [--tabs-indicator-display:block] [--tabs-indicator-height:1px] [--tabs-indicator-radius:0px] [--tabs-indicator-shadow:0_0_#0000] [--tabs-indicator-top:auto] [--tabs-list-bg:transparent] [--tabs-list-border:0px] [--tabs-list-bleed:0.375rem] [--tabs-list-gap:0.625rem] [--tabs-list-max-width:none] [--tabs-list-padding:0px] [--tabs-list-radius:0px] [--tabs-list-scroll-padding:0px] [--tabs-list-width:auto] [--tabs-outline-offset:-2px] [--tabs-ring-inset-x:0.125rem] [--tabs-ring-inset-y:0.25rem] [--tabs-ring-radius:var(--corner-4)] [--tabs-tab-active-outline:0px] [--tabs-tab-color:var(--text-main-weak)] [--tabs-tab-height:2.25rem] [--tabs-tab-hover-bg:transparent] [--tabs-tab-padding-x:0.125rem] [--tabs-tab-radius:0px] forced-colors:[--tabs-indicator-bg:Highlight] forced-colors:[--tabs-indicator-height:2px]"

const segmentedRoot =
  "[--tabs-duration:250ms] [--tabs-ease:cubic-bezier(0.22,1,0.36,1)] [--tabs-indicator-bg:var(--surface-main-surface-2)] [--tabs-indicator-display:block] [--tabs-indicator-height:initial] [--tabs-indicator-radius:var(--corner-6)] [--tabs-indicator-shadow:var(--shadow-part-layer-1),var(--shadow-part-border),var(--shadow-part-inset)] [--tabs-indicator-top:initial] [--tabs-list-bg:var(--surface-special-gray)] [--tabs-list-border:1px] [--tabs-list-bleed:0.875rem] [--tabs-list-gap:1px] [--tabs-list-max-width:calc(100%+var(--tabs-list-bleed))] [--tabs-list-padding:0.125rem] [--tabs-list-radius:var(--corner-8)] [--tabs-list-scroll-padding:0.1875rem] [--tabs-list-width:fit-content] [--tabs-outline-offset:0px] [--tabs-ring-inset-x:0px] [--tabs-ring-inset-y:0px] [--tabs-ring-radius:var(--corner-6)] [--tabs-tab-active-outline:2px] [--tabs-tab-color:var(--text-main-base)] [--tabs-tab-height:1.75rem] [--tabs-tab-hover-bg:var(--surface-hover-base)] [--tabs-tab-padding-x:0.5rem] [--tabs-tab-radius:var(--corner-6)] forced-colors:[--tabs-indicator-display:none]"

export interface TabsProps
  extends Omit<TabsPrimitive.Root.Props, "orientation"> {
  variant?: TabsVariant
  orientation?: never
}

function Tabs({ className, variant = "underline", ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-component="tabs"
      data-component-item="tabs"
      data-orientation="horizontal"
      data-variant={variant}
      className={cn(
        "flex flex-col",
        contextReset,
        variant === "segmented" ? segmentedRoot : underlineRoot,
        className
      )}
      {...(props as TabsPrimitive.Root.Props)}
    />
  )
}

function TabsList({
  className,
  children,
  variant: _variant,
  ...props
}: TabsPrimitive.List.Props & { variant?: "default" | "line" }) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="tabs-scroll-area"
      data-component-item="tabs-scroll-area"
      role="presentation"
      className={cn(
        "relative flex after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none -ms-(--tabs-list-bleed) w-(--tabs-list-width) max-w-(--tabs-list-max-width) rounded-(--tabs-list-radius) print:hidden",
        className
      )}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="tabs-viewport"
        data-component-item="scroll-area-viewport"
        className="min-h-0 flex-1 overflow-auto outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 scroll-px-[calc(var(--tabs-list-scroll-padding)+2rem)] [justify-content:inherit] overscroll-auto rounded-(--tabs-list-radius) mask-[linear-gradient(to_right,transparent,#000_var(--tabs-fade-start),#000_calc(100%-var(--tabs-fade-end)),transparent)] [--tabs-fade-end:min(var(--scroll-area-overflow-x-end,0px),2rem)] [--tabs-fade-start:min(var(--scroll-area-overflow-x-start,0px),2rem)] rtl:mask-[linear-gradient(to_left,transparent,#000_var(--tabs-fade-start),#000_calc(100%-var(--tabs-fade-end)),transparent)] base-ui-disable-scrollbar"
      >
        <TabsPrimitive.List
          data-slot="tabs-list"
          data-component-item="tabs-list"
          data-orientation="horizontal"
          className="relative isolate flex w-max min-w-full [justify-content:inherit] gap-(--tabs-list-gap) rounded-(--tabs-list-radius) bg-(--tabs-list-bg) p-(--tabs-list-padding) [print-color-adjust:exact] forced-colors:border-(length:--tabs-list-border)"
          {...props}
        >
          {children}
        </TabsPrimitive.List>
      </ScrollAreaPrimitive.Viewport>
    </ScrollAreaPrimitive.Root>
  )
}

const tabsTabClass =
  "relative z-1 flex h-(--tabs-tab-height) shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-(--tabs-tab-radius) px-(--tabs-tab-padding-x) py-1 text-14-bold whitespace-nowrap text-(--tabs-tab-color) transition-colors duration-(--tabs-duration) ease-(--tabs-ease) motion-reduce:transition-none forced-colors:bg-transparent not-data-active:not-data-disabled:hover:bg-(--tabs-tab-hover-bg) not-data-active:not-data-disabled:hover:text-text-main-base not-data-disabled:data-active:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 before:pointer-events-none before:absolute before:inset-x-(--tabs-ring-inset-x) before:inset-y-(--tabs-ring-inset-y) before:rounded-(--tabs-ring-radius) focus-visible:outline-hidden focus-visible:before:shadow-focus-ring forced-colors:focus-visible:outline-offset-(--tabs-outline-offset) forced-colors:data-active:before:border-(length:--tabs-tab-active-outline) forced-colors:data-active:before:border-[Highlight]"

function TabsTab({
  className,
  children,
  render,
  ...props
}: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      data-component-item={render ? undefined : "tabs-tab"}
      data-orientation="horizontal"
      render={render}
      className={cn(
        tabsTabClass,
        className
      )}
      {...props}
    >
      <span
        data-slot="tabs-tab-label"
        data-component-item="tabs-tab-label"
        className="px-1 [&>svg]:me-1.5 [&>svg]:mt-0.5 [&>svg]:inline-block [&>svg]:size-4 [&>svg]:align-top"
      >
        {children}
      </span>
    </TabsPrimitive.Tab>
  )
}

function TabsIndicator({
  className,
  ...props
}: TabsPrimitive.Indicator.Props) {
  return (
    <TabsPrimitive.Indicator
      data-slot="tabs-indicator"
      data-component-item="tabs-indicator"
      data-orientation="horizontal"
      renderBeforeHydration
      role="presentation"
      className={cn(
        "absolute top-(--tabs-indicator-top,var(--active-tab-top)) bottom-0 left-0 z-0 [display:var(--tabs-indicator-display)] h-(--tabs-indicator-height,var(--active-tab-height)) w-(--active-tab-width) translate-x-(--active-tab-left) rounded-(--tabs-indicator-radius) bg-(--tabs-indicator-bg) shadow-(--tabs-indicator-shadow) transition-[translate,width] duration-(--tabs-duration) ease-(--tabs-ease) [print-color-adjust:exact] motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-panel"
      data-component-item="tabs-panel"
      data-folium-flow=""
      data-orientation="horizontal"
      className={cn(
        "pt-4 text-(--alert-ink,var(--text-main-base)) outline-hidden not-in-[.folium]:text-14-regular focus-visible:rounded-box-4 focus-visible:shadow-focus-ring in-[.not-folium]:text-14-regular print:block! forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        className
      )}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  children,
  render,
  ...props
}: TabsPrimitive.Tab.Props) {
  return (
    <TabsTab
      data-slot="tabs-trigger"
      data-component-item={render ? undefined : "tabs-tab"}
      className={className}
      render={render}
      {...props}
    >
      {children}
    </TabsTab>
  )
}

function TabsContent({
  className,
  ...props
}: TabsPrimitive.Panel.Props) {
  return <TabsPanel data-slot="tabs-content" className={className} {...props} />
}

const TabsNamespace = Object.assign(Tabs, {
  Root: Tabs,
  Indicator: TabsIndicator,
  List: TabsList,
  Panel: TabsPanel,
  Tab: TabsTab,
})

export {
  TabsNamespace as Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTrigger,
}
