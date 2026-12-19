"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Input as InputPrimitive } from "@base-ui/react/input"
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

export type InputAlign = "start" | "end"
export type InputFont = "body" | "code"
export type InputSize = "base" | "small"
export type InputSurface = 1 | 2
export type InputAddonSide = "start" | "end"

export interface InputProps extends InputPrimitive.Props {
  align?: InputAlign
  font?: InputFont
}

function Input({
  className,
  align = "start",
  font = "body",
  ...props
}: InputProps) {
  return (
    <InputPrimitive
      data-slot="input"
      data-align={align}
      data-font={font}
      className={cn(
        "h-8 w-full min-w-0 rounded-md border border-input bg-surface-raised px-2.5 py-1 text-body shadow-weak transition-[color,box-shadow,border-color] outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:shadow-weak-destructive",
        align === "end" && "text-right tabular-nums",
        font === "code" && "font-mono text-code-sm",
        className
      )}
      {...props}
    />
  )
}

const InputContext = React.createContext<{
  inputRef: React.MutableRefObject<HTMLInputElement | null>
} | null>(null)

function InputRoot({
  className,
  disabled = false,
  invalid,
  children,
  ...props
}: FieldPrimitive.Root.Props) {
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  return (
    <FieldPrimitive.Root
      data-slot="input-root"
      data-component-item="input"
      data-input-field=""
      disabled={disabled}
      invalid={invalid}
      render={<fieldset disabled={disabled} />}
      className={cn(fieldRootClass, className)}
      {...props}
    >
      <InputContext.Provider value={{ inputRef }}>
        <FieldInvalidProvider invalid={invalid}>{children}</FieldInvalidProvider>
      </InputContext.Provider>
    </FieldPrimitive.Root>
  )
}

function InputHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-header"
      data-component-item="input-header"
      className={cn(fieldHeaderClass, className)}
      {...props}
    />
  )
}

function InputLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props) {
  return (
    <FieldPrimitive.Label
      data-slot="input-label"
      data-component-item="input-label"
      className={cn(fieldLabelClass, className)}
      {...props}
    />
  )
}

function InputOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-optional"
      data-component-item="input-optional"
      className={cn(fieldOptionalClass, className)}
      {...props}
    />
  )
}

const inputGroupBaseClass =
  "relative flex w-full items-center rounded-6 [print-color-adjust:exact] forced-colors:border forced-colors:group-data-disabled/field:border-[GrayText] after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 group-not-data-invalid/field:group-data-focused/field:after:shadow-weak-focus group-not-data-disabled/field:group-data-invalid/field:after:shadow-weak-destructive forced-colors:group-not-data-disabled/field:group-data-invalid/field:border-2"

function InputGroup({
  className,
  size = "base",
  surface = 1,
  ...props
}: React.ComponentProps<"div"> & {
  size?: InputSize
  surface?: InputSurface
}) {
  return (
    <div
      data-slot="input-group"
      data-component-item="input-group"
      data-size={size}
      data-surface={surface}
      className={cn(
        inputGroupBaseClass,
        surface === 2
          ? "bg-surface-main-surface-2 group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-2 group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-2"
          : "bg-surface-main-surface-1 group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-1 group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1",
        className
      )}
      {...props}
    />
  )
}

function InputControl({
  className,
  ref,
  ...props
}: FieldPrimitive.Control.Props) {
  const context = React.useContext(InputContext)
  return (
    <FieldPrimitive.Control
      ref={(node) => {
        context && (context.inputRef.current = node as HTMLInputElement | null)
        const inputNode = node as HTMLInputElement | null
        if (typeof ref === "function") ref(inputNode)
        else if (ref) ref.current = inputNode
      }}
      data-slot="input-control"
      data-component-item="input-control"
      className={cn(
        "w-full min-w-0 flex-1 border-0 autofill-reset bg-transparent py-1.5 ps-2 pe-1.5 text-14-regular text-text-main-strong outline-hidden placeholder:text-text-main-weak autofill:bg-clip-text focus:ring-0 in-data-[size=small]:py-1 in-[[data-size]:has(>[data-input-addon=end])]:pe-2 data-com-onepassword-filled:bg-clip-text data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&::-webkit-search-cancel-button]:appearance-none",
        className
      )}
      {...props}
    />
  )
}

function focusInput(
  event: React.MouseEvent<HTMLElement>,
  context: { inputRef: React.MutableRefObject<HTMLInputElement | null> } | null
) {
  const target = event.target as HTMLElement
  if (target.closest("button, a, input, textarea, select")) return
  event.preventDefault()
  context?.inputRef.current?.focus()
}

function InputAddon({
  className,
  side,
  ...props
}: React.ComponentProps<"div"> & {
  side: InputAddonSide
}) {
  const context = React.useContext(InputContext)
  return (
    <div
      data-slot="input-addon"
      data-component-item="input-addon"
      data-input-addon={side}
      style={{ ["--dp" as string]: "1px", ...(props.style ?? {}) }}
      onMouseDown={(event) => {
        focusInput(event, context)
        props.onMouseDown?.(event)
      }}
      className={cn(
        "relative my-(--inset-hairline) flex cursor-text items-center gap-1 self-stretch bg-surface-main-surface-0 text-14-regular text-text-main-base [--inset-hairline:max(var(--dp,0px),round(var(--hairline,0.5px),var(--dp,0.015625px)))] [print-color-adjust:exact] [unicode-bidi:plaintext] [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weak after:absolute after:inset-y-0 after:w-(--inset-hairline) after:bg-stroke-main-base forced-colors:after:bg-[CanvasText] px-2 group-data-disabled/field:cursor-not-allowed",
        side === "start"
          ? "ms-(--inset-hairline) rounded-s-[calc(var(--corner-6)-var(--inset-hairline))] after:end-0"
          : "me-(--inset-hairline) rounded-e-[calc(var(--corner-6)-var(--inset-hairline))] after:start-0",
        className
      )}
      {...props}
    />
  )
}

function InputSuffix({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = React.useContext(InputContext)
  return (
    <div
      data-slot="input-suffix"
      data-component-item="input-suffix"
      onMouseDown={(event) => {
        focusInput(event, context)
        props.onMouseDown?.(event)
      }}
      className={cn(
        "flex cursor-text items-center gap-1 self-stretch ps-1 pe-1.5 text-icon-main-weak [&_svg]:size-4 [&_svg]:shrink-0 group-data-disabled/field:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function InputAction({
  className,
  type = "button",
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="input-action"
      data-component-item="input-action"
      type={type}
      className={cn(
        "relative -m-1 inline-flex shrink-0 cursor-default touch-manipulation items-center justify-center p-1 before:pointer-events-none before:absolute before:inset-1 before:rounded-2 focus-visible:outline-hidden focus-visible:before:shadow-focus-ring group-data-disabled/field:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function InputShortcut({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = React.useContext(InputContext)
  return (
    <div
      data-slot="input-shortcut"
      data-component-item="input-shortcut"
      aria-hidden="true"
      onMouseDown={(event) => {
        focusInput(event, context)
        props.onMouseDown?.(event)
      }}
      className={cn(
        "flex cursor-text items-center self-stretch ps-1 pe-1.5 text-14-regular *:pointer-events-none touch:hidden group-data-disabled/field:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function InputDescription({
  part = "input",
  icon = <SquareInfo />,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & {
  icon?: React.ReactNode
}) {
  return (
    <FieldDescriptionPart
      part={part}
      icon={icon}
      className={className}
      {...props}
    >
      {children}
    </FieldDescriptionPart>
  )
}

function InputError({
  part = "input",
  icon = <SquareInfo />,
  className,
  children,
  match,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  part?: string
  icon?: React.ReactNode
  match?: boolean | keyof ValidityState
  children?: React.ReactNode
}) {
  return (
    <FieldErrorPart
      part={part}
      icon={icon}
      match={match}
      className={className}
      {...props}
    >
      {children}
    </FieldErrorPart>
  )
}

const InputNamespace = Object.assign(Input, {
  Root: InputRoot,
  Addon: InputAddon,
  Action: InputAction,
  Control: InputControl,
  Description: InputDescription,
  Error: InputError,
  Group: InputGroup,
  Header: InputHeader,
  Label: InputLabel,
  Optional: InputOptional,
  Shortcut: InputShortcut,
  Suffix: InputSuffix,
})

export {
  InputNamespace as Input,
  InputAction,
  InputAddon,
  InputControl,
  InputDescription,
  InputError,
  InputGroup,
  InputHeader,
  InputLabel,
  InputOptional,
  InputRoot,
  InputShortcut,
  InputSuffix,
}
