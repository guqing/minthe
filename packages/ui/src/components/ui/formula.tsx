import * as React from "react"
import { cn } from "@/lib/cn"

type HtmlChildren = {
  children?: React.ReactNode
  dangerouslySetInnerHTML?: { __html: string }
}

function FormulaInline({
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & HtmlChildren) {
  return (
    <span
      data-slot="formula-inline"
      data-component-item="formula-inline"
      data-folium-inline=""
      dir={props.dir ?? "ltr"}
      className={cn("text-inherit [&_.katex]:leading-none!", className)}
      {...props}
    >
      {children}
    </span>
  )
}

function FormulaBlock({
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & HtmlChildren) {
  const {
    dangerouslySetInnerHTML,
    ...rest
  } = props as {
    dangerouslySetInnerHTML?: { __html: string }
  } & React.ComponentProps<"div">

  return (
    <div
      data-slot="formula-block"
      data-component-item="formula-block"
      className={cn(
        "min-w-0 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 text-text-main-strong [print-color-adjust:exact] not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
        className
      )}
      {...rest}
    >
      <div
        data-slot="formula-block-content"
        data-component-item="formula-block-content"
        aria-label={ariaLabel}
        role="group"
        tabIndex={0}
        dir="ltr"
        className="scroll-area-scrollbar overflow-x-auto rounded-[calc(var(--corner-box-8)-4px)] outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"
      >
        <div
          data-slot="formula-block-inner"
          data-component-item="formula-block-inner"
          className="w-max min-w-full px-4 py-10 text-center text-[1.285em] [&_.katex-display]:m-0!"
          {...(dangerouslySetInnerHTML
            ? { dangerouslySetInnerHTML }
            : { children })}
        />
      </div>
    </div>
  )
}

function FormulaError({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="formula-error"
      data-component-item="formula-error"
      data-folium-inline=""
      dir={props.dir ?? "ltr"}
      className={cn(
        "font-mono text-[0.875em] wrap-anywhere text-text-alert-destructive underline decoration-dashed decoration-1 underline-offset-[0.25em] forced-colors:text-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

function FormulaLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="formula-label"
      data-component-item="formula-label"
      className={cn(
        "-me-px inline-block size-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)]",
        className
      )}
      {...props}
    />
  )
}

function FormulaText({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="formula-text"
      data-component-item="formula-text"
      className={cn(
        "font-[KaTeX_Main,Times_New_Roman,serif] text-[1.21em]",
        className
      )}
      {...props}
    />
  )
}

const Formula = {
  Inline: FormulaInline,
  Block: FormulaBlock,
  Error: FormulaError,
  Label: FormulaLabel,
}

export {
  Formula,
  FormulaBlock,
  FormulaError,
  FormulaInline,
  FormulaLabel,
  FormulaText,
}
