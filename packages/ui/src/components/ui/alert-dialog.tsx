"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import { cn } from "@/lib/cn"

const alertDialogBackdropClass =
  "fixed inset-0 z-50 min-h-dvh bg-surface-elements-backdrop transition-opacity duration-70 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:opacity-0 data-ending-style:duration-120 data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0)] data-starting-style:opacity-0 motion-reduce:transition-none print:hidden"

const alertDialogPopupClass =
  "relative flex max-h-full w-100 max-w-full translate-y-[calc(-0.625rem*var(--nested-dialogs))] scale-[calc(1-0.04*var(--nested-dialogs))] flex-col items-start rounded-box-8 bg-surface-main-surface-0 shadow-strong outline-hidden transition-[opacity,scale,translate] duration-[70ms,250ms,250ms] ease-[cubic-bezier(0.23,1,0.32,1),cubic-bezier(0.22,1,0.36,1),cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,scale,translate] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-8 after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-150 after:ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-[120ms,150ms,150ms] data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0),cubic-bezier(0.32,0,0.67,0),cubic-bezier(0.32,0,0.67,0)] data-nested-dialog-open:after:opacity-100 data-no-stack:[--nested-dialogs:0]! data-no-stack:after:hidden data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:transition-none motion-reduce:after:transition-none forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
  return (
    <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
  )
}

function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) {
  return (
    <AlertDialogPrimitive.Trigger
      data-slot="alert-dialog-trigger"
      {...props}
    />
  )
}

function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogBackdrop({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-backdrop"
      data-component-item="alert-dialog-backdrop"
      className={cn(alertDialogBackdropClass, className)}
      {...props}
    />
  )
}

function AlertDialogViewport({
  className,
  ...props
}: AlertDialogPrimitive.Viewport.Props) {
  return (
    <AlertDialogPrimitive.Viewport
      data-slot="alert-dialog-viewport"
      data-component-item="alert-dialog-viewport"
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4 data-ending-style:pointer-events-none",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogPopup({
  className,
  ...props
}: AlertDialogPrimitive.Popup.Props) {
  return (
    <AlertDialogPrimitive.Popup
      data-slot="alert-dialog-popup"
      data-component-item="alert-dialog-popup"
      className={cn(alertDialogPopupClass, className)}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-content"
      data-component-item="alert-dialog-content"
      className={cn(
        "flex min-h-0 w-full flex-col gap-1 overflow-y-auto px-4 pt-4",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: AlertDialogPrimitive.Title.Props) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      data-component-item="alert-dialog-title"
      className={cn("text-15-bold text-text-main-strong", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: AlertDialogPrimitive.Description.Props) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      data-component-item="alert-dialog-description"
      className={cn("text-15-regular text-text-main-base", className)}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      data-component-item="alert-dialog-footer"
      className={cn("flex w-full justify-end gap-1.5 p-4", className)}
      {...props}
    />
  )
}

function AlertDialogClose({ ...props }: AlertDialogPrimitive.Close.Props) {
  return (
    <AlertDialogPrimitive.Close data-slot="alert-dialog-close" {...props} />
  )
}

// Backwards-compatible aliases for the older shadcn-style API.
function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return <AlertDialogBackdrop className={className} {...props} />
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  )
}

function AlertDialogAction(props: AlertDialogPrimitive.Close.Props) {
  return <AlertDialogClose {...props} />
}

function AlertDialogCancel(props: AlertDialogPrimitive.Close.Props) {
  return <AlertDialogClose {...props} />
}

const AlertDialogNamespace = Object.assign(AlertDialog, {
  Root: AlertDialog,
  Backdrop: AlertDialogBackdrop,
  Close: AlertDialogClose,
  Content: AlertDialogContent,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Popup: AlertDialogPopup,
  Portal: AlertDialogPortal,
  Title: AlertDialogTitle,
  Trigger: AlertDialogTrigger,
  Viewport: AlertDialogViewport,
})

export {
  AlertDialogNamespace as AlertDialog,
  AlertDialogAction,
  AlertDialogBackdrop,
  AlertDialogCancel,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogViewport,
}
