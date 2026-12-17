"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

type SwipeDirection = "up" | "down" | "left" | "right"

function useResponsiveSwipeDirection(
  override?: SwipeDirection
): SwipeDirection {
  const [direction, setDirection] = React.useState<SwipeDirection>("right")

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const query = window.matchMedia("(min-width: 640px)")
    const update = () => setDirection(query.matches ? "right" : "down")
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return override ?? direction
}

function Drawer({
  swipeDirection,
  ...props
}: DrawerPrimitive.Root.Props) {
  const resolved = useResponsiveSwipeDirection(swipeDirection)
  return (
    <DrawerPrimitive.Root
      data-slot="drawer"
      swipeDirection={resolved}
      {...props}
    />
  )
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerSwipeArea({ ...props }: DrawerPrimitive.SwipeArea.Props) {
  return <DrawerPrimitive.SwipeArea data-slot="drawer-swipe-area" {...props} />
}

const drawerBackdropClass =
  "fixed inset-0 z-50 min-h-dvh bg-surface-elements-backdrop opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:opacity-0 data-ending-style:duration-400 data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none sm:duration-400 sm:data-ending-style:duration-300 print:hidden"

function DrawerBackdrop({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-backdrop"
      data-component-item="drawer-backdrop"
      className={cn(drawerBackdropClass, className)}
      {...props}
    />
  )
}

export interface DrawerViewportProps extends DrawerPrimitive.Viewport.Props {
  insetTop?: string
}

function DrawerViewport({
  className,
  insetTop,
  style,
  ...props
}: DrawerViewportProps) {
  return (
    <DrawerPrimitive.Viewport
      data-slot="drawer-viewport"
      data-component-item="drawer-viewport"
      className={cn(
        "fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end sm:p-4 sm:pt-[calc(1rem+var(--drawer-inset-top,0px))]",
        className
      )}
      style={
        insetTop
          ? ({
              ...style,
              "--drawer-inset-top": insetTop,
            } as React.CSSProperties)
          : style
      }
      {...props}
    />
  )
}

const drawerPopupClass =
  "relative flex w-full touch-auto flex-col items-start bg-surface-main-surface-1 shadow-stronger outline-hidden forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 max-sm:rounded-t-box-10 sm:rounded-box-10 max-sm:max-h-[calc(100dvh-2rem)] sm:h-[calc(100dvh-2rem-var(--drawer-inset-top,0px))] sm:max-h-[calc(100dvh-2rem-var(--drawer-inset-top,0px))] sm:w-137.5 sm:max-w-137.5 max-sm:transform-[translateY(calc(var(--drawer-swipe-movement-y)-0.625rem*var(--nested-drawers)))_scale(calc(1-0.04*var(--nested-drawers)))] sm:transform-[translateX(calc(var(--drawer-swipe-movement-x)-27px*var(--nested-drawers)))_scale(calc(1-0.04*var(--nested-drawers)))] sm:rtl:transform-[translateX(calc(var(--drawer-swipe-movement-x)+27px*var(--nested-drawers)))_scale(calc(1-0.04*var(--nested-drawers)))] transition-[transform,visibility] duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:invisible data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms),400ms] data-swiping:duration-0 data-swiping:select-none motion-reduce:transition-none sm:duration-400 sm:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*300ms),300ms] max-sm:data-ending-style:transform-[translateY(100%)] max-sm:data-starting-style:transform-[translateY(100%)] sm:data-ending-style:transform-[translateX(calc(100%+1rem))] sm:data-starting-style:transform-[translateX(calc(100%+1rem))] sm:rtl:data-ending-style:transform-[translateX(calc(-100%-1rem))] sm:rtl:data-starting-style:transform-[translateX(calc(-100%-1rem))] after:pointer-events-none after:absolute after:inset-0 after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-450 after:ease-[cubic-bezier(0.32,0.72,0,1)] data-nested-drawer-open:after:opacity-100 motion-reduce:after:transition-none max-sm:after:rounded-t-box-10 sm:after:rounded-box-10 sm:after:duration-400 data-no-stack:[--nested-drawers:0]! data-no-stack:after:hidden"

function DrawerPopup({
  className,
  children,
  ...props
}: DrawerPrimitive.Popup.Props) {
  return (
    <DrawerPrimitive.Popup
      data-slot="drawer-popup"
      data-component-item="drawer-popup"
      className={cn(drawerPopupClass, className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="mx-auto mt-2 h-1 w-12 shrink-0 rounded-full bg-stroke-main-strong sm:hidden forced-colors:bg-[CanvasText]"
        data-component-item="drawer-grabber"
      />
      {children}
      <DrawerPrimitive.Close
        aria-label="Close"
        data-slot="drawer-corner-close"
        data-component-item="drawer-corner-close"
        render={
          <Button
            variant="ghost"
            size="small"
            shape="square"
            data-slot="drawer-corner-close"
            data-component-item="drawer-corner-close"
            data-variant="ghost"
            className="absolute end-[max(0.125rem,calc(var(--corner-box-10)-0.875rem))] top-[max(0.125rem,calc(var(--corner-box-10)-0.875rem))] rounded-8 before:absolute before:-start-1.5 before:-end-0.5 before:-top-0.5 before:-bottom-1.5 before:content-[''] max-sm:hidden"
          />
        }
      >
        <svg
          aria-hidden="true"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
          data-component-item="drawer-corner-close-icon"
        >
          <path
            d="M4.16669 4.16663L11.8334 11.8333M11.8334 4.16663L4.16669 11.8333"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </DrawerPrimitive.Close>
    </DrawerPrimitive.Popup>
  )
}

function DrawerHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      data-component-item="drawer-header"
      data-base-ui-swipe-ignore=""
      className={cn(
        "flex w-full shrink-0 flex-col gap-1 px-5 pt-5 sm:*:first:pe-[calc(max(0.125rem,calc(var(--corner-box-10)-0.875rem))+0.625rem)]",
        className
      )}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      data-component-item="drawer-title"
      className={cn("text-15-bold text-text-main-strong", className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      data-component-item="drawer-description"
      className={cn("text-15-regular text-text-main-base", className)}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  ...props
}: DrawerPrimitive.Content.Props) {
  return (
    <div
      role="presentation"
      data-component-item="drawer-scroll-area"
      className="relative flex after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none min-h-0 w-full flex-1 [[data-slot=drawer-header]+&]:mt-2"
    >
      <div
        tabIndex={-1}
        data-base-ui-swipe-ignore=""
        data-component-item="scroll-area-viewport"
        className="min-h-0 flex-1 overflow-auto overscroll-contain outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 focus-visible:rounded-box-6 base-ui-disable-scrollbar"
      >
        <div
          role="presentation"
          data-component-item="scroll-area-content"
          className="flex min-w-0 flex-col [&.flex-row]:min-w-fit [&.grid]:min-w-fit w-full min-w-0! gap-1 px-5 pt-1 pb-0.5"
        >
          <DrawerPrimitive.Content
            data-drawer-content=""
            data-slot="drawer-content"
            data-component-item="drawer-content"
            className={cn("flex w-full flex-col gap-1", className)}
            {...props}
          />
        </div>
      </div>
    </div>
  )
}

function DrawerFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      data-component-item="drawer-footer"
      data-base-ui-swipe-ignore=""
      className={cn(
        "flex w-full shrink-0 items-start justify-end gap-1.5 p-5 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]",
        className
      )}
      {...props}
    />
  )
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerVirtualKeyboardProvider(
  props: DrawerPrimitive.VirtualKeyboardProvider.Props
) {
  return <DrawerPrimitive.VirtualKeyboardProvider {...props} />
}

// Legacy compat aliases.
function DrawerOverlay(props: DrawerPrimitive.Backdrop.Props) {
  return <DrawerBackdrop {...props} />
}

const DrawerNamespace = Object.assign(Drawer, {
  Root: Drawer,
  Backdrop: DrawerBackdrop,
  Close: DrawerClose,
  Content: DrawerContent,
  Description: DrawerDescription,
  Footer: DrawerFooter,
  Header: DrawerHeader,
  Popup: DrawerPopup,
  Portal: DrawerPortal,
  Title: DrawerTitle,
  Trigger: DrawerTrigger,
  Viewport: DrawerViewport,
})

export {
  DrawerNamespace as Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPopup,
  DrawerPortal,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
  DrawerVirtualKeyboardProvider,
}
