"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type StepStatus = "pending" | "current" | "complete" | "error"
export type StepsVariant = "timeline" | "divided"

type StepsItemContextValue = {
  index: number
  status: StepStatus
}

const StepsItemContext = React.createContext<StepsItemContextValue>({
  index: 1,
  status: "pending",
})

export interface StepsProps extends React.ComponentProps<"ol"> {
  variant?: StepsVariant
}

function Steps({
  variant = "timeline",
  className,
  children,
  ...props
}: StepsProps) {
  const items = React.Children.map(children, (child, index) => {
    if (
      React.isValidElement<StepsItemProps>(child) &&
      child.type === StepsItem
    ) {
      return React.cloneElement(child, {
        index: child.props.index ?? index + 1,
      })
    }
    return child
  })

  return (
    <ol
      data-slot="steps"
      data-variant={variant}
      className={cn("group/steps flex flex-col", className)}
      {...props}
    >
      {items}
    </ol>
  )
}

export interface StepsItemProps extends React.ComponentProps<"li"> {
  index?: number
  status?: StepStatus
}

function StepsItem({
  index = 1,
  status = "pending",
  className,
  children,
  ...props
}: StepsItemProps) {
  return (
    <StepsItemContext.Provider value={{ index, status }}>
      <li
        data-slot="steps-item"
        data-status={status}
        className={cn(
          "relative flex gap-3 last:pb-0",
          "group-data-[variant=timeline]/steps:pb-6",
          "group-data-[variant=timeline]/steps:before:absolute group-data-[variant=timeline]/steps:before:top-7 group-data-[variant=timeline]/steps:before:bottom-0 group-data-[variant=timeline]/steps:before:left-3 group-data-[variant=timeline]/steps:before:w-px group-data-[variant=timeline]/steps:before:-translate-x-1/2 group-data-[variant=timeline]/steps:before:bg-border group-data-[variant=timeline]/steps:last:before:hidden",
          "group-data-[variant=divided]/steps:border-b group-data-[variant=divided]/steps:border-border group-data-[variant=divided]/steps:py-3 group-data-[variant=divided]/steps:first:pt-0 group-data-[variant=divided]/steps:last:border-b-0 group-data-[variant=divided]/steps:last:pb-0",
          className
        )}
        {...props}
      >
        {children}
      </li>
    </StepsItemContext.Provider>
  )
}

function StepsIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const { index, status } = React.useContext(StepsItemContext)

  return (
    <span
      data-slot="steps-indicator"
      data-status={status}
      className={cn(
        "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border text-meta tabular-nums",
        "data-[status=pending]:border-border data-[status=pending]:bg-background data-[status=pending]:text-muted-foreground",
        "data-[status=current]:border-primary data-[status=current]:bg-primary data-[status=current]:text-primary-foreground",
        "data-[status=complete]:border-brand data-[status=complete]:bg-brand/10 data-[status=complete]:text-brand",
        "data-[status=error]:border-destructive data-[status=error]:bg-destructive-surface data-[status=error]:text-destructive",
        className
      )}
      {...props}
    >
      {children ?? index}
    </span>
  )
}

function StepsContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="steps-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5", className)}
      {...props}
    />
  )
}

function StepsTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="steps-title"
      className={cn("text-label text-foreground", className)}
      {...props}
    />
  )
}

function StepsDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="steps-description"
      className={cn("text-body text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
}
