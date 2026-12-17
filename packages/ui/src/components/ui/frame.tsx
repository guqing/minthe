import * as React from "react"
import { cn } from "@/lib/cn"

export interface FrameProps extends React.ComponentProps<"figure"> {
  caption?: React.ReactNode
  contentClassName?: string
}

function Frame({
  className,
  caption,
  contentClassName,
  children,
  ...props
}: FrameProps) {
  return (
    <figure
      data-slot="frame"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      <div
        data-slot="frame-content"
        className={cn(
          "overflow-hidden rounded-lg border border-border bg-muted p-2 [&>img]:block [&>img]:w-full [&>img]:rounded-md [&>video]:block [&>video]:w-full [&>video]:rounded-md",
          contentClassName
        )}
      >
        {children}
      </div>
      {caption ? (
        <figcaption
          data-slot="frame-caption"
          className="text-meta-sm text-muted-foreground"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

export { Frame }
