"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

function ApiField({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field"
      data-component="api-field"
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-weak",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-header"
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldName({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="api-field-name"
      className={cn(
        "min-w-0 font-mono text-code text-foreground",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldType({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="api-field-type"
      className={cn("font-mono text-code-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ApiFieldBadges({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-badges"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  )
}

function ApiFieldDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-description"
      className={cn("px-3 pb-2 text-body text-muted-foreground", className)}
      {...props}
    />
  )
}

function ApiFieldFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-footer"
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border bg-muted px-3 py-1.5 text-meta-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ApiFieldMeta({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { label: React.ReactNode }) {
  return (
    <span
      data-slot="api-field-meta"
      className={cn("inline-flex min-w-0 items-center gap-1.5", className)}
      {...props}
    >
      <span data-slot="api-field-meta-label" className="text-weak">
        {label}
      </span>
      <span
        data-slot="api-field-meta-value"
        className="min-w-0 font-mono text-code-sm text-foreground"
      >
        {children}
      </span>
    </span>
  )
}

function ApiFieldDisclosure({
  className,
  ...props
}: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      data-slot="api-field-disclosure"
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

function ApiFieldDisclosureTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="api-field-disclosure-trigger"
      render={<Button variant="ghost" size="small" />}
      className={cn(
        "group/api-field-trigger h-7 w-full justify-start gap-1.5 px-2 text-meta text-muted-foreground data-[panel-open]:text-foreground",
        className
      )}
      {...props}
    >
      <ChevronRight
        data-slot="api-field-disclosure-icon"
        aria-hidden="true"
        className="size-3.5 shrink-0 text-icon transition-transform duration-200 group-data-[panel-open]/api-field-trigger:rotate-90"
      />
      {children}
    </CollapsibleTrigger>
  )
}

function ApiFieldDisclosureContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="api-field-disclosure-content"
      className={className}
      {...props}
    >
      <div
        data-slot="api-field-disclosure-inner"
        className="border-t border-border p-2"
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

function ApiFieldChildren({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="api-field-children"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

export {
  ApiField,
  ApiFieldBadges,
  ApiFieldChildren,
  ApiFieldDescription,
  ApiFieldDisclosure,
  ApiFieldDisclosureContent,
  ApiFieldDisclosureTrigger,
  ApiFieldFooter,
  ApiFieldHeader,
  ApiFieldMeta,
  ApiFieldName,
  ApiFieldType,
}
