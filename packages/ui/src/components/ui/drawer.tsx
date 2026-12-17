"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"
import { cva, type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"

const drawerViewportVariants = cva("fixed inset-0 z-50 flex", {
  variants: {
    side: {
      right: "justify-end",
      left: "justify-start",
      top: "items-start",
      bottom: "items-end",
    },
  },
  defaultVariants: {
    side: "right",
  },
})

const drawerContentVariants = cva(
  "relative z-50 flex flex-col gap-4 bg-popover p-4 text-body text-popover-foreground shadow-strong outline-none transition-transform duration-300 ease-out",
  {
    variants: {
      side: {
        right:
          "h-full w-full max-w-md rounded-l-xl border-l border-border data-starting-style:translate-x-full data-ending-style:translate-x-full",
        left: "h-full w-full max-w-md rounded-r-xl border-r border-border data-starting-style:-translate-x-full data-ending-style:-translate-x-full",
        top: "max-h-[85vh] w-full rounded-b-xl border-b border-border data-starting-style:-translate-y-full data-ending-style:-translate-y-full",
        bottom:
          "max-h-[85vh] w-full rounded-t-xl border-t border-border data-starting-style:translate-y-full data-ending-style:translate-y-full",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

export type DrawerSide = NonNullable<
  VariantProps<typeof drawerContentVariants>["side"]
>

function Drawer({
  swipeDirection = "right",
  ...props
}: DrawerPrimitive.Root.Props) {
  return (
    <DrawerPrimitive.Root
      data-slot="drawer"
      swipeDirection={swipeDirection}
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

function DrawerSwipeArea({
  className,
  ...props
}: DrawerPrimitive.SwipeArea.Props) {
  return (
    <DrawerPrimitive.SwipeArea
      data-slot="drawer-swipe-area"
      className={className}
      {...props}
    />
  )
}

function DrawerOverlay({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-backdrop duration-200 supports-backdrop-filter:backdrop-blur-xs",
        "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: DrawerPrimitive.Popup.Props & {
  side?: DrawerSide
  showCloseButton?: boolean
}) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        className={drawerViewportVariants({ side })}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          data-side={side}
          className={cn(drawerContentVariants({ side }), className)}
          {...props}
        >
          <DrawerPrimitive.Content
            data-slot="drawer-content-body"
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto"
          >
            {children}
          </DrawerPrimitive.Content>
          {showCloseButton && (
            <DrawerPrimitive.Close
              data-slot="drawer-close"
              render={
                <Button
                  variant="ghost"
                  size="small"
                  shape="square"
                  className="absolute top-3 right-3"
                  aria-label="Close"
                />
              }
            >
              <XIcon aria-hidden="true" />
            </DrawerPrimitive.Close>
          )}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex flex-col gap-1.5 pr-10", className)}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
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
      className={cn("text-body-lg-strong text-foreground", className)}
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
      className={cn("text-body text-muted-foreground", className)}
      {...props}
    />
  )
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

export {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerTrigger,
  drawerContentVariants,
  drawerViewportVariants,
}
