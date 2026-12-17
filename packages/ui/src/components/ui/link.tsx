import * as React from "react"
import { ExternalLink } from "lucide-react"
import { cn } from "@/lib/cn"

export interface LinkProps extends React.ComponentProps<"a"> {
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  external?: boolean
}

function Link({
  className,
  children,
  iconLeft,
  iconRight,
  external = false,
  target,
  rel,
  ...props
}: LinkProps) {
  const showExternalIcon = external && iconRight === undefined

  return (
    <a
      data-slot="link"
      data-component="link"
      data-external={external ? "" : undefined}
      target={target ?? (external ? "_blank" : undefined)}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
      className={cn(
        "inline-flex max-w-full items-center gap-1 rounded-sm align-baseline text-body-lg text-foreground underline decoration-1 underline-offset-[3px] decoration-border transition-colors outline-none",
        "hover:decoration-foreground focus-visible:shadow-focus-ring",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {iconLeft ? (
        <span
          data-slot="link-icon"
          data-position="left"
          className="inline-flex shrink-0 items-center text-icon [&_svg]:size-4"
        >
          {iconLeft}
        </span>
      ) : null}
      <span data-slot="link-label" className="min-w-0">
        {children}
      </span>
      {iconRight || showExternalIcon ? (
        <span
          data-slot="link-icon"
          data-position="right"
          className="inline-flex shrink-0 items-center text-icon [&_svg]:size-4"
        >
          {iconRight ?? <ExternalLink aria-hidden="true" />}
        </span>
      ) : null}
    </a>
  )
}

export { Link }
