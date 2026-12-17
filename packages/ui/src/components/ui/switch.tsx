"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "@/lib/cn"

export type SwitchSize = "base" | "small"
export type SwitchFieldSide = "start" | "end"

const switchRootClass =
  "group/switch inline-flex h-5 w-7 shrink-0 cursor-default touch-manipulation items-start bg-transparent focus-visible:outline-hidden data-disabled:cursor-not-allowed data-disabled:opacity-50 group-data-[control-side=end]/switch-field:order-last"

const switchTrackCommonClass =
  "in-data-switch-field:mt-[round(0.15625rem,var(--dp,0.015625px))] in-data-switch-field:h-[round(0.9375rem,var(--dp,0.015625px))] in-data-switch-field:[--switch-thumb-max:0.8125rem] group-data-[control-side=start]/switch-field:group-data-[text-size=base]/switch-field:mt-[round(0.28125rem,var(--dp,0.015625px))] flex w-[round(1.75rem,var(--dp,0.015625px))] shrink-0 items-start rounded-3 bg-surface-main-surface-sunken-1 p-(--switch-inset) shadow-[var(--shadow-part-border-inverse),var(--shadow-part-layer-1)] transition-colors duration-150 ease-out [--switch-inset:round(up,calc(1px-0.01px),var(--dp,0.015625px))] [print-color-adjust:exact] motion-reduce:transition-none forced-colors:border forced-colors:p-0 group-data-checked/switch:bg-surface-brand-base forced-colors:group-data-checked/switch:bg-[Highlight] forced-colors:group-not-data-disabled/switch:group-hover/switch:group-data-checked/switch:bg-[Highlight] forced-colors:group-not-data-disabled/switch:[:where([class~='group/switch-field']):has(label:hover)_&]:group-data-checked/switch:bg-[Highlight] group-not-data-disabled/switch:group-hover/switch:bg-hover-base-strong-surface-main-surface-sunken-1 group-not-data-disabled/switch:group-hover/switch:group-data-checked/switch:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] group-not-data-disabled/switch:[:where([class~='group/switch-field']):has(label:hover)_&]:bg-hover-base-strong-surface-main-surface-sunken-1 group-not-data-disabled/switch:[:where([class~='group/switch-field']):has(label:hover)_&]:group-data-checked/switch:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] group-focus-visible/switch:shadow-focus-ring"

const switchThumbClass =
  "h-full w-(--switch-thumb-w) rounded-2 bg-text-main-on-color shadow-weak transition-[margin-inline-start,background-color] duration-150 ease-out [--switch-thumb-w:round(clamp(0.75rem,calc(var(--corner-2)*2+4px),var(--switch-thumb-max,1rem)),var(--dp,0.015625px))] data-checked:ms-[calc(100%-var(--switch-thumb-w))] data-checked:bg-text-main-on-brand data-checked:shadow-weak-no-inset motion-reduce:transition-none forced-colors:bg-[ButtonText] forced-colors:group-data-checked/switch:bg-[HighlightText]"

function SwitchThumb({
  className,
  ...props
}: SwitchPrimitive.Thumb.Props) {
  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      data-component-item="switch-thumb"
      className={cn(switchThumbClass, className)}
      {...props}
    />
  )
}

function Switch({
  className,
  children,
  size = "base",
  ...props
}: SwitchPrimitive.Root.Props & { size?: SwitchSize }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-component-item="switch"
      className={cn(switchRootClass, className)}
      {...props}
    >
      <span
        data-slot="switch-track"
        data-component-item="switch-track"
        style={{ ["--dp" as string]: "1px" }}
        className={cn(
          size === "base"
            ? "mt-[round(0.0625rem,var(--dp,0.015625px))] h-[round(1.125rem,var(--dp,0.015625px))]"
            : "mt-[round(0.15625rem,var(--dp,0.015625px))] h-[round(0.9375rem,var(--dp,0.015625px))] [--switch-thumb-max:0.8125rem]",
          switchTrackCommonClass
        )}
      >
        {children ?? <SwitchThumb />}
      </span>
    </SwitchPrimitive.Root>
  )
}

function SwitchField({
  className,
  side = "start",
  size = "small",
  disabled = false,
  children,
  ...props
}: FieldPrimitive.Root.Props & {
  side?: SwitchFieldSide
  size?: SwitchSize
}) {
  return (
    <FieldPrimitive.Root
      data-slot="switch-field"
      data-component-item="switch-field"
      data-switch-field=""
      data-control-side={side}
      data-text-size={size}
      disabled={disabled}
      render={<fieldset disabled={disabled} />}
      className={cn(
        "group/switch-field flex min-w-0 gap-2.5 data-disabled:cursor-not-allowed print:break-inside-avoid",
        side === "end" ? "items-center" : "items-start",
        className
      )}
      {...props}
    >
      {children}
    </FieldPrimitive.Root>
  )
}

function SwitchContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="switch-content"
      data-component-item="switch-content"
      className={cn(
        "flex min-w-0 flex-col gap-1 group-data-disabled/switch-field:opacity-50 group-data-[control-side=end]/switch-field:flex-1 group-data-[text-size=base]/switch-field:gap-0.5",
        className
      )}
      {...props}
    />
  )
}

function SwitchHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="switch-header"
      data-component-item="switch-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function SwitchLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="switch-label"
      data-component-item="switch-label"
      className={cn(
        "-ms-2.5 cursor-default ps-2.5 text-13-bold text-text-main-strong group-data-disabled/switch-field:cursor-not-allowed group-data-[control-side=end]/switch-field:ms-0 group-data-[control-side=end]/switch-field:ps-0 group-data-[text-size=base]/switch-field:text-15-regular",
        className
      )}
      {...props}
    />
  )
}

function SwitchHint({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="switch-hint"
      data-component-item="switch-hint"
      className={cn(
        "text-13-regular text-text-main-weak group-data-[text-size=base]/switch-field:text-14-regular",
        className
      )}
      {...props}
    />
  )
}

function SwitchDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="switch-description"
      data-component-item="switch-description"
      className={cn(
        "text-13-regular text-text-main-base group-data-[text-size=base]/switch-field:text-14-regular has-[>svg:first-child]:ps-5 [&>svg]:inline [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:align-[-0.1875rem] [&>svg]:text-icon-main-base [&>svg:first-child]:float-start [&>svg:first-child]:-ms-5 [&>svg:first-child]:me-1 [&>svg:first-child]:mt-0.5 [&_a]:text-[length:inherit] [&_a]:leading-[inherit] [&_a]:[font-weight:inherit] [&_a]:tracking-[inherit]",
        className
      )}
      {...props}
    />
  )
}

export {
  Switch,
  SwitchContent,
  SwitchDescription,
  SwitchField,
  SwitchHeader,
  SwitchHint,
  SwitchLabel,
  SwitchThumb,
}
