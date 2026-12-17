import * as React from "react"
import { cn } from "@/lib/cn"

function Changelog({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="changelog"
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

function ChangelogEntry({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="changelog-entry"
      className={cn(
        "relative border-l border-border pb-8 pl-6 last:pb-0",
        "before:absolute before:top-1.5 before:left-0 before:size-2 before:-translate-x-1/2 before:rounded-full before:border before:border-background before:bg-brand",
        className
      )}
      {...props}
    />
  )
}

function ChangelogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-header"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

function ChangelogVersion({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="changelog-version"
      className={cn(
        "inline-flex h-6 items-center rounded-sm border border-border bg-card px-1.5 font-mono text-code-sm text-foreground shadow-weak",
        className
      )}
      {...props}
    />
  )
}

function ChangelogDate({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="changelog-date"
      className={cn("text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ChangelogTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="changelog-title"
      className={cn("mt-2 text-subheading text-foreground", className)}
      {...props}
    />
  )
}

function ChangelogContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-content"
      className={cn(
        "mt-2 flex flex-col gap-2 text-body text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
}
