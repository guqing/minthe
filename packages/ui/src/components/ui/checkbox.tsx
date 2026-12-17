"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cn } from "@/lib/cn"

export type CheckboxFieldSide = "start" | "end"
export type CheckboxFieldSize = "small" | "base"
export type CheckboxSurface = 1 | 2
export type CheckboxFieldVariant = "card" | "default"

const checkboxRootClass =
  "relative flex size-3.75 shrink-0 cursor-default touch-manipulation items-center justify-center rounded-check p-px shadow-weak transition-colors duration-150 ease-out [print-color-adjust:exact] after:absolute after:-inset-1.25 after:content-[''] in-data-checkbox-field:mt-[0.15625rem] motion-reduce:transition-none bg-surface-main-surface-1 not-data-disabled:not-data-readonly:hover:bg-hover-base-strong-surface-main-surface-1 data-readonly:cursor-default focus-visible:shadow-weak-focus focus-visible:outline-hidden data-checked:bg-surface-brand-base data-checked:shadow-weak-brand data-indeterminate:bg-surface-brand-base data-indeterminate:shadow-weak-brand forced-colors:border forced-colors:data-checked:bg-[Highlight] forced-colors:not-data-disabled:not-data-readonly:data-checked:hover:bg-[Highlight] forced-colors:data-indeterminate:bg-[Highlight] forced-colors:not-data-disabled:not-data-readonly:data-indeterminate:hover:bg-[Highlight] not-data-disabled:not-data-readonly:data-checked:hover:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] not-data-disabled:not-data-readonly:data-indeterminate:hover:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] data-checked:focus-visible:shadow-focus-ring data-indeterminate:focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed not-in-data-[variant=card]:data-disabled:opacity-50 group-data-[control-side=end]/checkbox-field:order-last group-data-[control-side=end]/checkbox-field:mt-0 group-data-[control-side=start]/checkbox-field:group-data-[text-size=base]/checkbox-field:mt-[0.28125rem]"

const checkboxCardFieldClass =
  "relative rounded-box-6 bg-surface-main-surface-2 p-2 shadow-weak transition-[background-color,box-shadow] duration-150 ease-out [print-color-adjust:exact] motion-reduce:transition-none forced-colors:border not-has-[button[data-disabled]]:not-has-[button[data-readonly]]:not-has-data-checked:not-has-data-indeterminate:hover:bg-hover-base-surface-main-surface-2 has-data-checked:bg-surface-brand-weaker has-data-checked:shadow-weak-brand has-data-indeterminate:bg-surface-brand-weaker has-data-indeterminate:shadow-weak-brand not-has-[button[data-disabled]]:not-has-[button[data-readonly]]:has-data-checked:hover:bg-[color-mix(in_srgb,var(--surface-hover-base)_2%,var(--surface-brand-weaker))] not-has-[button[data-disabled]]:not-has-[button[data-readonly]]:has-data-indeterminate:hover:bg-[color-mix(in_srgb,var(--surface-hover-base)_2%,var(--surface-brand-weaker))] has-[[role=checkbox]:focus-visible]:shadow-weak-focus has-[button[data-disabled]]:opacity-50"

const checkboxLabelClass =
  "-ms-2 cursor-default ps-2 text-13-bold text-text-main-strong [:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:cursor-not-allowed [:where([class~='group/checkbox-field']):has(button[data-readonly])_&]:cursor-default in-data-[variant=card]:static in-data-[variant=card]:after:absolute in-data-[variant=card]:after:inset-0 in-data-[variant=card]:after:cursor-default in-data-[variant=card]:after:content-[''] in-data-[variant=card]:[:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:after:cursor-not-allowed in-data-[variant=card]:[:where([class~='group/checkbox-field']):has(button[data-readonly])_&]:after:cursor-default group-data-[control-side=end]/checkbox-field:static group-data-[control-side=end]/checkbox-field:after:absolute group-data-[control-side=end]/checkbox-field:after:inset-0 group-data-[control-side=end]/checkbox-field:after:cursor-default group-data-[control-side=end]/checkbox-field:after:content-[''] group-data-[control-side=end]/checkbox-field:[:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:after:cursor-not-allowed group-data-[control-side=end]/checkbox-field:[:where([class~='group/checkbox-field']):has(button[data-readonly])_&]:after:cursor-default group-data-[text-size=base]/checkbox-field:text-15-regular"

const checkboxDescriptionClass =
  "text-13-regular text-text-main-base group-data-[text-size=base]/checkbox-field:text-14-regular has-[>svg:first-child]:ps-5 [&>svg]:inline [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:align-[-0.1875rem] [&>svg]:text-icon-main-base [&>svg:first-child]:float-start [&>svg:first-child]:-ms-5 [&>svg:first-child]:me-1 [&>svg:first-child]:mt-0.5 [&_a]:text-[length:inherit] [&_a]:leading-[inherit] [&_a]:[font-weight:inherit] [&_a]:[letter-spacing:inherit]"

function Checkbox({
  className,
  children,
  surface = 1,
  ...props
}: CheckboxPrimitive.Root.Props & { surface?: CheckboxSurface }) {
  return (
    <CheckboxPrimitive.Root
      nativeButton
      render={<button type="button" />}
      data-slot="checkbox"
      data-component-item="checkbox"
      data-surface={surface}
      className={cn(checkboxRootClass, className)}
      {...props}
    >
      {children ?? <CheckboxIndicator />}
    </CheckboxPrimitive.Root>
  )
}

function CheckboxIndicator({
  className,
  children,
  ...props
}: CheckboxPrimitive.Indicator.Props) {
  return (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      data-component-item="checkbox-indicator"
      className={cn(
        "flex size-full items-center justify-center text-text-main-on-brand forced-colors:text-[HighlightText]",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <svg
            aria-hidden="true"
            className="shrink-0 in-data-indeterminate:hidden print:size-3.75"
            data-component-item="checkbox-indicator-icon"
            fill="none"
            height="14"
            viewBox="0 0 13 14"
            width="13"
          >
            <path
              d="M2.70831 8.09367L4.98331 10.4999L10.2916 4.08325"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            aria-hidden="true"
            className="size-4 shrink-0 not-in-data-indeterminate:hidden print:size-3.75"
            data-component-item="checkbox-indicator-icon"
            fill="none"
            height="16"
            viewBox="0 0 16 16"
            width="16"
          >
            <path
              d="M4.5 8H11.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </svg>
        </>
      )}
    </CheckboxPrimitive.Indicator>
  )
}

function CheckboxField({
  className,
  variant = "default",
  side = "start",
  size = "small",
  disabled = false,
  children,
  ...props
}: FieldPrimitive.Root.Props & {
  variant?: CheckboxFieldVariant
  side?: CheckboxFieldSide
  size?: CheckboxFieldSize
}) {
  return (
    <FieldPrimitive.Root
      data-slot="checkbox-field"
      data-component-item="checkbox-field"
      data-checkbox-field=""
      data-variant={variant}
      data-control-side={side}
      data-text-size={size}
      disabled={disabled}
      render={<fieldset disabled={disabled} />}
      className={cn(
        "group/checkbox-field flex min-w-0 gap-2 has-[button[data-disabled]]:cursor-not-allowed print:break-inside-avoid",
        variant === "card"
          ? cn("items-start gap-2", checkboxCardFieldClass)
          : side === "end"
            ? "relative items-center"
            : "items-start gap-2",
        className
      )}
      {...props}
    >
      {children}
    </FieldPrimitive.Root>
  )
}

function CheckboxContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="checkbox-content"
      data-component-item="checkbox-content"
      className={cn(
        "flex min-w-0 flex-col gap-1 not-in-data-[variant=card]:[:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:opacity-50 group-data-[control-side=end]/checkbox-field:flex-1 group-data-[text-size=base]/checkbox-field:gap-0.5 [&_:is(a,button,input,select,textarea)]:relative",
        className
      )}
      {...props}
    />
  )
}

function CheckboxHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="checkbox-header"
      data-component-item="checkbox-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function CheckboxLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="checkbox-label"
      data-component-item="checkbox-label"
      className={cn(checkboxLabelClass, className)}
      {...props}
    />
  )
}

function CheckboxHint({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="checkbox-hint"
      data-component-item="checkbox-hint"
      className={cn(
        "text-13-regular text-text-main-weak group-data-[text-size=base]/checkbox-field:text-14-regular",
        className
      )}
      {...props}
    />
  )
}

function CheckboxDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props) {
  return (
    <FieldPrimitive.Description
      data-slot="checkbox-description"
      data-component-item="checkbox-description"
      className={cn(checkboxDescriptionClass, className)}
      {...props}
    />
  )
}

const CheckboxNamespace = Object.assign(Checkbox, {
  Root: Checkbox,
  Content: CheckboxContent,
  Description: CheckboxDescription,
  Field: CheckboxField,
  Header: CheckboxHeader,
  Hint: CheckboxHint,
  Indicator: CheckboxIndicator,
  Label: CheckboxLabel,
})

export {
  CheckboxNamespace as Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxHint,
  CheckboxIndicator,
  CheckboxLabel,
}
