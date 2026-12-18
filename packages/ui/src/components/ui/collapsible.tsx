"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cn } from "@/lib/cn"
import { useExpandTiming } from "@/components/ui/use-expand-timing"

export type CollapsibleIconRotation = 90 | -90 | 180

function Collapsible({
  className,
  ...props
}: CollapsiblePrimitive.Root.Props) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      data-component="collapsible"
      data-component-item="collapsible"
      className={className}
      {...props}
    />
  )
}

function CollapsibleTrigger({
  className,
  render,
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      data-component-item={render ? undefined : "collapsible-trigger"}
      className={className}
      render={render}
      {...props}
    />
  )
}

export interface CollapsibleIconProps extends React.ComponentProps<"span"> {
  rotation?: CollapsibleIconRotation
}

function rotationClasses(rotation: CollapsibleIconRotation) {
  if (rotation === 180) {
    return "[[data-panel-open]_&]:rotate-180 print:rotate-180!"
  }
  if (rotation === -90) {
    return "[[data-panel-open]_&]:-rotate-90 [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*))_&]:rotate-180 [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*))_&]:data-[panel-open]:rotate-90 print:rotate-90!"
  }
  return "[[data-panel-open]_&]:rotate-90 [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*))_&]:rotate-180 [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*))_&]:data-[panel-open]:rotate-90 print:rotate-90!"
}

function CollapsibleIcon({
  className,
  rotation = 90,
  children,
  ...props
}: CollapsibleIconProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="collapsible-icon"
      data-component-item="collapsible-icon"
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-[rotate] duration-150 ease-[cubic-bezier(0.165,0.84,0.44,1)] select-none motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0",
        rotationClasses(rotation),
        className
      )}
      {...props}
    >
      {children ?? (
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
        >
          <path
            d="M6 2.66666L10.8619 7.52857C11.1223 7.78892 11.1223 8.21103 10.8619 8.47138L6 13.3333"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </span>
  )
}

const collapsiblePanelClass =
  "h-[min(var(--collapsible-panel-height),var(--expand-cap,100dvh))] overflow-hidden transition-[height] duration-(--expand-duration,200ms) ease-[cubic-bezier(0.32,0.72,0,1)] *:transition-opacity *:duration-120 *:ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:h-0 data-ending-style:ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:*:opacity-0 data-ending-style:*:duration-(--expand-fade,100ms) data-ending-style:*:ease-[cubic-bezier(0.32,0,0.67,0)] data-starting-style:h-0 data-starting-style:*:opacity-0 motion-reduce:transition-none motion-reduce:*:transition-none [&[hidden]:not([hidden='until-found'])]:hidden print:block! print:h-auto! print:overflow-visible"

function CollapsiblePanel({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Panel>) {
  const panelRef = useExpandTiming<HTMLDivElement>(
    "--collapsible-panel-height",
    ref
  )
  return (
    <CollapsiblePrimitive.Panel
      ref={panelRef}
      data-slot="collapsible-panel"
      data-component-item="collapsible-panel"
      className={cn(collapsiblePanelClass, className)}
      {...props}
    />
  )
}

function CollapsibleContent({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Panel>) {
  const panelRef = useExpandTiming<HTMLDivElement>(
    "--collapsible-panel-height",
    ref
  )
  return (
    <CollapsiblePrimitive.Panel
      ref={panelRef}
      data-slot="collapsible-content"
      data-component-item="collapsible-panel"
      className={cn(collapsiblePanelClass, className)}
      {...props}
    />
  )
}

const CollapsibleNamespace = Object.assign(Collapsible, {
  Root: Collapsible,
  Icon: CollapsibleIcon,
  Panel: CollapsiblePanel,
  Trigger: CollapsibleTrigger,
})

export {
  CollapsibleNamespace as Collapsible,
  CollapsibleContent,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
}
