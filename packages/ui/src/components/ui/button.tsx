"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/cn"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent bg-clip-padding text-label outline-none select-none transition-[background-color,box-shadow,color] focus-visible:ring-0 focus-visible:shadow-focus-ring disabled:pointer-events-none disabled:opacity-50 data-disabled:opacity-50 data-loading:cursor-wait [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-weak hover:bg-primary-hover",
        brand:
          "bg-brand text-brand-foreground shadow-weak-brand hover:bg-brand/90",
        secondary:
          "bg-secondary text-secondary-foreground shadow-weak hover:bg-secondary-hover",
        tertiary: "bg-transparent text-foreground hover:bg-accent",
        ghost:
          "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive shadow-weak-destructive hover:bg-destructive/20",
      },
      size: {
        base: "h-8 px-2.5",
        small: "h-7 px-2 text-meta",
      },
      shape: {
        default: "",
        square: "aspect-square px-0",
      },
    },
    defaultVariants: {
      shape: "default",
    },
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
export type ButtonVariant = NonNullable<ButtonVariants["variant"]>
export type ButtonSize = NonNullable<ButtonVariants["size"]>
export type ButtonShape = NonNullable<ButtonVariants["shape"]>

export interface ButtonProps extends ButtonPrimitive.Props {
  variant: ButtonVariant
  size: ButtonSize
  shape?: ButtonShape
  loading?: boolean
}

function Button({
  className,
  variant,
  size,
  shape = "default",
  loading = false,
  disabled,
  onClick,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-component="button"
      data-loading={loading ? "" : undefined}
      aria-busy={loading || undefined}
      disabled={loading ? false : disabled}
      focusableWhenDisabled={loading ? true : focusableWhenDisabled}
      onClick={(event) => {
        if (loading) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
    >
      {loading ? (
        <Loader2 className="animate-spin" aria-hidden="true" />
      ) : null}
      {children}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
