import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

const quoteVariants = cva("relative flex flex-col gap-2", {
  variants: {
    variant: {
      rule: "border-l-2 border-border pl-4",
      card: "rounded-lg border border-border bg-card p-4 text-card-foreground shadow-weak",
      ornament: "pl-8",
    },
  },
  defaultVariants: {
    variant: "rule",
  },
})

export type QuoteVariant = NonNullable<
  VariantProps<typeof quoteVariants>["variant"]
>

export interface QuoteProps
  extends Omit<React.ComponentProps<"figure">, "cite">,
    VariantProps<typeof quoteVariants> {
  attribution?: React.ReactNode
  cite?: string
}

function Quote({
  className,
  variant = "rule",
  attribution,
  cite,
  children,
  ...props
}: QuoteProps) {
  return (
    <figure
      data-slot="quote"
      data-variant={variant}
      className={cn(quoteVariants({ variant }), className)}
      {...props}
    >
      {variant === "ornament" ? (
        <span
          data-slot="quote-mark"
          aria-hidden="true"
          className="absolute top-0 left-0 text-title leading-none text-icon-subtle select-none"
        >
          &ldquo;
        </span>
      ) : null}
      <blockquote
        data-slot="quote-content"
        cite={cite}
        className="text-body-lg text-foreground"
      >
        {children}
      </blockquote>
      {attribution ? (
        <figcaption
          data-slot="quote-attribution"
          className="text-meta-sm text-muted-foreground"
        >
          <span aria-hidden="true">&mdash; </span>
          {attribution}
        </figcaption>
      ) : null}
    </figure>
  )
}

export { Quote, quoteVariants }
