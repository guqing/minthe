import * as React from "react"
import { cn } from "@/lib/cn"

export type SkeletonVariant = "shimmer" | "static"

export interface SkeletonProps extends React.ComponentProps<"div"> {
  variant?: SkeletonVariant
}

function Skeleton({
  variant = "shimmer",
  className,
  children: _children,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      data-component-item="skeleton"
      data-slot="skeleton"
      data-variant={variant}
      className={cn(
        "relative shrink-0 overflow-hidden rounded-box-4 bg-surface-special-gray select-none [print-color-adjust:exact] forced-colors:border",
        variant === "shimmer" &&
          "after:absolute after:inset-y-0 after:start-0 after:w-[300%] after:skeleton-shine after:content-[''] after:animate-skeleton-shimmer rtl:after:animate-skeleton-shimmer-rtl motion-reduce:after:hidden motion-reduce:after:animate-none",
        className
      )}
      {...props}
    />
  )
}

const SkeletonNamespace = Object.assign(Skeleton, {
  Root: Skeleton,
})

export { SkeletonNamespace as Skeleton }
