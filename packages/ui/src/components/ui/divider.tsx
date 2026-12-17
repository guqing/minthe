import * as React from "react"
import { cn } from "@/lib/cn"

export type DividerVariant = "solid" | "dashed"
export type DividerOrientation = "horizontal" | "vertical"

export interface DividerProps extends React.ComponentProps<"div"> {
  variant: DividerVariant
  orientation?: DividerOrientation
}

const lineBase =
  "[print-color-adjust:exact] forced-colors:bg-[CanvasText]"

function DividerLine({
  orientation,
  variant,
  className,
}: {
  orientation: DividerOrientation
  variant: DividerVariant
  className?: string
}) {
  const dashedBackground =
    variant === "dashed"
      ? {
          backgroundImage: `repeating-linear-gradient(${
            orientation === "horizontal" ? "to right" : "to bottom"
          }, currentColor 0 6px, transparent 6px 12px)`,
        }
      : undefined

  return (
    <div
      aria-hidden="true"
      data-slot="divider-line"
      data-component-item="divider-line"
      className={cn(
        orientation === "horizontal"
          ? "h-px w-full origin-top scale-y-50 print:scale-y-100"
          : "absolute inset-y-0 left-1/2 w-px origin-center -translate-x-1/2 scale-x-50 print:scale-x-100",
        variant === "solid" ? "bg-current" : "bg-transparent",
        lineBase,
        className
      )}
      style={dashedBackground}
    />
  )
}

function Divider({
  variant,
  orientation = "horizontal",
  className,
  children,
  ...props
}: DividerProps) {
  const hasLabel = orientation === "horizontal" && children != null
  const colorClass =
    variant === "dashed" ? "text-stroke-strong" : "text-border"

  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        data-slot="divider"
        data-component="divider"
        data-component-item="divider"
        data-orientation="vertical"
        data-variant={variant}
        className={cn(
          "relative flex w-2 shrink-0 self-stretch",
          colorClass,
          className
        )}
        {...props}
      >
        <DividerLine orientation="vertical" variant={variant} />
      </div>
    )
  }

  if (hasLabel) {
    return (
      <div
        data-slot="divider"
        data-component="divider"
        data-component-item="divider"
        data-orientation="horizontal"
        data-variant={variant}
        className={cn(
          "flex w-full items-center py-1",
          colorClass,
          className
        )}
        {...props}
      >
        <DividerLine orientation="horizontal" variant={variant} className="flex-1" />
        <span
          data-slot="divider-label"
          data-component-item="divider-label"
          className="shrink-0 px-2.5 text-meta text-weak select-none"
        >
          {children}
        </span>
        <DividerLine orientation="horizontal" variant={variant} className="flex-1" />
      </div>
    )
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      data-slot="divider"
      data-component="divider"
      data-component-item="divider"
      data-orientation="horizontal"
      data-variant={variant}
      className={cn("w-full py-1", colorClass, className)}
      {...props}
    >
      <DividerLine orientation="horizontal" variant={variant} />
    </div>
  )
}

export { Divider }
