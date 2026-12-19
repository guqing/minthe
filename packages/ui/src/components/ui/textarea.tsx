"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cn } from "@/lib/cn"
import {
  FieldDescriptionPart,
  FieldErrorPart,
  FieldInvalidProvider,
  SquareInfo,
  fieldHeaderClass,
  fieldLabelClass,
  fieldOptionalClass,
  fieldRootClass,
} from "@/lib/field-parts"

export type TextareaSurface = 1 | 2

function TextareaRoot({
  className,
  disabled = false,
  invalid,
  children,
  ...props
}: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="textarea-root"
      data-component-item="textarea"
      data-textarea-field=""
      disabled={disabled}
      invalid={invalid}
      render={<fieldset disabled={disabled} />}
      className={cn(fieldRootClass, className)}
      {...props}
    >
      <FieldInvalidProvider invalid={invalid}>{children}</FieldInvalidProvider>
    </FieldPrimitive.Root>
  )
}

function TextareaHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="textarea-header"
      data-component-item="textarea-header"
      className={cn(fieldHeaderClass, className)}
      {...props}
    />
  )
}

function TextareaLabel({ className, ...props }: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="textarea-label"
      data-component-item="textarea-label"
      className={cn(fieldLabelClass, className)}
      {...props}
    />
  )
}

function TextareaOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="textarea-optional"
      data-component-item="textarea-optional"
      className={cn(fieldOptionalClass, className)}
      {...props}
    />
  )
}

function TextareaGroup({
  className,
  surface = 1,
  ...props
}: React.ComponentProps<"div"> & { surface?: TextareaSurface }) {
  return (
    <div
      data-slot="textarea-group"
      data-component-item="textarea-group"
      data-surface={surface}
      className={cn(
        "relative flex w-full rounded-box-6 [print-color-adjust:exact] forced-colors:border forced-colors:group-data-disabled/field:border-[GrayText] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-6 after:shadow-weak group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 group-not-data-invalid/field:group-data-focused/field:after:shadow-weak-focus group-not-data-disabled/field:group-data-invalid/field:after:shadow-weak-destructive forced-colors:group-not-data-disabled/field:group-data-invalid/field:border-2",
        surface === 2
          ? "bg-surface-main-surface-2 group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-2 group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-2"
          : "bg-surface-main-surface-1 group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-1 group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1",
        className
      )}
      {...props}
    />
  )
}

type TextareaControlProps = Omit<
  FieldPrimitive.Control.Props,
  "children" | "rows"
> & {
  minRows?: number
  maxRows?: number
  autosize?: boolean
}

function TextareaControl({
  className,
  minRows = 3,
  maxRows,
  autosize = false,
  style,
  ...props
}: TextareaControlProps) {
  const minHeight = `calc(${minRows}lh + 2 * var(--textarea-padding-block, 0px))`
  const maxHeight =
    maxRows === undefined
      ? undefined
      : `calc(${maxRows}lh + 2 * var(--textarea-padding-block, 0px))`

  return (
    <FieldPrimitive.Control
      render={<textarea rows={minRows} />}
      data-slot="textarea-control"
      data-component-item="textarea-control"
      className={cn(
        "scroll-area-scrollbar w-full min-w-0 resize-none scroll-py-(--textarea-padding-block) border-0 bg-transparent px-2 py-(--textarea-padding-block) text-14-regular text-text-main-strong outline-hidden [--textarea-padding-block:--spacing(1.5)] placeholder:text-text-main-weak focus:ring-0 data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 print:max-h-none! forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 scrollbar-gutter-stable",
        autosize && "field-sizing-content",
        className
      )}
      style={{
        ...(autosize
          ? {
              minHeight,
              ...(maxHeight ? { maxHeight } : {}),
            }
          : {}),
        ...style,
      }}
      {...(props as FieldPrimitive.Control.Props)}
    />
  )
}

function TextareaDescription({
  icon = <SquareInfo />,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <FieldDescriptionPart
      part="textarea"
      icon={icon}
      className={className}
      {...props}
    >
      {children}
    </FieldDescriptionPart>
  )
}

function TextareaError({
  icon = <SquareInfo />,
  className,
  children,
  match,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  icon?: React.ReactNode
  match?: boolean | keyof ValidityState
  children?: React.ReactNode
}) {
  return (
    <FieldErrorPart
      part="textarea"
      icon={icon}
      match={match}
      className={className}
      {...props}
    >
      {children}
    </FieldErrorPart>
  )
}

const TextareaNamespace = Object.assign(Textarea, {
  Root: TextareaRoot,
  Control: TextareaControl,
  Description: TextareaDescription,
  Error: TextareaError,
  Group: TextareaGroup,
  Header: TextareaHeader,
  Label: TextareaLabel,
  Optional: TextareaOptional,
})

export {
  TextareaNamespace as Textarea,
  TextareaControl,
  TextareaDescription,
  TextareaError,
  TextareaGroup,
  TextareaHeader,
  TextareaLabel,
  TextareaOptional,
  TextareaRoot,
}

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-surface-raised px-2.5 py-2 text-body shadow-weak transition-[color,box-shadow,border-color] outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:shadow-weak-destructive",
        className
      )}
      {...props}
    />
  )
}
