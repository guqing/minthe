"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/cn"

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager
const defaultToastManager = createToastManager()

type ToastManager = ReturnType<typeof createToastManager>

const toast = {
  add: defaultToastManager.add,
  close: defaultToastManager.close,
  update: defaultToastManager.update,
  promise: defaultToastManager.promise,
}

function ToastProvider({
  toastManager = defaultToastManager,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastPrimitive.Provider
      data-slot="toast-provider"
      toastManager={toastManager}
      {...props}
    />
  )
}

function ToastViewport({
  className,
  ...props
}: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      data-component="toast"
      className={cn(
        "fixed right-4 bottom-4 isolate z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 outline-none",
        className
      )}
      {...props}
    />
  )
}

function Toast({ className, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "relative flex w-full flex-col rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-toast transition-[opacity,transform] duration-200 ease-out",
        "data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0",
        "data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0",
        "data-[limited]:opacity-0",
        "data-[type=error]:border-destructive-border",
        "data-[type=success]:border-success-border",
        "data-[type=warning]:border-warning-border",
        "data-[type=info]:border-info-border",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn("flex w-full items-start gap-3", className)}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-body-lg-strong text-foreground", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({ className, ...props }: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn(
        "inline-flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-md bg-secondary px-2 text-meta whitespace-nowrap text-secondary-foreground shadow-weak transition-colors outline-none select-none",
        "hover:bg-secondary-hover focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  "aria-label": ariaLabel = "Close notification",
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none",
        "hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  )
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

function Toaster({
  className,
  swipeDirection = ["down", "right"],
  ...props
}: {
  className?: string
  swipeDirection?: ToastPrimitive.Root.Props["swipeDirection"]
} & Omit<ToastPrimitive.Portal.Props, "children">) {
  const { toasts } = ToastPrimitive.useToastManager()

  return (
    <ToastPortal {...props}>
      <ToastViewport className={className}>
        {toasts.map((toastItem) => (
          <Toast
            key={toastItem.id}
            toast={toastItem}
            swipeDirection={swipeDirection}
          >
            <ToastContent>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                {toastItem.title != null ? <ToastTitle /> : null}
                {toastItem.description != null ? <ToastDescription /> : null}
              </div>
              {toastItem.actionProps?.children != null ? <ToastAction /> : null}
              <ToastClose />
            </ToastContent>
          </Toast>
        ))}
      </ToastViewport>
    </ToastPortal>
  )
}

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Toaster,
  createToastManager,
  toast,
  defaultToastManager,
  useToastManager,
}

export type { ToastManager }
