"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "@/lib/cn"
import { Spinner } from "@/components/ui/spinner"

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "brand"
  | "destructive"

export type ButtonSize = "base" | "small"
export type ButtonShape = "default" | "square"

export type ButtonVariants = {
  variant?: ButtonVariant | null
  size?: ButtonSize | null
  shape?: ButtonShape | null
}

const BASE_CLASSES =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 forced-colors:data-active:outline-2 forced-colors:data-active:-outline-offset-2 forced-colors:data-active:outline-[Highlight] forced-colors:data-active:outline-solid forced-colors:data-active:focus-visible:outline-offset-2 forced-colors:data-active:focus-visible:outline-[ButtonText] aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0"

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-surface-main-inverse text-text-main-on-inverse shadow-weak forced-colors:not-data-disabled:border-[Highlight] [&_:where(svg)]:text-icon-main-weak [&_kbd]:border-stroke-main-alpha [&_kbd]:bg-surface-hover-inverse-weak [&_kbd]:text-text-main-on-inverse [--spinner-arc:var(--text-main-on-inverse)] [--spinner-track:var(--surface-hover-inverse)] not-data-disabled:not-aria-busy:hover:bg-hover-inverse-weak-surface-main-inverse data-active:bg-hover-inverse-weak-surface-main-inverse data-popup-open:bg-hover-inverse-weak-surface-main-inverse",
  brand:
    "bg-surface-brand-base text-text-main-on-brand shadow-weak-brand forced-colors:not-data-disabled:border-[Highlight] [&_:where(svg)]:text-icon-main-alpha [&_kbd]:border-stroke-main-alpha [&_kbd]:bg-surface-hover-inverse-weak [&_kbd]:text-text-main-on-brand [--spinner-arc:var(--text-main-on-brand)] [--spinner-track:var(--icon-main-alpha)] not-data-disabled:not-aria-busy:hover:bg-hover-inverse-weak-surface-brand-base data-active:bg-hover-inverse-weak-surface-brand-base data-popup-open:bg-hover-inverse-weak-surface-brand-base",
  secondary:
    "bg-surface-main-surface-2 text-text-main-strong shadow-weak [&_:where(svg)]:text-icon-main-base [&_kbd]:bg-surface-main-surface-1 not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-main-surface-2 data-active:bg-hover-base-surface-main-surface-2 data-popup-open:bg-hover-base-surface-main-surface-2",
  tertiary:
    "bg-surface-special-gray text-text-main-strong [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-special-gray data-active:bg-hover-base-surface-special-gray data-popup-open:bg-hover-base-surface-special-gray",
  ghost:
    "text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong",
  destructive:
    "bg-surface-main-surface-2 text-text-alert-destructive shadow-weak [&_:where(svg)]:text-text-alert-destructive [&_kbd]:bg-surface-main-surface-1 not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-main-surface-2 data-active:bg-hover-base-surface-main-surface-2 data-popup-open:bg-hover-base-surface-main-surface-2 focus-visible:shadow-weak-destructive",
}

export function buttonVariants({
  variant = "primary",
  size = "base",
  shape = "default",
}: ButtonVariants = {}) {
  const resolvedVariant: ButtonVariant = variant ?? "primary"
  const resolvedSize: ButtonSize = size ?? "base"
  const resolvedShape: ButtonShape = shape ?? "default"
  const sizeClasses =
    resolvedSize === "base"
      ? resolvedShape === "square"
        ? "h-8 py-1.5 w-8 px-0"
        : "h-8 px-2.5 py-1.5"
      : resolvedShape === "square"
        ? "h-7 py-1 w-7 px-0"
        : "h-7 px-2 py-1"
  return cn(
    BASE_CLASSES,
    sizeClasses,
    VARIANT_CLASSES[resolvedVariant]
  )
}

export interface ButtonProps
  extends Omit<ButtonPrimitive.Props, "focusableWhenDisabled"> {
  variant: ButtonVariant
  size: ButtonSize
  shape?: ButtonShape
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  shortcut?: React.ReactNode
  loading?: boolean
  active?: boolean
  focusableWhenDisabled?: never
}

function Button({
  className,
  variant,
  size,
  shape = "default",
  iconLeft,
  iconRight,
  shortcut,
  loading,
  active = false,
  disabled,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const loadingPassed = loading !== undefined
  const busy = loading === true
  const [spinnerMounted, setSpinnerMounted] = React.useState(busy)
  const [spinnerVisible, setSpinnerVisible] = React.useState(busy)
  const shownAtRef = React.useRef<number | null>(busy ? Date.now() : null)
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const unmountTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current)
      hideTimer.current = null
    }
    if (unmountTimer.current) {
      clearTimeout(unmountTimer.current)
      unmountTimer.current = null
    }
    if (!loadingPassed) return
    if (busy) {
      setSpinnerMounted(true)
      setSpinnerVisible(true)
      if (shownAtRef.current === null) shownAtRef.current = Date.now()
      return
    }
    const shownAt = shownAtRef.current
    if (shownAt === null) return
    const remaining = Math.max(0, 400 - (Date.now() - shownAt))
    const hide = () => {
      setSpinnerVisible(false)
      shownAtRef.current = null
      unmountTimer.current = setTimeout(() => setSpinnerMounted(false), 160)
    }
    if (remaining === 0) {
      hide()
    } else {
      hideTimer.current = setTimeout(hide, remaining)
    }
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current)
      if (unmountTimer.current) clearTimeout(unmountTimer.current)
    }
  }, [busy, loadingPassed])

  const blocked = disabled || busy || spinnerVisible
  const label =
    children !== undefined && children !== null ? (
      <span data-component-item="button-label" className="px-1">
        {children}
      </span>
    ) : null

  const content = (
    <>
      {iconLeft}
      {label}
      {iconRight}
      {shortcut ? (
        <span
          aria-hidden="true"
          className="pointer-events-none flex items-center touch:hidden"
        >
          {shortcut}
        </span>
      ) : null}
    </>
  )

  return (
    <ButtonPrimitive
      data-component-item="button"
      data-slot="button"
      data-component="button"
      data-variant={variant}
      data-loading={spinnerVisible ? "" : undefined}
      data-active={active ? "" : undefined}
      aria-busy={busy ? "true" : undefined}
      disabled={disabled || busy}
      focusableWhenDisabled={busy ? true : undefined}
      onClick={(event) => {
        if (busy || spinnerVisible) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
    >
      {loadingPassed ? (
        <>
          <span
            className={cn(
              "flex items-center gap-0.5 transition-[opacity,filter,translate] duration-150 ease-in-out will-change-[opacity,filter,translate] motion-reduce:transition-none",
              spinnerVisible && "translate-y-1.5 opacity-0 blur-[1px]"
            )}
          >
            {content}
          </span>
          {spinnerMounted ? (
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center justify-center transition-[opacity,filter,translate] duration-150 ease-in-out will-change-[opacity,filter,translate] select-none motion-reduce:transition-none",
                !spinnerVisible && "-translate-y-1.5 opacity-0 blur-[1px]"
              )}
            >
              <Spinner />
            </span>
          ) : null}
          <span aria-live="polite" className="sr-only select-none">
            {busy ? "Loading" : ""}
          </span>
        </>
      ) : (
        content
      )}
    </ButtonPrimitive>
  )
}

const ButtonNamespace = Object.assign(Button, {
  Root: Button,
})

export { ButtonNamespace as Button }
