"use client"

import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/cn"

export type InputAlign = "start" | "end"
export type InputFont = "body" | "code"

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

export { Input }
