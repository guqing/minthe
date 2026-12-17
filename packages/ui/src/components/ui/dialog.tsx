"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button, type ButtonVariant } from "@/components/ui/button"

export type DialogVariant = "default" | "announcement" | "document"

type DialogContextValue = {
  variant: DialogVariant
  mintlifyPopup: boolean
}

const DialogContext = React.createContext<DialogContextValue>({
  variant: "default",
  mintlifyPopup: false,
})

const dialogBackdropClass =
  "fixed inset-0 z-50 min-h-dvh bg-surface-elements-backdrop transition-opacity duration-70 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:opacity-0 data-ending-style:duration-120 data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0)] data-starting-style:opacity-0 motion-reduce:transition-none print:hidden"

const dialogPopupBaseClass =
  "relative flex max-w-full translate-y-[calc(-0.625rem*var(--nested-dialogs))] scale-[calc(1-0.04*var(--nested-dialogs))] flex-col items-start rounded-box-8 bg-surface-main-surface-0 shadow-[var(--shadow-part-layer-3),var(--shadow-part-layer-2),var(--shadow-part-layer-1),var(--shadow-part-border)] outline-hidden transition-[opacity,scale,translate] duration-[70ms,250ms,250ms] ease-[cubic-bezier(0.23,1,0.32,1),cubic-bezier(0.22,1,0.36,1),cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,scale,translate] before:pointer-events-none before:absolute before:inset-0 before:rounded-box-8 before:shadow-(--shadow-part-inset) after:pointer-events-none after:absolute after:inset-0 after:rounded-box-8 after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-150 after:ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:scale-98 data-ending-style:opacity-0 data-ending-style:duration-[120ms,150ms,150ms] data-ending-style:ease-[cubic-bezier(0.32,0,0.67,0),cubic-bezier(0.32,0,0.67,0),cubic-bezier(0.32,0,0.67,0)] data-nested-dialog-open:after:opacity-100 data-no-stack:[--nested-dialogs:0]! data-no-stack:after:hidden data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:transition-none motion-reduce:after:transition-none forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

const dialogPopupVariantClass: Record<DialogVariant, string> = {
  default: "max-h-[min(28.125rem,calc(100dvh-2rem))] w-100",
  announcement:
    "max-h-[min(28.125rem,calc(100dvh-2rem))] w-100 pointer-events-auto",
  document: "max-h-[min(50rem,calc(100dvh-2rem))] w-143.75 overflow-hidden",
}

export interface DialogProps extends DialogPrimitive.Root.Props {
  variant?: DialogVariant
}

function Dialog({ variant = "default", ...props }: DialogProps) {
  const modality =
    variant === "announcement"
      ? (props.modal ?? false)
      : props.modal
  const pointerDismissal =
    variant === "announcement"
      ? (props.disablePointerDismissal ?? true)
      : props.disablePointerDismissal
  return (
    <DialogContext.Provider value={{ variant, mintlifyPopup: false }}>
      <DialogPrimitive.Root
        data-slot="dialog"
        {...props}
        modal={modality}
        disablePointerDismissal={pointerDismissal}
      />
    </DialogContext.Provider>
  )
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  const { variant } = React.useContext(DialogContext)
  if (variant === "announcement") {
    return null
  }
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-backdrop"
      data-component-item="dialog-backdrop"
      className={cn(dialogBackdropClass, className)}
      {...props}
    />
  )
}

function DialogViewport({
  className,
  children,
  ...props
}: DialogPrimitive.Viewport.Props) {
  return (
    <DialogPrimitive.Viewport
      data-slot="dialog-viewport"
      data-component-item="dialog-viewport"
      className={cn(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain has-data-[variant=announcement]:pointer-events-none data-ending-style:pointer-events-none",
        className
      )}
      {...props}
    >
      <div className="flex min-h-full items-center justify-center p-4 has-[>[data-variant=announcement]]:items-end has-[>[data-variant=announcement]]:justify-end">
        {children}
      </div>
    </DialogPrimitive.Viewport>
  )
}

function DialogCornerClose() {
  const { variant } = React.useContext(DialogContext)
  return (
    <DialogPrimitive.Close
      aria-label="Close"
      data-slot="dialog-corner-close"
      data-component-item="dialog-corner-close"
      render={
        <Button
          variant="ghost"
          size="small"
          shape="square"
          data-slot="dialog-corner-close"
          data-component-item="dialog-corner-close"
          data-variant="ghost"
          className={cn(
            "absolute before:absolute before:-start-1 before:-end-0.5 before:-top-0.5 before:-bottom-1 before:content-['']",
            variant === "announcement"
              ? "-end-2 -top-2 rounded-full in-[[data-variant=announcement]:has([data-slot=dialog-dismiss])]:hidden"
              : "end-[max(0.125rem,calc(var(--corner-box-8)-0.875rem))] top-[max(0.125rem,calc(var(--corner-box-8)-0.875rem))]"
          )}
        />
      }
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
        data-component-item="dialog-corner-close-icon"
      >
        <path
          d="M4.16669 4.16663L11.8334 11.8333M11.8334 4.16663L4.16669 11.8333"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      </svg>
    </DialogPrimitive.Close>
  )
}

function DialogPopup({
  className,
  children,
  ...props
}: DialogPrimitive.Popup.Props) {
  const { variant } = React.useContext(DialogContext)
  return (
    <DialogContext.Provider value={{ variant, mintlifyPopup: true }}>
      <DialogPrimitive.Popup
        data-slot="dialog-popup"
        data-component-item="dialog-popup"
        data-variant={variant}
        className={cn(
          dialogPopupBaseClass,
          dialogPopupVariantClass[variant],
          className
        )}
        {...props}
      >
        {children}
        <DialogCornerClose />
      </DialogPrimitive.Popup>
    </DialogContext.Provider>
  )
}

function DialogMedia({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="dialog-media"
      data-component-item="dialog-media"
      className={cn(
        "pointer-events-none relative h-39 w-full shrink-0 overflow-hidden rounded-t-box-8 bg-surface-main-surface-sunken-1 [&_img]:size-full [&_img]:object-cover [&_svg]:size-full [&_svg]:object-cover [&_video]:size-full [&_video]:object-cover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function DialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { mintlifyPopup } = React.useContext(DialogContext)
  return (
    <div
      data-slot="dialog-header"
      data-component-item={mintlifyPopup ? "dialog-header" : undefined}
      className={cn(
        mintlifyPopup
          ? "flex w-full shrink-0 flex-col gap-1 px-4 pe-[calc(max(0.125rem,calc(var(--corner-box-8)-0.875rem))+1.875rem)] pt-4 in-data-[variant=announcement]:pe-4 in-data-[variant=document]:h-9 in-data-[variant=document]:flex-row in-data-[variant=document]:items-center in-data-[variant=document]:gap-1.5 in-data-[variant=document]:bg-surface-main-surface-sunken-1 in-data-[variant=document]:pe-[calc(max(0.25rem,calc(var(--corner-box-8)-0.875rem))+2.25rem)] in-data-[variant=document]:pt-0 in-data-[variant=document]:[print-color-adjust:exact]"
          : "flex flex-col gap-1.5",
        className
      )}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { mintlifyPopup } = React.useContext(DialogContext)
  return (
    <div
      data-slot="dialog-footer"
      data-component-item={mintlifyPopup ? "dialog-footer" : undefined}
      className={cn(
        mintlifyPopup
          ? "flex w-full shrink-0 justify-end gap-1.5 p-4"
          : "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  const { mintlifyPopup } = React.useContext(DialogContext)
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      data-component-item={mintlifyPopup ? "dialog-title" : undefined}
      className={cn(
        mintlifyPopup
          ? "text-15-bold text-text-main-strong in-[[data-variant=document]_[data-slot=dialog-header]]:max-w-full in-[[data-variant=document]_[data-slot=dialog-header]]:shrink-0 in-[[data-variant=document]_[data-slot=dialog-header]]:truncate in-[[data-variant=document]_[data-slot=dialog-header]]:text-14-regular"
          : "text-body-lg-strong text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  const { mintlifyPopup } = React.useContext(DialogContext)
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      data-component-item={mintlifyPopup ? "dialog-description" : undefined}
      className={cn(
        mintlifyPopup
          ? "text-15-regular text-text-main-base in-[[data-variant=document]_[data-slot=dialog-header]]:min-w-0 in-[[data-variant=document]_[data-slot=dialog-header]]:shrink-4 in-[[data-variant=document]_[data-slot=dialog-header]]:truncate in-[[data-variant=document]_[data-slot=dialog-header]]:text-14-regular in-[[data-variant=document]_[data-slot=dialog-header]]:text-text-main-weak"
          : "text-body text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean
}) {
  const { mintlifyPopup } = React.useContext(DialogContext)

  if (mintlifyPopup) {
    return (
      <div
        role="presentation"
        data-component-item="dialog-scroll-area"
        className="relative flex after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none min-h-0 w-full flex-1 not-in-data-[variant=document]:[[data-slot=dialog-header]+&]:mt-4"
      >
        <div
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-auto overscroll-contain outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 focus-visible:rounded-box-6 base-ui-disable-scrollbar"
          data-component-item="scroll-area-viewport"
        >
          <div
            role="presentation"
            data-slot="dialog-content"
            data-component-item="dialog-content"
            className={cn(
              "flex min-w-0 flex-col [&.flex-row]:min-w-fit [&.grid]:min-w-fit w-full min-w-0! gap-1 px-4 pt-1 pb-0.5 in-data-[variant=document]:pt-4",
              className
            )}
            {...(props as React.ComponentProps<"div">)}
          >
            {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-body text-popover-foreground shadow-strong outline-none sm:max-w-sm",
          "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                size="small"
                shape="square"
                className="absolute top-2 right-2"
                aria-label="Close"
              />
            }
          >
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

export interface DialogDismissProps
  extends Omit<DialogPrimitive.Close.Props, "children" | "render"> {
  children?: React.ReactNode
  variant?: ButtonVariant
}

function DialogDismiss({
  children = "Dismiss",
  variant = "secondary",
  ...props
}: DialogDismissProps) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-dismiss"
      data-component-item="dialog-dismiss"
      data-variant={variant}
      render={
        <Button
          variant={variant}
          size="base"
          data-slot="dialog-dismiss"
          data-component-item="dialog-dismiss"
          data-variant={variant}
        />
      }
      {...props}
    >
      {children}
    </DialogPrimitive.Close>
  )
}

// Legacy compat: old shadcn-style overlay export.
function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-backdrop duration-100 supports-backdrop-filter:backdrop-blur-xs",
        "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

const DialogNamespace = Object.assign(Dialog, {
  Root: Dialog,
  Backdrop: DialogBackdrop,
  Close: DialogClose,
  Content: DialogContent,
  Description: DialogDescription,
  Footer: DialogFooter,
  Header: DialogHeader,
  Popup: DialogPopup,
  Portal: DialogPortal,
  Title: DialogTitle,
  Trigger: DialogTrigger,
  Viewport: DialogViewport,
})

export {
  DialogNamespace as Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogOverlay,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
}
