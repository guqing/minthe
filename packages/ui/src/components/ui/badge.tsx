import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent px-1.5 text-meta whitespace-nowrap [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-weak",
        outline: "border-border text-foreground",
        ghost: "text-muted-foreground",
        destructive:
          "border-destructive-border bg-destructive-surface text-destructive",
        success: "border-success-border bg-success-surface text-success",
        warning: "border-warning-border bg-warning-surface text-warning",
        info: "border-info-border bg-info-surface text-info",
      },
      size: {
        base: "h-6",
        small: "h-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "base",
    },
  }
)

export type BadgeVariants = VariantProps<typeof badgeVariants>

export interface BadgeProps
  extends React.ComponentProps<"span">,
    BadgeVariants {}

function Badge({
  className,
  variant = "default",
  size = "base",
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
