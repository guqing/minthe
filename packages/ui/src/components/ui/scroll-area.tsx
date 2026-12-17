"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "@/lib/cn"

function ScrollAreaRoot({
  className,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      data-component="scroll-area"
      data-component-item="scroll-area"
      role="presentation"
      className={cn(
        "relative flex after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none",
        className
      )}
      {...props}
    />
  )
}

function ScrollAreaViewport({
  className,
  ...props
}: ScrollAreaPrimitive.Viewport.Props) {
  return (
    <ScrollAreaPrimitive.Viewport
      data-slot="scroll-area-viewport"
      data-component-item="scroll-area-viewport"
      className={cn(
        "min-h-0 flex-1 overflow-auto overscroll-contain outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 base-ui-disable-scrollbar",
        className
      )}
      {...props}
    />
  )
}

function ScrollAreaContent({
  className,
  ...props
}: ScrollAreaPrimitive.Content.Props) {
  return (
    <ScrollAreaPrimitive.Content
      data-slot="scroll-area-content"
      data-component-item="scroll-area-content"
      role="presentation"
      className={cn(
        "flex w-full min-w-0 flex-col [&.flex-row]:min-w-fit [&.grid]:min-w-fit",
        className
      )}
      {...props}
    />
  )
}

function ScrollAreaScrollbar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-component-item="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/scrollbar pointer-events-none relative flex cursor-pointer opacity-0 transition-opacity after:absolute data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 motion-reduce:transition-none data-[orientation=vertical]:mx-px data-[orientation=vertical]:my-2 data-[orientation=vertical]:w-2 data-[orientation=vertical]:justify-center data-[orientation=vertical]:after:-inset-x-1 data-[orientation=vertical]:after:inset-y-0 data-[orientation=horizontal]:mx-2 data-[orientation=horizontal]:my-px data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:items-center data-[orientation=horizontal]:after:inset-x-0 data-[orientation=horizontal]:after:-inset-y-1",
        className
      )}
      {...props}
    />
  )
}

function ScrollAreaThumb({
  className,
  ...props
}: ScrollAreaPrimitive.Thumb.Props) {
  return (
    <ScrollAreaPrimitive.Thumb
      data-slot="scroll-area-thumb"
      data-component-item="scroll-area-thumb"
      className={cn(
        "rounded-full bg-icon-main-base transition-colors group-hover/scrollbar:bg-text-main-base group-active/scrollbar:bg-text-main-base data-[orientation=horizontal]:h-0.75 data-[orientation=vertical]:w-0.75 motion-reduce:transition-none forced-colors:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

function ScrollAreaCorner(props: ScrollAreaPrimitive.Corner.Props) {
  return (
    <ScrollAreaPrimitive.Corner
      data-slot="scroll-area-corner"
      data-component-item="scroll-area-corner"
      {...props}
    />
  )
}

function isPartElement(value: React.ReactNode) {
  if (!React.isValidElement(value)) return false
  return (
    value.type === ScrollAreaViewport ||
    value.type === ScrollAreaScrollbar ||
    value.type === ScrollAreaCorner ||
    value.type === ScrollAreaContent
  )
}

function ScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  const hasParts = React.Children.toArray(children).some((child) => {
    if (React.isValidElement(child)) {
      return (
        child.type === ScrollAreaViewport ||
        child.type === ScrollAreaScrollbar ||
        child.type === ScrollAreaCorner ||
        child.type === ScrollAreaContent
      )
    }
    return isPartElement(child)
  })

  return (
    <ScrollAreaRoot className={className} {...props}>
      {hasParts ? (
        children
      ) : (
        <ScrollAreaViewport>{children}</ScrollAreaViewport>
      )}
    </ScrollAreaRoot>
  )
}

const ScrollBar = ScrollAreaScrollbar

const ScrollAreaNamespace = Object.assign(ScrollArea, {
  Root: ScrollArea,
  Content: ScrollAreaContent,
  Corner: ScrollAreaCorner,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Viewport: ScrollAreaViewport,
})

export {
  ScrollAreaNamespace as ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
  ScrollBar,
}
