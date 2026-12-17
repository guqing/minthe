import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

function Table({
  className,
  ...props
}: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto rounded-xl border border-border bg-card"
    >
      <table
        data-slot="table"
        data-component="table"
        className={cn("w-full caption-bottom text-body", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({
  className,
  ...props
}: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:border-border", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&>tr:hover]:bg-accent [&>tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({
  className,
  ...props
}: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-border bg-muted text-foreground [&>tr:last-child]:border-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors data-[state=selected]:bg-accent",
        className
      )}
      {...props}
    />
  )
}

const tableHeadVariants = cva("px-3 text-left align-middle", {
  variants: {
    variant: {
      column: "h-9 text-meta whitespace-nowrap text-muted-foreground",
      row: "h-auto py-2 text-body whitespace-normal text-foreground",
    },
  },
  defaultVariants: {
    variant: "column",
  },
})

export type TableHeadVariants = VariantProps<typeof tableHeadVariants>
export type TableHeadVariant = NonNullable<TableHeadVariants["variant"]>

export interface TableHeadProps
  extends React.ComponentProps<"th">,
    TableHeadVariants {}

function TableHead({ className, variant = "column", ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-variant={variant}
      className={cn(tableHeadVariants({ variant }), className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("px-3 py-2 align-middle text-body text-foreground", className)}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-3 text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  tableHeadVariants,
}
