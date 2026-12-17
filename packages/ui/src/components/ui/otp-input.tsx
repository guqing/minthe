"use client"

import * as React from "react"
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field"
import { cn } from "@/lib/cn"

type OTPInputProps = OTPFieldPrimitive.Root.Props

function OTPInput({ className, children, length, ...props }: OTPInputProps) {
  return (
    <OTPFieldPrimitive.Root
      data-slot="otp-input"
      data-component="otp-input"
      length={length}
      className={cn("flex w-full items-center gap-1.5", className)}
      {...props}
    >
      {children ??
        Array.from({ length }, (_, index) => (
          <OTPInputSlot
            key={index}
            aria-label={
              index === 0
                ? undefined
                : `Character ${index + 1} of ${length}`
            }
          />
        ))}
    </OTPFieldPrimitive.Root>
  )
}

function OTPInputSlot({
  className,
  ...props
}: OTPFieldPrimitive.Input.Props) {
  return (
    <OTPFieldPrimitive.Input
      data-slot="otp-input-slot"
      className={cn(
        "size-9 shrink-0 rounded-md border border-input bg-surface-raised text-center text-body tabular-nums text-foreground shadow-weak transition-[color,box-shadow,border-color] outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:shadow-weak-destructive",
        "data-filled:border-stroke-strong",
        className
      )}
      {...props}
    />
  )
}

function OTPInputSeparator({
  className,
  ...props
}: OTPFieldPrimitive.Separator.Props) {
  return (
    <OTPFieldPrimitive.Separator
      data-slot="otp-input-separator"
      orientation="vertical"
      className={cn("mx-0.5 h-4 w-px shrink-0 bg-border", className)}
      {...props}
    />
  )
}

export { OTPInput, OTPInputSeparator, OTPInputSlot }
