import * as React from "react"
import { cn } from "@/lib/cn"

type ConditionalContentRootProps = Omit<React.ComponentProps<"div">, "role"> & {
  role?: React.AriaRole
}

function ConditionalContent({
  className,
  role,
  children,
  ...props
}: ConditionalContentRootProps) {
  return (
    <div
      role={role ?? "group"}
      data-slot="conditional-content"
      data-component-item="conditional-content"
      data-component="conditional-content"
      className={cn(
        "box-border flex min-w-0 flex-col gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 bg-[repeating-linear-gradient(in_srgb_135deg,color-mix(in_srgb,var(--surface-main-inverse)_1.5%,transparent)_0_22.627px,transparent_22.627px_45.255px)] p-1 [print-color-adjust:exact] forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function ConditionalContentHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="conditional-content-header"
      data-component-item="conditional-content-header"
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-2 py-1.5 ps-2.5 pe-1 text-15-regular",
        className
      )}
      {...props}
    />
  )
}

function ConditionalContentTitle({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="conditional-content-title"
      data-component-item="conditional-content-title"
      dir={dir ?? "auto"}
      className={cn(
        "min-w-0 wrap-anywhere text-text-main-strong ltr:text-left rtl:text-right [&>:is(h1,h2,h3,h4,h5,h6,p)]:m-0 [&>:is(h1,h2,h3,h4,h5,h6,p)]:tracking-[inherit] [&>:is(h1,h2,h3,h4,h5,h6,p)]:text-inherit [&>:is(h1,h2,h3,h4,h5,h6,p)]:[font:inherit]",
        className
      )}
      {...props}
    />
  )
}

function ConditionalContentDescription({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="conditional-content-description"
      data-component-item="conditional-content-description"
      dir={dir ?? "auto"}
      className={cn(
        "min-w-0 wrap-anywhere text-text-main-weak empty:hidden ltr:text-left rtl:text-right [&>:is(h1,h2,h3,h4,h5,h6,p)]:m-0 [&>:is(h1,h2,h3,h4,h5,h6,p)]:tracking-[inherit] [&>:is(h1,h2,h3,h4,h5,h6,p)]:text-inherit [&>:is(h1,h2,h3,h4,h5,h6,p)]:[font:inherit]",
        className
      )}
      {...props}
    />
  )
}

type ConditionalContentContentProps = React.ComponentProps<"div"> & {
  "data-folium-flow"?: string
}

function ConditionalContentContent({
  className,
  children,
  ...props
}: ConditionalContentContentProps) {
  const {
    "data-folium-flow": dataFoliumFlow,
    ...cardProps
  } = props

  return (
    <div
      data-slot="conditional-content-content"
      data-component-item="conditional-content-content"
      className={cn(
        "relative min-w-0 rounded-(--corner-box-8-inset) bg-surface-main-surface-0 p-2.75 not-in-[.folium,.prose]:text-15-regular not-in-[.folium,.prose]:text-text-main-base has-[>[data-component-item=conditional-content-body]:empty]:hidden",
        className
      )}
      {...cardProps}
    >
      <svg
        aria-hidden="true"
        data-component-item="conditional-content-stroke"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <rect
          className="size-[calc(100%-1px)] fill-none stroke-stroke-main-base [rx:calc(var(--corner-box-8-inset)-0.5px)] forced-colors:stroke-[CanvasText]"
          height="100%"
          rx="5.5"
          strokeDasharray="8 4"
          width="100%"
          x="0.5"
          y="0.5"
        />
      </svg>
      <div
        data-slot="conditional-content-body"
        data-component-item="conditional-content-body"
        data-folium-flow={dataFoliumFlow}
        className="relative min-w-0 wrap-break-word [print-color-adjust:economy] *:first:mt-0 *:last:mb-0!"
      >
        {children}
      </div>
    </div>
  )
}

const ConditionalContentNamespace = Object.assign(ConditionalContent, {
  Root: ConditionalContent,
  Content: ConditionalContentContent,
  Description: ConditionalContentDescription,
  Header: ConditionalContentHeader,
  Title: ConditionalContentTitle,
})

export {
  ConditionalContentNamespace as ConditionalContent,
  ConditionalContentContent,
  ConditionalContentDescription,
  ConditionalContentHeader,
  ConditionalContentTitle,
}
