import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

const highlightVariants = cva(
  "rounded-sm px-0.5 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]",
  {
    variants: {
      color: {
        default: "text-foreground",
        brand: "text-brand",
        destructive: "text-destructive",
        success: "text-success",
        warning: "text-warning",
        info: "text-info",
      },
      background: {
        default: "bg-brand/15",
        none: "bg-transparent",
        muted: "bg-muted",
        brand: "bg-brand/15",
        destructive: "bg-destructive-surface",
        success: "bg-success-surface",
        warning: "bg-warning-surface",
        info: "bg-info-surface",
      },
    },
    defaultVariants: {
      color: "default",
      background: "default",
    },
  }
)

export type HighlightColor = NonNullable<
  VariantProps<typeof highlightVariants>["color"]
>
export type HighlightBackground = NonNullable<
  VariantProps<typeof highlightVariants>["background"]
>

export interface HighlightProps
  extends Omit<React.ComponentProps<"mark">, "color">,
    Omit<VariantProps<typeof highlightVariants>, "color"> {
  color?: HighlightColor
  background?: HighlightBackground
}

function Highlight({
  className,
  color = "default",
  background = "default",
  ...props
}: HighlightProps) {
  return (
    <mark
      data-slot="highlight"
      data-color={color}
      data-background={background}
      className={cn(highlightVariants({ color, background }), className)}
      {...props}
    />
  )
}

export { Highlight, highlightVariants }
