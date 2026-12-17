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
  broken?: boolean
}

const embedRootClass =
  "relative isolate flex min-h-15 min-w-0 items-center gap-3.5 rounded-box-8 bg-surface-main-surface-sunken-1 px-3.5 text-text-main-base [print-color-adjust:exact] not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular print:break-inside-avoid forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0 has-[>[data-component-item=embed-thumbnail]]:pe-0 has-[>[data-component-item=embed-tile]]:rounded-s-[min(var(--corner-box-4),4px)] has-[>[data-component-item=embed-tile]]:ps-0 shadow-[inset_0_0_0_1px_var(--stroke-main-base)] transition-[background-color,box-shadow] duration-150 ease-out motion-reduce:transition-none not-data-broken:[@media(hover:hover)]:has-[[data-component-item=embed-link]:hover]:bg-[color-mix(in_srgb,rgb(from_var(--surface-hover-inverse)_r_g_b_/_1)_32%,var(--surface-main-surface-sunken-1))] [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:not-data-broken:[@media(hover:hover)]:has-[[data-component-item=embed-link]:hover]:bg-[color-mix(in_srgb,rgb(from_var(--surface-hover-inverse)_r_g_b_/_1)_32%,var(--surface-main-surface-sunken-2))] dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:not-data-broken:[@media(hover:hover)]:has-[[data-component-item=embed-link]:hover]:bg-surface-main-surface-1 has-[[data-component-item=embed-link]:focus-visible]:shadow-focus-ring forced-colors:has-[[data-component-item=embed-link]:focus-visible]:outline-2 forced-colors:has-[[data-component-item=embed-link]:focus-visible]:outline-[Highlight] forced-colors:has-[[data-component-item=embed-link]:focus-visible]:outline-solid data-broken:cursor-not-allowed data-broken:opacity-65"

function Embed({
  className,
  broken = false,
  children,
  ...props
}: EmbedProps) {
  return (
    <div
      data-slot="embed"
      data-component-item="embed"
      data-component="embed"
      data-broken={broken ? "" : undefined}
      className={cn(embedRootClass, className)}
      {...props}
    >
      {children}
    </div>
  )
}

function EmbedTile({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="embed-tile"
      data-component-item="embed-tile"
      className={cn(
        "relative h-15 w-12 shrink-0 rounded-[min(var(--corner-box-4),4px)] bg-surface-main-surface-0 shadow-[inset_0_0_0_1px_var(--stroke-main-strong)] [clip-path:polygon(0_0,1.875rem_0,3rem_1.125rem,3rem_100%,0_100%)] forced-colors:border [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:-scale-x-100",
        className
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        fill="none"
        viewBox="0 0 48 60"
      >
        <path
          className="fill-stroke-main-strong stroke-stroke-main-strong"
          d="M30 .5 47.5 18.5H34c-2.21 0-4-1.79-4-4V.5Z"
        />
      </svg>
    </span>
  )
}

function EmbedContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-content"
      data-component-item="embed-content"
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-0.5 [&_:is(a,button,input,select,summary,textarea,label,[role=button],[tabindex]):not([data-component-item=embed-link])]:relative [&_:is(a,button,input,select,summary,textarea,label,[role=button],[tabindex]):not([data-component-item=embed-link])]:z-2",
        className
      )}
      {...props}
    />
  )
}

function EmbedTitle({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-title"
      data-component-item="embed-title"
      dir={dir ?? "auto"}
      className={cn(
        "truncate text-left text-text-main-strong [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:text-right",
        className
      )}
      {...props}
    />
  )
}

function EmbedLink({
  className,
  render,
  ...props
}: React.ComponentProps<"a"> & { render?: EmbedRenderProp }) {
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      ...props,
      "data-slot": "embed-link",
      "data-component-item": "embed-link",
      className: cn(
        "touch-manipulation text-inherit no-underline after:absolute after:inset-0 after:z-1 after:rounded-box-8 focus-visible:outline-hidden forced-colors:focus-visible:outline-0",
        className
      ),
    },
  })
}

function EmbedDescription({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-description"
      data-component-item="embed-description"
      dir={dir ?? "auto"}
      className={cn(
        "truncate text-left text-text-main-base in-data-broken:text-text-main-strong [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:text-right",
        className
      )}
      {...props}
    />
  )
}

function EmbedMeta({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-meta"
      data-component-item="embed-meta"
      dir={dir ?? "auto"}
      className={cn(
        "truncate text-left text-14-regular text-text-main-weak in-data-broken:text-text-main-strong [:where([dir=rtl]_*):not(:where([dir=rtl]_[dir=ltr]_*)),:where([dir=rtl]_[dir=ltr]_[dir=rtl]_*)]:text-right",
        className
      )}
      {...props}
    />
  )
}

function EmbedKind({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="embed-kind"
      data-component-item="embed-kind"
      className={cn(
        "me-2 text-text-main-base in-data-broken:text-text-main-strong",
        className
      )}
      {...props}
    />
  )
}

function EmbedThumbnail({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="embed-thumbnail"
      data-component-item="embed-thumbnail"
      className={cn(
        "relative order-1 my-px me-px flex min-h-17.5 w-[min(calc(8rem-1px),40%)] shrink-0 items-center justify-center self-stretch overflow-hidden rounded-e-[calc(var(--corner-box-8)-1px)] bg-surface-main-surface-sunken-2 text-icon-main-base [&>:is(img,picture)]:absolute [&>:is(img,picture)]:inset-0 [&>:is(img,picture)]:size-full [&>img]:object-cover [&>picture>img]:size-full [&>picture>img]:object-cover [&>svg]:size-5 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function EmbedIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="embed-icon"
      data-component-item="embed-icon"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-box-6 bg-surface-special-gray text-icon-main-base [print-color-adjust:exact] [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

const EmbedAction = EmbedIcon

const EmbedNamespace = Object.assign(Embed, {
  Root: Embed,
  Content: EmbedContent,
  Description: EmbedDescription,
  Icon: EmbedIcon,
  Kind: EmbedKind,
  Link: EmbedLink,
  Meta: EmbedMeta,
  Thumbnail: EmbedThumbnail,
  Tile: EmbedTile,
  Title: EmbedTitle,
})

export {
  EmbedNamespace as Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedKind,
  EmbedLink,
  EmbedMeta,
  EmbedThumbnail,
  EmbedTile,
  EmbedTitle,
}
