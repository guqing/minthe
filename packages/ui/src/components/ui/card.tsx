import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/cn"

export type CardVariant = "plain" | "background" | "separator"
export type CardOrientation = "vertical" | "horizontal"

const cardBaseClass =
  "relative isolate flex min-w-0 [--card-focused:initial] [--card-hovered:initial] [--card-radius:var(--corner-box-8)] not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular print:break-inside-avoid forced-colors:[outline:var(--card-focused)_2px_solid_Highlight] [&:has([data-component-item=card-link]:focus-visible):not(:has([data-component-item=card]_[data-component-item=card-link]:focus-visible))]:[--card-focused:var(--card-empty,)] [@media(hover:hover)]:[&:has([data-component-item=card-link]:hover):not(:has([data-component-item=card]_[data-component-item=card-link]:hover))]:[--card-hovered:var(--card-empty,)]"

const cardSurfaceClass =
  "overflow-hidden rounded-box-8 bg-surface-main-surface-1 shadow-[var(--card-focus-shadow,var(--shadow-part-layer-1),var(--shadow-part-border))] transition-[background-color,box-shadow] duration-150 ease-out [--card-description-color:var(--text-main-weak)] [--card-focus-shadow:var(--card-focused)_var(--shadow-part-focus-ring),var(--shadow-part-select-ring),var(--shadow-part-layer-1)] [--card-icon-color:var(--icon-main-weak)] [--card-image-radius:0px] [--card-image-ring:none] [--card-title-color:var(--text-main-base)] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-8 after:shadow-(--shadow-part-inset) motion-reduce:transition-none [@media(hover:hover)]:[&:has([data-component-item=card-link]:hover):not(:has([data-component-item=card]_[data-component-item=card-link]:hover))]:bg-hover-base-surface-main-surface-1 dark:[@media(hover:hover)]:[&:has([data-component-item=card-link]:hover):not(:has([data-component-item=card]_[data-component-item=card-link]:hover))]:bg-hover-base-strong-surface-main-surface-1 forced-colors:border"

const cardPlainClass =
  "[--card-description-color:var(--card-description-hover,var(--text-main-weak))] [--card-description-hover:var(--card-hovered)_var(--text-main-base)] [--card-icon-color:var(--card-icon-hover,var(--icon-main-weak))] [--card-icon-hover:var(--card-hovered)_var(--icon-main-base)] [--card-image-divider:none] [--card-image-line:none] [--card-image-radius:var(--corner-box-8)] [--card-image-ring:1px_solid_var(--stroke-main-base)] [--card-title-color:var(--card-title-hover,var(--text-main-base))] [--card-title-hover:var(--card-hovered)_var(--text-main-strong)] before:pointer-events-none before:absolute before:[inset:var(--card-focused)_-0.25rem] before:rounded-box-8 before:shadow-[var(--card-focused)_var(--shadow-part-focus-ring),var(--shadow-part-select-ring)] forced-colors:outline-offset-4"

const cardVerticalBackgroundClass =
  "flex-col gap-4 p-5 [--card-content-basis:auto] [--card-content-gap:1rem] [--card-image-divider:1px_solid_transparent] [--card-image-line:linear-gradient(var(--stroke-main-base),var(--stroke-main-base))] [--card-content-padding:0px] [--card-icon-align:center] [--card-icon-divider:none] [--card-icon-line:none] [--card-icon-height:1.25rem] [--card-icon-padding:0px] [--card-image-height:11rem] [--card-image-order:0] [--card-image-basis:auto] [--card-image-aspect:auto] has-[>[data-component-item=card-image]]:gap-0 has-[>[data-component-item=card-image]]:p-0 has-[>[data-component-item=card-image]]:[--card-content-padding:1.25rem]"

const cardVerticalSeparatorClass =
  "flex-col gap-4 p-5 [--card-content-basis:auto] [--card-content-gap:1rem] [--card-image-divider:1px_solid_transparent] [--card-image-line:linear-gradient(var(--stroke-main-base),var(--stroke-main-base))] [--card-content-padding:0px] [--card-icon-align:center] [--card-icon-divider:none] [--card-icon-height:1.25rem] [--card-icon-padding:0px] [--card-image-height:11rem] [--card-image-order:0] [--card-image-basis:auto] [--card-image-aspect:auto] has-[>[data-component-item=card-icon]]:gap-0 has-[>[data-component-item=card-icon]]:p-0 has-[>[data-component-item=card-icon]]:[--card-content-padding:1.25rem] has-[>[data-component-item=card-icon]]:[--card-icon-align:flex-start] has-[>[data-component-item=card-icon]]:[--card-icon-divider:1px_solid_transparent] [--card-icon-line:linear-gradient(var(--stroke-main-base),var(--stroke-main-base))] has-[>[data-component-item=card-icon]]:[--card-icon-height:4rem] has-[>[data-component-item=card-icon]]:[--card-icon-padding:1.25rem] has-[>[data-component-item=card-image]]:gap-0 has-[>[data-component-item=card-image]]:p-0 has-[>[data-component-item=card-image]]:[--card-content-padding:1.25rem]"

const cardVerticalPlainClass =
  "flex-col gap-3 [--card-content-basis:auto] [--card-content-gap:0.75rem] [--card-content-padding:0px] [--card-icon-align:center] [--card-icon-divider:none] [--card-icon-line:none] [--card-icon-height:1.25rem] [--card-icon-padding:0px] [--card-image-height:11.875rem] [--card-image-order:0] [--card-image-basis:auto] [--card-image-aspect:auto] has-[>[data-component-item=card-image]]:gap-4 has-[>[data-component-item=card-image]]:[--card-content-gap:1rem]"

const cardHorizontalClass =
  "flex-row items-start gap-3.5 has-[>[data-component-item=card-image]]:flex-wrap-reverse [--card-content-basis:12rem] [--card-content-gap:0.75rem] [--card-content-padding:0px] [--card-icon-align:center] [--card-icon-divider:none] [--card-icon-line:none] [--card-icon-height:1lh] [--card-icon-padding:0px] [--card-image-aspect:2/1] [--card-image-basis:clamp(8rem,calc((20rem-100%)*999),100%)] [--card-image-height:auto] [--card-image-order:1]"

const cardHorizontalBackgroundClass =
  "has-[>[data-component-item=card-image]]:gap-0 has-[>[data-component-item=card-image]]:p-0 has-[>[data-component-item=card-image]]:[--card-content-padding:1rem] [--card-image-divider:none] [--card-image-line:none] p-4"

export interface CardProps extends React.ComponentProps<"div"> {
  variant?: CardVariant
  orientation?: CardOrientation
}

function Card({
  className,
  variant = "plain",
  orientation = "vertical",
  ...props
}: CardProps) {
  const resolvedVariant: CardVariant =
    variant === "separator" && orientation === "horizontal"
      ? "background"
      : variant
  return (
    <div
      data-slot="card"
      data-component-item="card"
      data-component="card"
      data-variant={resolvedVariant}
      data-orientation={orientation}
      className={cn(
        cardBaseClass,
        resolvedVariant !== "plain" && cardSurfaceClass,
        orientation === "horizontal"
          ? cn(
              cardHorizontalClass,
              resolvedVariant === "plain"
                ? cardPlainClass
                : cardHorizontalBackgroundClass
            )
          : resolvedVariant === "separator"
            ? cardVerticalSeparatorClass
            : resolvedVariant === "plain"
              ? cardVerticalPlainClass
              : cardVerticalBackgroundClass,
        resolvedVariant === "plain" && cardPlainClass,
        className
      )}
      {...props}
    />
  )
}

function CardIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="card-icon"
      data-component-item="card-icon"
      className={cn(
        "box-content flex h-(--card-icon-height) shrink-0 [align-items:var(--card-icon-align)] bg-(image:--card-icon-line) bg-size-[calc(100%-2*var(--hairline))_1px] bg-bottom bg-no-repeat bg-origin-border p-(--card-icon-padding) text-(--card-icon-color) transition-colors duration-150 ease-out [border-block-end:var(--card-icon-divider)] *:size-5 *:shrink-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function CardImage({
  className,
  crop = true,
  ...props
}: React.ComponentProps<"div"> & { crop?: boolean }) {
  return (
    <div
      data-slot="card-image"
      data-component-item="card-image"
      data-crop={crop ? undefined : "false"}
      className={cn(
        "relative order-(--card-image-order) box-content aspect-(--card-image-aspect) h-(--card-image-height) shrink-0 grow-0 basis-(--card-image-basis) self-stretch overflow-hidden rounded-(--card-image-radius) bg-(image:--card-image-line) bg-size-[calc(100%-2*var(--hairline))_1px] bg-bottom bg-no-repeat bg-origin-border [outline:var(--card-image-ring)] -outline-offset-1 [border-block-end:var(--card-image-divider)] *:absolute *:inset-0 *:size-full *:object-cover",
        !crop &&
          "h-auto aspect-auto *:static *:h-auto *:w-full *:object-contain",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      data-component-item="card-content"
      className={cn(
        "flex min-w-0 flex-[1_1_var(--card-content-basis)] flex-col gap-1 self-stretch p-(--card-content-padding) **:data-[component-item=card]:z-2 [&_:is(a,button,input,select,summary,textarea,label,video,audio,iframe,[role=button],[tabindex]):not([data-component-item=card-link])]:relative [&_:is(a,button,input,select,summary,textarea,label,video,audio,iframe,[role=button],[tabindex]):not([data-component-item=card-link])]:z-2",
        className
      )}
      {...props}
    />
  )
}

export type CardLinkProps = React.ComponentProps<"a"> & {
  render?: React.ReactElement | ((props: React.HTMLAttributes<HTMLElement>) => React.ReactElement)
}

function CardLink({ className, render, ...props }: CardLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      ...props,
      "data-slot": "card-link",
      "data-component-item": "card-link",
      className: cn(
        "touch-manipulation text-inherit no-underline after:absolute after:inset-0 after:z-1 after:rounded-(--card-radius) focus-visible:outline-hidden forced-colors:focus-visible:outline-0",
        className
      ),
    },
  })
}

export interface CardTitleProps extends React.ComponentProps<"div"> {
  href?: string
  target?: string
  rel?: string
  stretched?: boolean
}

function CardTitle({
  className,
  href,
  target,
  rel,
  stretched = false,
  children,
  ...props
}: CardTitleProps) {
  return (
    <div
      data-slot="card-title"
      data-component-item="card-title"
      dir="auto"
      className={cn(
        "font-medium wrap-anywhere text-(--card-title-color) transition-colors duration-150 ease-out motion-reduce:transition-none ltr:text-left rtl:text-right [&>:is(h1,h2,h3,h4,h5,h6,p)]:m-0 [&>:is(h1,h2,h3,h4,h5,h6,p)]:tracking-[inherit] [&>:is(h1,h2,h3,h4,h5,h6,p)]:text-inherit [&>:is(h1,h2,h3,h4,h5,h6,p)]:[font:inherit]",
        className
      )}
      {...props}
    >
      {href ? (
        <a
          data-slot="card-title-link"
          data-component-item="card-link"
          data-stretched={stretched ? "" : undefined}
          href={href}
          target={target}
          rel={rel}
          className="touch-manipulation text-inherit no-underline after:absolute after:inset-0 after:z-1 after:rounded-(--card-radius) focus-visible:outline-hidden forced-colors:focus-visible:outline-0"
        >
          {children}
        </a>
      ) : (
        children
      )}
    </div>
  )
}

function CardDescription({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      data-component-item="card-description"
      data-folium-flow=""
      dir={dir ?? "auto"}
      className={cn(
        "wrap-anywhere text-(--card-description-color) transition-colors duration-150 ease-out *:first:mt-0 *:last:mb-0 has-[>[data-component-item]:not([data-component-item=list],[data-component-item=docs-table],[data-folium-inline]):first-child]:pt-2 motion-reduce:transition-none ltr:text-left rtl:text-right",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      data-component-item="card-footer"
      className={cn(
        "mt-auto flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 pt-[calc(var(--card-content-gap)-0.25rem)] data-text:block in-[.folium]:[&>a]:tracking-[inherit] in-[.folium]:[&>a]:[font:inherit]",
        className
      )}
      {...props}
    />
  )
}

const cardGroupJoinedGridClass =
  "-me-px -mb-px [--card-corner:calc(var(--corner-box-8)-var(--hairline))] *:first:[--card-corner-ss:var(--card-corner)] *:*:data-[component-item=card]:rounded-none *:*:data-[component-item=card]:border-0 *:*:data-[component-item=card]:border-e *:*:data-[component-item=card]:border-b *:*:data-[component-item=card]:border-stroke-main-base *:*:data-[component-item=card]:bg-transparent *:*:data-[component-item=card]:shadow-none *:*:data-[component-item=card]:[--card-radius:0px] *:*:data-[component-item=card]:before:pointer-events-none *:*:data-[component-item=card]:before:absolute *:*:data-[component-item=card]:before:inset-0 *:*:data-[component-item=card]:before:z-1 *:*:data-[component-item=card]:before:rounded-ss-(--card-corner-ss,0px) *:*:data-[component-item=card]:before:rounded-se-(--card-corner-se,0px) *:*:data-[component-item=card]:before:rounded-ee-(--card-corner-ee,0px) *:*:data-[component-item=card]:before:rounded-es-(--card-corner-es,0px) *:*:data-[component-item=card]:before:shadow-[var(--card-focused)_inset_0_0_0_1px_var(--stroke-brand-focus),inset_0_0_0_3px_var(--stroke-brand-base)] *:*:data-[component-item=card]:after:hidden *:*:data-[component-item=card]:forced-colors:-outline-offset-2 @max-lg/card-group:[&>:first-child]:[--card-corner-se:var(--card-corner)] @max-lg/card-group:[&>:last-child]:[--card-corner-es:var(--card-corner)] @max-lg/card-group:[&>:last-child]:[--card-corner-ee:var(--card-corner)] @lg/card-group:[&>:nth-child(2)]:[--card-corner-se:var(--card-corner)] @lg/card-group:[&>:nth-child(2n):last-child]:[--card-corner-ee:var(--card-corner)] @lg/card-group:[&>:nth-child(2n+1):nth-last-child(-n+2)]:[--card-corner-es:var(--card-corner)]"

function CardGroup({
  className,
  columns = 2,
  joined = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  columns?: 1 | 2 | 3 | 4
  joined?: boolean
}) {
  const items = React.Children.toArray(children)
  const narrowColumns = Math.min(columns, 2)
  return (
    <div
      data-slot="card-group"
      data-component-item="card-group"
      data-joined={joined ? "" : undefined}
      className={cn(
        "@container/card-group min-w-0",
        joined &&
          "relative isolate overflow-hidden rounded-box-8 bg-surface-main-surface-1 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-box-8 after:shadow-(--shadow-part-inset) print:break-inside-avoid forced-colors:border",
        className
      )}
      {...props}
    >
      <div
        data-slot="card-group-clip"
        data-component-item="card-group-clip"
        className={
          joined
            ? "m-(--hairline) overflow-hidden rounded-[calc(var(--corner-box-8)-var(--hairline))]"
            : "contents"
        }
      >
        <ul
          role="list"
          data-slot="card-group-grid"
          data-component-item="card-group-grid"
          style={
            {
              "--card-columns": String(columns),
              "--card-columns-narrow": String(narrowColumns),
            } as React.CSSProperties
          }
          className={cn(
            "m-0 grid list-none grid-cols-1 p-0 @lg/card-group:grid-cols-[repeat(var(--card-columns-narrow),minmax(0,1fr))] @2xl/card-group:grid-cols-[repeat(var(--card-columns),minmax(0,1fr))]",
            joined ? cardGroupJoinedGridClass : "gap-2.5"
          )}
        >
          {items.map((child, index) => (
            <li
              key={index}
              data-slot="card-group-item"
              data-component-item="card-group-item"
              className="m-0 flex min-w-0 p-0 *:w-full empty:hidden has-[>:nth-child(2)]:contents *:data-[component-item=code-block]:self-start"
            >
              {child}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* Legacy composition helpers kept for existing Minthe consumers. */

export interface CardHeaderProps extends React.ComponentProps<"div"> {
  icon?: React.ReactNode
}

function CardHeader({
  className,
  icon,
  children,
  ...props
}: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      data-has-icon={icon ? "" : undefined}
      className={cn(
        "group/card-header grid items-start gap-x-3 gap-y-1",
        icon
          ? "grid-cols-[auto_minmax(0,1fr)_auto]"
          : "grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
      {...props}
    >
      {icon ? (
        <span
          data-slot="card-icon"
          className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      {children}
    </div>
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end group-data-[has-icon]/card-header:col-start-3",
        className
      )}
      {...props}
    />
  )
}

function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        "-mx-4 -mt-4 mb-1 overflow-hidden border-b border-border bg-muted [&_img]:block [&_img]:h-full [&_img]:w-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

const CardNamespace = Object.assign(Card, {
  Root: Card,
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Group: CardGroup,
  Icon: CardIcon,
  Image: CardImage,
  Link: CardLink,
  Title: CardTitle,
})

export {
  CardNamespace as Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardGroup,
  CardHeader,
  CardIcon,
  CardImage,
  CardLink,
  CardMedia,
  CardTitle,
}
