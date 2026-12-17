"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "@/lib/cn"

export type PaginationEntry = number | "start-ellipsis" | "end-ellipsis"

export interface PaginationItemsOptions {
  page: number
  count: number
  siblings?: number
  boundaries?: number
}

function range(from: number, to: number) {
  const result: number[] = []
  for (let item = from; item <= to; item += 1) result.push(item)
  return result
}

export function paginationItems({
  page,
  count,
  siblings = 1,
  boundaries = 1,
}: PaginationItemsOptions): PaginationEntry[] {
  const total = Math.max(0, Math.floor(count))
  if (total === 0) return []
  const safeBoundaries = Math.max(1, Math.floor(boundaries))
  const safeSiblings = Math.max(0, Math.floor(siblings))
  const current = Math.min(Math.max(1, Math.floor(page)), total)
  const slots = safeBoundaries * 2 + safeSiblings * 2 + 3

  if (total <= slots) {
    return range(1, total)
  }

  const startPages = range(1, Math.min(safeBoundaries, total))
  const endPages = range(
    Math.max(total - safeBoundaries + 1, safeBoundaries + 1),
    total
  )

  const siblingsStart = Math.max(
    Math.min(
      current - safeSiblings,
      total - safeBoundaries * 3 - safeSiblings * 2 - 1
    ),
    safeBoundaries + 1
  )
  const siblingsEnd = Math.min(
    Math.max(
      current + safeSiblings,
      safeBoundaries + safeSiblings * 2 + 2
    ),
    total - safeBoundaries
  )

  const entries: PaginationEntry[] = [...startPages]
  if (siblingsStart > safeBoundaries + 2) {
    entries.push("start-ellipsis")
  } else if (siblingsStart > safeBoundaries + 1) {
    entries.push(safeBoundaries + 1)
  }
  entries.push(...range(siblingsStart, siblingsEnd))
  if (siblingsEnd < total - safeBoundaries - 1) {
    entries.push("end-ellipsis")
  } else if (siblingsEnd < total - safeBoundaries) {
    entries.push(total - safeBoundaries)
  }
  entries.push(...endPages)
  return entries
}

function Pagination({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="pagination"
      data-component="pagination"
      data-component-item="pagination"
      className={cn(
        "flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 print:hidden",
        className
      )}
      {...props}
    />
  )
}

function PaginationStatus({
  className,
  ...props
}: React.ComponentProps<"output">) {
  return (
    <output
      data-slot="pagination-status"
      data-component-item="pagination-status"
      aria-atomic="true"
      aria-live="polite"
      className={cn(
        "min-w-0 text-15-regular wrap-anywhere text-text-main-weak tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function PaginationList({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-list"
      data-component-item="pagination-list"
      className={cn(
        "ms-auto -me-1.5 flex shrink-0 list-none items-center gap-1 p-0",
        className
      )}
      {...props}
    />
  )
}

function PaginationItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="pagination-item"
      data-component-item="pagination-item"
      className={cn("flex", className)}
      {...props}
    />
  )
}

const pageClass =
  "flex h-7 min-w-7 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-6 px-2 text-14-bold text-text-main-base tabular-nums no-underline outline-hidden transition-colors duration-150 ease-out select-none [print-color-adjust:exact] not-aria-[current=page]:not-data-disabled:hover:bg-surface-hover-base not-aria-[current=page]:not-data-disabled:hover:text-text-main-strong focus-visible:shadow-weak-focus aria-[current=page]:bg-surface-special-gray aria-[current=page]:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:aria-[current=page]:outline-2 forced-colors:aria-[current=page]:-outline-offset-2 forced-colors:aria-[current=page]:outline-[Highlight]"

export interface PaginationPageProps extends ButtonPrimitive.Props {
  current?: boolean
}

function PaginationPage({
  className,
  current = false,
  focusableWhenDisabled = true,
  ...props
}: PaginationPageProps) {
  return (
    <ButtonPrimitive
      data-slot="pagination-page"
      data-component-item="pagination-page"
      aria-current={current ? "page" : undefined}
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(pageClass, className)}
      {...props}
    />
  )
}

const arrowClass =
  "flex h-7 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-6 px-1.5 text-icon-main-base no-underline outline-hidden transition-colors duration-150 ease-out select-none not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-text-main-strong focus-visible:shadow-weak-focus data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:data-disabled:text-[GrayText] [&_svg]:size-4 [&_svg]:shrink-0 rtl:[&_svg]:rotate-180"

function PaginationPrevious({
  className,
  focusableWhenDisabled = true,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="pagination-previous"
      data-component-item="pagination-previous"
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(arrowClass, className)}
      {...props}
    />
  )
}

function PaginationNext({
  className,
  focusableWhenDisabled = true,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="pagination-next"
      data-component-item="pagination-next"
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(arrowClass, className)}
      {...props}
    />
  )
}

function PaginationEllipsis({
  className,
  children = "…",
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      data-component-item="pagination-ellipsis"
      aria-hidden="true"
      className={cn(
        "flex h-7 min-w-7 items-center justify-center text-14-bold text-text-main-weak select-none",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

const PaginationNamespace = Object.assign(Pagination, {
  Root: Pagination,
  Ellipsis: PaginationEllipsis,
  Item: PaginationItem,
  List: PaginationList,
  Next: PaginationNext,
  Page: PaginationPage,
  Previous: PaginationPrevious,
  Status: PaginationStatus,
})

export {
  PaginationNamespace as Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
  PaginationStatus,
}
