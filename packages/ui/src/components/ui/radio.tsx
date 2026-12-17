"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "@/lib/cn"

export type RadioFieldSide = "start" | "end"
export type RadioOptionSide = "start" | "end"
export type RadioOptionSize = "small" | "base"
export type RadioOptionVariant = "default" | "card"

type RadioOptionContextValue = {
  id: string
  radioId?: string
  setRadioId: (id: string) => void
  labelId: string
  descriptionId: string
  disabled?: boolean
  side: RadioOptionSide
  size: RadioOptionSize
  variant: RadioOptionVariant
}

const RadioOptionContext = React.createContext<RadioOptionContextValue | null>(
  null
)

const radioRootClass =
  "relative flex size-(--radio-size) shrink-0 cursor-default touch-manipulation items-center justify-center rounded-full bg-surface-main-surface-1 p-[round(1px,var(--dp,0.015625px))] shadow-weak transition-colors duration-150 ease-out [--radio-size:round(0.9375rem,var(--dp,0.015625px))] [print-color-adjust:exact] after:absolute after:-inset-1.25 after:rounded-full after:content-[''] in-data-radio-field:mt-[0.15625rem] motion-reduce:transition-none not-data-disabled:hover:bg-hover-base-strong-surface-main-surface-1 focus-visible:shadow-weak-focus focus-visible:outline-hidden data-checked:bg-surface-brand-base data-checked:shadow-weak-brand forced-colors:border forced-colors:data-checked:bg-[Highlight] forced-colors:not-data-disabled:data-checked:hover:bg-[Highlight] not-data-disabled:data-checked:hover:bg-[color-mix(in_srgb,var(--surface-hover-inverse)_32%,var(--surface-brand-base))] data-checked:focus-visible:shadow-focus-ring data-disabled:cursor-not-allowed not-in-data-[variant=card]:data-disabled:opacity-50 group-data-[control-side=end]/option:order-last group-data-[control-side=end]/option:mt-0 group-data-[control-side=start]/option:group-data-[text-size=base]/option:mt-[0.28125rem]"

const radioIndicatorClass =
  "relative size-[calc(var(--radio-size)-2*round(0.1875rem,var(--dp,0.015625px)))] rounded-full before:absolute before:inset-0 before:m-auto before:size-[calc(100%-2*round(1px,var(--dp,0.015625px)))] before:rounded-full before:bg-text-main-on-brand before:content-[''] forced-colors:before:bg-[HighlightText]"

const radioOptionCardClass =
  "relative rounded-box-6 bg-surface-main-surface-2 p-2 shadow-weak transition-[background-color,box-shadow] duration-150 ease-out [print-color-adjust:exact] motion-reduce:transition-none forced-colors:border not-has-[button[data-disabled]]:not-has-data-checked:hover:bg-hover-base-surface-main-surface-2 has-data-checked:bg-surface-brand-weaker has-data-checked:shadow-weak-brand not-has-[button[data-disabled]]:has-data-checked:hover:bg-[color-mix(in_srgb,var(--surface-hover-base)_2%,var(--surface-brand-weaker))] has-[[role=radio]:focus-visible]:shadow-weak-focus has-[button[data-disabled]]:opacity-50"

const radioLabelClass =
  "-ms-2.5 cursor-default ps-2.5 text-13-bold text-text-main-strong group-data-disabled/radio-field:cursor-not-allowed [:where([class~='group/option']):has(button[data-disabled])_&]:cursor-not-allowed in-data-[variant=card]:static in-data-[variant=card]:after:absolute in-data-[variant=card]:after:inset-0 in-data-[variant=card]:after:cursor-default in-data-[variant=card]:after:content-[''] in-data-[variant=card]:group-data-disabled/radio-field:after:cursor-not-allowed in-data-[variant=card]:[:where([class~='group/option']):has(button[data-disabled])_&]:after:cursor-not-allowed group-data-[control-side=end]/option:static group-data-[control-side=end]/option:after:absolute group-data-[control-side=end]/option:after:inset-0 group-data-[control-side=end]/option:after:cursor-default group-data-[control-side=end]/option:after:content-[''] group-data-[control-side=end]/option:group-data-disabled/radio-field:after:cursor-not-allowed group-data-[control-side=end]/option:[:where([class~='group/option']):has(button[data-disabled])_&]:after:cursor-not-allowed group-data-[text-size=base]/option:text-15-regular"

const radioDescriptionClass =
  "text-13-regular text-text-main-base group-data-[text-size=base]/option:text-14-regular has-[>svg:first-child]:ps-5 [&>svg]:inline [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:align-[-0.1875rem] [&>svg]:text-icon-main-base [&>svg:first-child]:float-start [&>svg:first-child]:-ms-5 [&>svg:first-child]:me-1 [&>svg:first-child]:mt-0.5 [&_a]:text-[length:inherit] [&_a]:leading-[inherit] [&_a]:[font-weight:inherit] [&_a]:tracking-[inherit]"

function RadioField({
  className,
  disabled = false,
  children,
  ...props
}: FieldPrimitive.Root.Props) {
  return (
    <FieldPrimitive.Root
      data-slot="radio-field"
      data-component-item="radio-field"
      data-radio-field=""
      disabled={disabled}
      className={cn(
        "group/radio-field flex min-w-0 flex-col gap-2 data-disabled:cursor-not-allowed print:break-inside-avoid",
        className
      )}
      {...props}
    >
      {children}
    </FieldPrimitive.Root>
  )
}

function RadioGroup({
  className,
  ...props
}: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      data-component-item="radio-group"
      className={cn(
        "flex min-w-0 flex-col gap-2.25 in-data-radio-field:gap-2",
        className
      )}
      {...props}
    />
  )
}

function RadioLegend({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="radio-legend"
      data-component-item="radio-legend"
      className={cn(
        "text-13-bold text-text-main-strong group-data-disabled/radio-field:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function RadioOption({
  className,
  variant = "default",
  side = "start",
  size = "small",
  disabled,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: RadioOptionVariant
  side?: RadioOptionSide
  size?: RadioOptionSize
  disabled?: boolean
}) {
  const generatedId = React.useId()
  const [radioId, setRadioId] = React.useState<string | undefined>(undefined)
  const contextValue = React.useMemo<RadioOptionContextValue>(
    () => ({
      id: generatedId,
      radioId,
      setRadioId,
      labelId: `${generatedId}-label`,
      descriptionId: `${generatedId}-description`,
      disabled,
      side,
      size,
      variant,
    }),
    [generatedId, radioId, disabled, side, size, variant]
  )

  return (
    <RadioOptionContext.Provider value={contextValue}>
      <div
        data-slot="radio-option"
        data-component-item="radio-option"
        data-variant={variant}
        data-control-side={side}
        data-text-size={size}
        className={cn(
          "group/option flex min-w-0 gap-2.5 has-[button[data-disabled]]:cursor-not-allowed",
          variant === "card"
            ? cn(
                "items-start",
                radioOptionCardClass
              )
            : side === "end"
              ? "relative items-center"
              : "items-start",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </RadioOptionContext.Provider>
  )
}

function Radio({
  className,
  id,
  disabled,
  style,
  ...props
}: RadioPrimitive.Root.Props) {
  const option = React.useContext(RadioOptionContext)
  return (
    <RadioPrimitive.Root
      nativeButton
      render={<button type="button" />}
      ref={(node) => {
        if (node?.id && option && option.radioId !== node.id) {
          option.setRadioId(node.id)
        }
      }}
      data-slot="radio"
      data-component-item="radio"
      id={id ?? option?.id}
      disabled={disabled ?? option?.disabled}
      style={{ ["--dp" as string]: "1px", ...style }}
      className={cn(radioRootClass, className)}
      {...(option
        ? {
            "aria-labelledby": option.labelId,
            "aria-describedby": option.descriptionId,
          }
        : {})}
      {...props}
    />
  )
}

function RadioIndicator({
  className,
  ...props
}: RadioPrimitive.Indicator.Props) {
  return (
    <RadioPrimitive.Indicator
      data-slot="radio-indicator"
      data-component-item="radio-indicator"
      className={cn(radioIndicatorClass, className)}
      {...props}
    />
  )
}

function RadioContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="radio-content"
      data-component-item="radio-content"
      className={cn(
        "flex min-w-0 flex-col gap-1 not-in-data-[variant=card]:group-data-disabled/radio-field:opacity-50 not-in-data-[variant=card]:[:where([class~='group/option']):has(button[data-disabled])_&]:opacity-50 group-data-[control-side=end]/option:flex-1 group-data-[text-size=base]/option:gap-0.5 [&_:is(a,button,input,select,textarea)]:relative",
        className
      )}
      {...props}
    />
  )
}

function RadioHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="radio-header"
      data-component-item="radio-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function RadioLabel({
  className,
  htmlFor,
  id,
  onClick,
  ...props
}: React.ComponentProps<"label">) {
  const option = React.useContext(RadioOptionContext)
  return (
    <label
      data-slot="radio-label"
      data-component-item="radio-label"
      htmlFor={htmlFor ?? option?.radioId ?? option?.id}
      id={id ?? option?.labelId}
      className={cn(radioLabelClass, className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const optionElement = event.currentTarget.closest(
          '[data-component-item="radio-option"]'
        )
        const radio = optionElement?.querySelector(
          '[role="radio"]'
        ) as HTMLElement | null
        if (!radio || radio.hasAttribute("data-disabled")) return
        event.preventDefault()
        radio.click()
      }}
      {...props}
    />
  )
}

function RadioHint({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="radio-hint"
      data-component-item="radio-hint"
      className={cn(
        "text-13-regular text-text-main-weak group-data-[text-size=base]/option:text-14-regular",
        className
      )}
      {...props}
    />
  )
}

function RadioDescription({
  className,
  id,
  ...props
}: React.ComponentProps<"p">) {
  const option = React.useContext(RadioOptionContext)
  return (
    <p
      data-slot="radio-description"
      data-component-item="radio-description"
      id={id ?? option?.descriptionId}
      className={cn(radioDescriptionClass, className)}
      {...props}
    />
  )
}

function RadioGroupItem(props: RadioPrimitive.Root.Props) {
  return (
    <Radio {...props}>
      <RadioIndicator />
    </Radio>
  )
}

const RadioNamespace = Object.assign(Radio, {
  Root: Radio,
  Content: RadioContent,
  Description: RadioDescription,
  Field: RadioField,
  Group: RadioGroup,
  Header: RadioHeader,
  Hint: RadioHint,
  Indicator: RadioIndicator,
  Label: RadioLabel,
  Legend: RadioLegend,
  Option: RadioOption,
})

export {
  RadioNamespace as Radio,
  RadioContent,
  RadioDescription,
  RadioField,
  RadioGroup,
  RadioHeader,
  RadioHint,
  RadioIndicator,
  RadioLabel,
  RadioLegend,
  RadioOption,
  RadioGroupItem,
}
