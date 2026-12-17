import * as React from "react"
import { cn } from "@/lib/cn"

function Frame({
  className,
  caption,
  contentClassName,
  children,
  ...props
}: React.ComponentProps<"figure"> & {
  caption?: React.ReactNode
  contentClassName?: string
}) {
  const hasExplicitParts = React.Children.toArray(children).some(
    (child) =>
      React.isValidElement(child) &&
      (child.type === FrameContent || child.type === FrameCaption)
  )
  return (
    <figure
      data-slot="frame"
      data-component-item="frame"
      data-component="frame"
      className={cn(
        "m-0 flex min-w-0 flex-col rounded-box-10 bg-surface-main-surface-sunken-2 p-1 [print-color-adjust:exact] print:break-inside-avoid forced-colors:border",
        className
      )}
      {...props}
    >
      {hasExplicitParts ? (
        children
      ) : (
        <div
          data-slot="frame-content"
          data-component-item="frame-content"
          className={cn(
            "grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 overflow-clip rounded-[calc(var(--corner-box-10)-4px)] p-3 wrap-break-word *:my-0 not-in-[.folium,.prose]:text-15-regular not-in-[.folium,.prose]:text-text-main-base [&:not([data-text]):has(>:is(img,picture,video,iframe):only-child)]:p-0 [&:not([data-text])>picture>img]:block data-text:block [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:gap-1 [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:p-0 [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:h-auto [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:w-full [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:rounded-[calc(var(--corner-box-10)-4px)] [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture]:overflow-clip [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture>img]:h-auto [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture>img]:w-full",
            contentClassName
          )}
        >
          {children}
        </div>
      )}
      {caption ? (
        <figcaption
          data-slot="frame-caption"
          data-component-item="frame-caption"
          dir="auto"
          className="m-0 min-w-0 px-2 py-1.5 text-14-regular wrap-anywhere text-text-main-weak ltr:text-left rtl:text-right [&>p]:m-0 [&>p+p]:mt-2 [[data-component-item=frame-content]:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))+&]:mt-1 [[data-component-item=frame-content]:not([data-text]):has(>:is(img,picture,video,iframe):only-child)+&]:mt-1"
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function FrameContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="frame-content"
      data-component-item="frame-content"
      className={cn(
        "grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 overflow-clip rounded-[calc(var(--corner-box-10)-4px)] p-3 wrap-break-word *:my-0 not-in-[.folium,.prose]:text-15-regular not-in-[.folium,.prose]:text-text-main-base [&:not([data-text]):has(>:is(img,picture,video,iframe):only-child)]:p-0 [&:not([data-text])>picture>img]:block data-text:block [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:gap-1 [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:p-0 [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:h-auto [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:w-full [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))>:where(img,picture,video,template,noscript,script,style,link)]:rounded-[calc(var(--corner-box-10)-4px)] [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture]:overflow-clip [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture>img]:h-auto [&:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))]:[&>picture>img]:w-full",
        className
      )}
      {...props}
    />
  )
}

function FrameCaption({
  className,
  dir,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-slot="frame-caption"
      data-component-item="frame-caption"
      dir={dir ?? "auto"}
      className={cn(
        "m-0 min-w-0 px-2 py-1.5 text-14-regular wrap-anywhere text-text-main-weak ltr:text-left rtl:text-right [&>p]:m-0 [&>p+p]:mt-2 [[data-component-item=frame-content]:not([data-text]):has(>:is(img,picture,video)~:is(img,picture,video)):not(:has(>:not(img,picture,video,template,noscript,script,style,link)))+&]:mt-1 [[data-component-item=frame-content]:not([data-text]):has(>:is(img,picture,video,iframe):only-child)+&]:mt-1",
        className
      )}
      {...props}
    />
  )
}

const FrameNamespace = Object.assign(Frame, {
  Root: Frame,
  Caption: FrameCaption,
  Content: FrameContent,
})

export { FrameNamespace as Frame, FrameCaption, FrameContent }
