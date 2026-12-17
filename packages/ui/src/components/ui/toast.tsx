"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { cn } from "@/lib/cn"
import { Button, type ButtonProps } from "@/components/ui/button"

export type ToastVariant =
  | "default"
  | "destructive"
  | "success"
  | "warning"
  | "info"

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"

export const TOAST_POSITIONS: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
]

export type ToastActionOptions = {
  label: string
  onClick: () => void
}

export type ToastOptions = {
  variant?: ToastVariant
  position?: ToastPosition
  timeout?: number
  action?: ToastActionOptions
  dismissLabel?: string
  id?: string
  onClose?: () => void
  onRemove?: () => void
}

export type ToastUpdateOptions = {
  message?: string
  variant?: ToastVariant
  position?: ToastPosition
  timeout?: number
  onClose?: () => void
  onRemove?: () => void
  /** Legacy Base UI style. */
  title?: React.ReactNode
  description?: React.ReactNode
}

export type ToastData = {
  variant?: ToastVariant
  position?: ToastPosition
  action?: ToastActionOptions
  dismissLabel?: string
}

const createToastManager = ToastPrimitive.createToastManager<ToastData>
const defaultToastManager = createToastManager()

type BaseManager = ReturnType<typeof createToastManager>

export type ToastManager = {
  add: (options: ToastManagerAddInput) => string
  update: (id: string, options: ToastUpdateOptions) => void
  close: (id?: string) => void
  toasts: ReturnType<typeof ToastPrimitive.useToastManager<ToastData>>["toasts"]
  promise: BaseManager["promise"]
}

type ToastManagerAddInput = ToastOptions & {
  message?: string
  data?: ToastData
  title?: React.ReactNode
  description?: React.ReactNode
  type?: string
  actionProps?: React.ComponentPropsWithoutRef<"button">
}

let defaultToastPosition: ToastPosition = "bottom-right"

const stackBaseClass =
  "pointer-events-none fixed z-60 outline-hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 right-[max(1rem,env(safe-area-inset-right))] left-[max(1rem,env(safe-area-inset-left))]"

const toastStackClass: Record<ToastPosition, string> = {
  "top-left":
    "sm:w-125 top-[max(1rem,env(safe-area-inset-top))] sm:right-auto",
  "top-center":
    "sm:w-125 top-[max(1rem,env(safe-area-inset-top))] sm:right-auto sm:left-1/2 sm:-translate-x-1/2",
  "top-right":
    "sm:w-125 top-[max(1rem,env(safe-area-inset-top))] sm:left-auto",
  "bottom-left":
    "sm:w-125 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-auto",
  "bottom-center":
    "sm:w-125 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-auto sm:left-1/2 sm:-translate-x-1/2",
  "bottom-right":
    "sm:w-125 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:left-auto",
}

const toastViewportClass =
  "pointer-events-none fixed start-0 top-0 z-60 size-0 outline-hidden focus-visible:inset-0 focus-visible:size-auto print:hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

const toastRootBaseClass =
  "group/toast pointer-events-auto absolute inset-x-0 w-full touch-auto rounded-box-8 outline-hidden data-swiping:select-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 z-[calc(1000-var(--toast-index))] h-(--height) [--gap:0.375rem] [--peek:0.5rem] [--scale:calc(max(0,1-var(--toast-index)*0.1))] [--shrink:calc(1-var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] data-expanded:h-(--toast-height) data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))] transition-[transform,opacity,height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none after:absolute after:inset-x-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] focus-visible:shadow-focus-ring data-limited:pointer-events-none data-limited:opacity-0 data-ending-style:opacity-0"

const toastRootBottomClass =
  "data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] origin-bottom bottom-0 [--offset-y:calc(var(--toast-offset-y)*-1+var(--toast-index)*var(--gap)*-1+var(--toast-swipe-movement-y))] transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-var(--toast-index)*var(--peek)-var(--shrink)*var(--height)))_scale(var(--scale))] after:top-full data-starting-style:transform-[translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(150%)] data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))] data-expanded:data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]"

const toastRootTopClass =
  "data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] origin-top top-0 [--offset-y:calc(var(--toast-offset-y)+var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y))] transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+var(--toast-index)*var(--peek)+var(--shrink)*var(--height)))_scale(var(--scale))] after:bottom-full data-starting-style:transform-[translateY(-150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(-150%)] data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))] data-expanded:data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]"

const toastCardClass =
  "relative overflow-hidden rounded-box-8 bg-surface-main-surface-3 text-text-main-strong shadow-[var(--shadow-part-layer-4),var(--shadow-part-layer-3),var(--shadow-part-layer-2),var(--shadow-part-layer-1),var(--shadow-part-border)] after:pointer-events-none after:absolute after:inset-0 after:rounded-box-8 after:shadow-(--shadow-part-inset) forced-colors:border"

const toastIconTint: Record<ToastVariant, string> = {
  default: "text-icon-main-base",
  destructive: "text-icon-alert-destructive",
  success: "text-icon-alert-success",
  warning: "text-icon-alert-warning",
  info: "text-icon-alert-info",
}

function ToastGlyph({ variant }: { variant: ToastVariant }) {
  if (variant === "success") {
    return (
      <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
        <path
          clipRule="evenodd"
          d="M4.43649 2.5C4.22194 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02483 17.5 4.22187 17.5 4.43641 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02485 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM13.3559 8.70377C13.6 8.45969 13.6 8.06397 13.3559 7.81989C13.1118 7.57581 12.7161 7.57581 12.472 7.81989L9.16398 11.1279L7.93926 9.90322C7.69518 9.65914 7.29945 9.65914 7.05537 9.90322C6.8113 10.1473 6.8113 10.543 7.05537 10.7871L8.72204 12.4538C8.96612 12.6978 9.36185 12.6978 9.60592 12.4538L13.3559 8.70377Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    )
  }
  if (variant === "destructive") {
    return (
      <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
        <path
          clipRule="evenodd"
          d="M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02484 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.94195 7.05806C7.69787 6.81398 7.30214 6.81398 7.05806 7.05806C6.81398 7.30214 6.81398 7.69786 7.05806 7.94194L9.11612 10L7.05806 12.0581C6.81398 12.3021 6.81398 12.6979 7.05806 12.9419C7.30214 13.186 7.69787 13.186 7.94195 12.9419L10 10.8839L12.0581 12.9419C12.3021 13.186 12.6979 13.186 12.9419 12.9419C13.186 12.6979 13.186 12.3021 12.9419 12.0581L10.8839 10L12.9419 7.94194C13.186 7.69786 13.186 7.30214 12.9419 7.05806C12.6979 6.81398 12.3021 6.81398 12.0581 7.05806L10 9.11612L7.94195 7.05806Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    )
  }
  if (variant === "warning") {
    return (
      <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
        <path
          clipRule="evenodd"
          d="M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02484 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.2978 9.37519C6.95262 9.37519 6.6728 9.65501 6.6728 10.0002C6.6728 10.3454 6.95262 10.6252 7.2978 10.6252H12.7083C13.0535 10.6252 13.3333 10.3454 13.3333 10.0002C13.3333 9.65501 13.0535 9.37519 12.7083 9.37519H7.2978Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    )
  }
  if (variant === "info") {
    return (
      <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
        <path
          clipRule="evenodd"
          d="M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        d="M14.375 16.25C14.7202 16.25 15 16.5298 15 16.875C15 17.2202 14.7202 17.5 14.375 17.5H5.625C5.27982 17.5 5 17.2202 5 16.875C5 16.5298 5.27982 16.25 5.625 16.25H14.375Z"
        fill="currentColor"
      />
      <path
        d="M3.125 5C3.47018 5 3.75 5.27982 3.75 5.625V14.375C3.75 14.7202 3.47018 15 3.125 15C2.77982 15 2.5 14.7202 2.5 14.375V5.625C2.5 5.27982 2.77982 5 3.125 5Z"
        fill="currentColor"
      />
      <path
        d="M16.875 5C17.2202 5 17.5 5.27982 17.5 5.625V14.375C17.5 14.7202 17.2202 15 16.875 15C16.5298 15 16.25 14.7202 16.25 14.375V5.625C16.25 5.27982 16.5298 5 16.875 5Z"
        fill="currentColor"
      />
      <path
        d="M12.7083 5.83333C13.5137 5.83333 14.1667 6.48625 14.1667 7.29167V12.7083C14.1667 13.5137 13.5137 14.1667 12.7083 14.1667H7.29167C6.48625 14.1667 5.83333 13.5137 5.83333 12.7083V7.29167C5.83333 6.48625 6.48625 5.83333 7.29167 5.83333H12.7083Z"
        fill="currentColor"
      />
      <path
        d="M14.375 2.5C14.7202 2.5 15 2.77982 15 3.125C15 3.47018 14.7202 3.75 14.375 3.75H5.625C5.27982 3.75 5 3.47018 5 3.125C5 2.77982 5.27982 2.5 5.625 2.5H14.375Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ToastProvider({
  timeout = 0,
  limit,
  toastManager = defaultToastManager,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastPrimitive.Provider
      data-slot="toast-provider"
      toastManager={toastManager}
      timeout={timeout}
      limit={limit}
      {...props}
    />
  )
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

function ToastViewport({
  className,
  position = "bottom-right",
  ...props
}: ToastPrimitive.Viewport.Props & { position?: ToastPosition }) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      data-component-item="toast-viewport"
      data-position={position}
      className={cn(
        "pointer-events-none fixed z-60 outline-hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        stackBaseClass,
        toastStackClass[position],
        className
      )}
      {...props}
    />
  )
}

function ToastList({
  position = "bottom-right",
  children,
}: {
  position?: ToastPosition
  children?: React.ReactNode
}) {
  const { toasts } = useToastManager()
  const items = toasts.filter((item) => (item.data?.position ?? position) === position)
  return (
    <div
      data-component-item="toast-stack"
      data-position={position}
      className={cn(stackBaseClass, toastStackClass[position])}
    >
      {children ??
        items.map((item, stackIndex) => (
          <ToastRoot
            key={item.id}
            toast={item as ToastPrimitive.Root.Props["toast"]}
            stackIndex={stackIndex}
          />
        ))}
    </div>
  )
}

type ToastRootProps = Omit<ToastPrimitive.Root.Props, "toast"> & {
  toast: ToastPrimitive.Root.Props["toast"] & {
    data?: ToastData
    title?: React.ReactNode
    description?: React.ReactNode
    actionProps?: React.ComponentPropsWithoutRef<"button">
  }
  stackIndex?: number
}

function ToastRoot({
  toast: toastItem,
  stackIndex = 0,
  className,
  children,
  ...props
}: ToastRootProps) {
  const variant: ToastVariant = toastItem.data?.variant ?? "default"
  const position: ToastPosition =
    toastItem.data?.position ?? defaultToastPosition
  const action = toastItem.data?.action
  const dismissLabel = toastItem.data?.dismissLabel ?? "Dismiss"
  const hasAction = Boolean(action ?? toastItem.actionProps)
  const isTop = position.startsWith("top")
  const timeout = toastItem.timeout ?? 5000

  return (
    <ToastPrimitive.Root
      data-slot="toast"
      data-component-item="toast"
      data-variant={variant}
      data-position={position}
      className={cn(
        toastRootBaseClass,
        isTop ? toastRootTopClass : toastRootBottomClass,
        className
      )}
      {...props}
      toast={toastItem}
    >
      {children ?? (
        <div
          data-slot="toast-card"
          data-component-item="toast-card"
          className={toastCardClass}
        >
          <ToastPrimitive.Content
            data-component-item="toast-content"
            data-behind={stackIndex > 0 ? "" : undefined}
            className={cn(
              "relative flex min-w-0 items-start gap-2.5 ps-2.5 pe-2 pt-2.5 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              stackIndex > 0
                ? "pb-2.5 opacity-0 data-expanded:opacity-100"
                : hasAction
                  ? "pb-2.5 opacity-100"
                  : "pb-3.5 opacity-100"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex shrink-0 items-center justify-center py-0.5 [&_svg]:size-5",
                toastIconTint[variant]
              )}
              data-component-item="toast-icon"
              data-slot="toast-icon"
            >
              <ToastGlyph variant={variant} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
              <ToastPrimitive.Title
                data-component-item="toast-title"
                className="w-full text-15-bold wrap-break-word"
              />
              {toastItem.description != null ? (
                <ToastPrimitive.Description
                  data-component-item="toast-description"
                  className="text-13-regular text-text-main-base"
                />
              ) : null}
              {hasAction ? (
                <div
                  data-component-item="toast-actions"
                  className="flex flex-wrap items-start gap-1.5"
                >
                  {action ? (
                    <ToastPrimitive.Action
                      data-component-item="toast-action"
                      data-variant="primary"
                      render={
                        <Button
                          variant="primary"
                          size="small"
                          data-component-item="toast-action"
                          data-variant="primary"
                        >
                          {action.label}
                        </Button>
                      }
                      onClick={action.onClick}
                    />
                  ) : toastItem.actionProps ? (
                    <ToastPrimitive.Action
                      data-component-item="toast-action"
                      data-variant="primary"
                      render={
                        <Button
                          variant="primary"
                          size="small"
                          data-component-item="toast-action"
                          data-variant="primary"
                        >
                          {toastItem.actionProps.children}
                        </Button>
                      }
                    />
                  ) : null}
                  <ToastPrimitive.Close
                    aria-hidden="true"
                    data-component-item="toast-close"
                    data-variant="ghost"
                    render={
                      <Button
                        variant="ghost"
                        size="small"
                        data-component-item="toast-close"
                        data-variant="ghost"
                      >
                        {dismissLabel}
                      </Button>
                    }
                  />
                </div>
              ) : null}
            </div>
          </ToastPrimitive.Content>
          {!hasAction ? (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-surface-main-surface-0 select-none forced-colors:bg-[GrayText]"
                data-component-item="toast-progress-track"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-surface-brand-weak select-none ltr:origin-left rtl:origin-right forced-colors:bg-[Highlight] animate-toast-progress group-data-expanded/toast:[animation-play-state:paused] group-data-swiping/toast:[animation-play-state:paused] group-data-window-blurred/toast:[animation-play-state:paused]"
                data-component-item="toast-progress-indicator"
                style={{ animationDuration: `${timeout || 5000}ms` }}
              />
            </>
          ) : null}
        </div>
      )}
    </ToastPrimitive.Root>
  )
}

// Kept as an alias for the previous shadcn-style component name.
function Toast(props: ToastRootProps) {
  return <ToastRoot {...props} />
}

function ToastContent({
  className,
  ...props
}: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      data-component-item="toast-content"
      className={cn("flex w-full items-start gap-3", className)}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      data-component-item="toast-title"
      className={cn("text-15-bold text-text-main-strong", className)}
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
      data-component-item="toast-description"
      className={cn("text-meta-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      data-component-item="toast-action"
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
      data-component-item="toast-close"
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
      {children}
    </ToastPrimitive.Close>
  )
}

// Active Toaster registry: only the last mounted Toaster renders the stack.
const toasterListeners = new Set<() => void>()
let activeToasterId: symbol | null = null
const activeToasterIds: symbol[] = []

function subscribeToaster(listener: () => void) {
  toasterListeners.add(listener)
  return () => toasterListeners.delete(listener)
}

function getActiveToasterSnapshot() {
  return activeToasterId
}

function useIsActiveToaster(id: symbol) {
  return React.useSyncExternalStore(
    subscribeToaster,
    () => getActiveToasterSnapshot() === id,
    () => true
  )
}

export interface ToasterProps {
  limit?: number
  position?: ToastPosition
}

function Toaster({ limit = 5, position = "bottom-right" }: ToasterProps) {
  const id = React.useMemo(() => Symbol("toaster"), [])
  const isActive = useIsActiveToaster(id)

  React.useEffect(() => {
    activeToasterIds.push(id)
    activeToasterId = id
    defaultToastPosition = position
    toasterListeners.forEach((listener) => listener())
    return () => {
      const index = activeToasterIds.indexOf(id)
      if (index >= 0) activeToasterIds.splice(index, 1)
      activeToasterId = activeToasterIds[activeToasterIds.length - 1] ?? null
      toasterListeners.forEach((listener) => listener())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  React.useEffect(() => {
    defaultToastPosition = position
  }, [position])

  if (!isActive) {
    return null
  }

  return (
    <ToastProvider limit={limit} timeout={0}>
      <ToastPrimitive.Portal data-slot="toast-portal">
        <ToasterViewport position={position} />
      </ToastPrimitive.Portal>
    </ToastProvider>
  )
}

function ToasterViewport({ position }: { position: ToastPosition }) {
  const { toasts } = useToastManager()
  const frontmost = toasts[0]
  const frontmostHeight = frontmost?.height
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      data-component-item="toast-viewport"
      className={toastViewportClass}
      style={
        frontmostHeight
          ? ({
              "--toast-frontmost-height": `${frontmostHeight}px`,
            } as React.CSSProperties)
          : undefined
      }
    >
      <style>{`@keyframes minthe-toast-progress{from{transform:scaleX(1)}to{transform:scaleX(0)}}.animate-toast-progress{animation-name:minthe-toast-progress;animation-timing-function:linear;animation-fill-mode:forwards}`}</style>
      {TOAST_POSITIONS.map((pos) => (
        <ToasterStack key={pos} position={pos} fallback={position} />
      ))}
    </ToastPrimitive.Viewport>
  )
}

function ToasterStack({
  position,
  fallback,
}: {
  position: ToastPosition
  fallback: ToastPosition
}) {
  const { toasts } = useToastManager()
  const items = toasts.filter(
    (item) => (item.data?.position ?? fallback) === position
  )
  return (
    <div
      data-component-item="toast-stack"
      data-position={position}
      className={cn(stackBaseClass, toastStackClass[position])}
    >
      {items.map((item, stackIndex) => (
        <ToastRoot
          key={item.id}
          toast={item as ToastRootProps["toast"]}
          stackIndex={stackIndex}
        />
      ))}
    </div>
  )
}

function normalizeTimeout(options: { timeout?: number; action?: unknown; actionProps?: unknown }) {
  if (options.timeout !== undefined) return options.timeout
  return options.action || options.actionProps ? 0 : 5000
}

function addToast(options: ToastManagerAddInput): string {
  const isMintlify = options.message !== undefined || options.variant !== undefined
  if (!isMintlify && options.title !== undefined) {
    const legacyVariant: ToastVariant =
      options.data?.variant ??
      (options.type === "error"
        ? "destructive"
        : options.type === "success" ||
            options.type === "warning" ||
            options.type === "info" ||
            options.type === "destructive"
          ? options.type
          : "default")
    return defaultToastManager.add({
      title: options.title,
      description: options.description,
      actionProps: options.actionProps,
      type: options.type,
      timeout: normalizeTimeout(options),
      id: options.id,
      onClose: options.onClose,
      onRemove: options.onRemove,
      priority: options.actionProps ? "high" : "low",
      data: {
        variant: legacyVariant,
        position: options.data?.position,
      },
    } as never)
  }

  const variant = options.variant ?? options.data?.variant ?? "default"
  return defaultToastManager.add({
    title: options.message ?? options.title,
    type: variant,
    timeout: normalizeTimeout(options),
    id: options.id,
    onClose: options.onClose,
    onRemove: options.onRemove,
    priority: options.action ? "high" : options.actionProps ? "high" : "low",
    actionProps: options.actionProps,
    data: {
      variant,
      position: options.position ?? options.data?.position,
      action: options.action,
      dismissLabel: options.dismissLabel,
    },
  } as never)
}

function closeToast(id?: string) {
  return defaultToastManager.close(id)
}

function updateToast(id: string, options: ToastUpdateOptions) {
  return defaultToastManager.update(id, (prev) => {
    const prevData = (prev.data ?? {}) as ToastData
    const variant = options.variant ?? prevData.variant
    return {
      title: options.title ?? options.message ?? prev.title,
      description: options.description ?? prev.description,
      type: variant,
      timeout: options.timeout,
      onClose: options.onClose,
      onRemove: options.onRemove,
      data: {
        ...prevData,
        variant,
        position: options.position ?? prevData.position,
      },
    } as never
  })
}

function toastCall(message: string, options: ToastOptions = {}): string {
  return addToast({ ...options, message })
}

export const toast = Object.assign(toastCall, {
  add: addToast,
  close: closeToast,
  update: updateToast,
  promise: defaultToastManager.promise,
})

export type ToastFunction = typeof toast

function useToastManager() {
  return ToastPrimitive.useToastManager<ToastData>()
}

function useManager(): ToastManager {
  const manager = useToastManager()
  return React.useMemo(
    () => ({
      add: (options) => {
        const variant = options.variant ?? options.data?.variant ?? "default"
        return manager.add({
          title: options.message ?? options.title,
          description: options.description,
          actionProps: options.actionProps,
          type: variant as string,
          timeout: normalizeTimeout(options),
          id: options.id,
          onClose: options.onClose,
          onRemove: options.onRemove,
          priority: options.action ? "high" : options.actionProps ? "high" : "low",
          data: {
            variant,
            position: options.position,
            action: options.action,
            dismissLabel: options.dismissLabel,
          },
        } as never)
      },
      update: (id, options) => {
        manager.update(id, (prev) => {
          const prevData = (prev.data ?? {}) as ToastData
          const variant = options.variant ?? prevData.variant
          return {
            title: options.title ?? options.message ?? prev.title,
            description: options.description ?? prev.description,
            type: variant,
            timeout: options.timeout,
            onClose: options.onClose,
            onRemove: options.onRemove,
            data: {
              ...prevData,
              variant,
              position: options.position ?? prevData.position,
            },
          } as never
        })
      },
      close: (id?) => manager.close(id),
      toasts: manager.toasts,
      promise: defaultToastManager.promise as ToastManager["promise"],
    }),
    [manager]
  )
}

const ToastNamespace = Object.assign(Toast, {
  Root: ToastRoot,
  Action: ToastAction,
  Close: ToastClose,
  Content: ToastContent,
  Description: ToastDescription,
  List: ToastList,
  Portal: ToastPortal,
  Provider: ToastProvider,
  Title: ToastTitle,
  Viewport: ToastViewport,
})

export {
  ToastNamespace as Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  ToastList,
  ToastRoot,
  Toaster,
  createToastManager,
  defaultToastManager,
  useToastManager,
  useManager,
}
