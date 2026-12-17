"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/cn"

export type EmbedRenderProp =
  | React.ReactElement
  | ((
      props: React.HTMLAttributes<HTMLElement>,
      state: Record<string, unknown>
    ) => React.ReactElement)

export interface EmbedProps extends React.ComponentProps<"div"> {
  render?: EmbedRenderProp
  interactive?: boolean
}

function Embed({
  className,
  render,
  interactive = false,
  ...props
}: EmbedProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      "data-slot": "embed",
      "data-interactive": interactive ? "" : undefined,
      className: cn(
        "group/embed relative flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-left text-card-foreground no-underline shadow-weak",
        interactive &&
          "transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:shadow-focus-ring",
        className
      ),
    },
  })
}

function EmbedIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-icon"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-muted text-icon [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

function EmbedContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function EmbedTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="embed-title"
      className={cn("truncate text-label text-foreground", className)}
      {...props}
    />
  )
}

function EmbedDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="embed-description"
      className={cn(
        "line-clamp-2 text-meta-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function EmbedMeta({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="embed-meta"
      className={cn("truncate text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function EmbedAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-action"
      className={cn(
        "ml-auto flex shrink-0 items-center gap-1.5 text-icon [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

export {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
}
