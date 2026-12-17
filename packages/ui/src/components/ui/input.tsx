"use client"

import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/cn"

function Input({ className, ...props }: InputPrimitive.Props) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-md border border-input bg-surface-raised px-2.5 py-1 text-body shadow-weak transition-[color,box-shadow,border-color] outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:shadow-weak-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
