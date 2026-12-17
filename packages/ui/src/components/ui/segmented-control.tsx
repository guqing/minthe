"use client"

import * as React from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "@/lib/cn"

export type SegmentedControlSize = "base" | "small"
export type SegmentedControlSurface = 1 | 2

type LegacyValue = string | string[]

export interface SegmentedControlProps
  extends Omit<
    RadioGroupPrimitive.Props<string>,
    "value" | "defaultValue" | "onValueChange" | "className" | "render"
  > {
  size?: SegmentedControlSize
  surface?: SegmentedControlSurface
  className?: string
  value?: LegacyValue
  defaultValue?: LegacyValue
  onValueChange?: (
    value: string,
    eventDetails: RadioGroupPrimitive.ChangeEventDetails
  ) => void
}

const ROOT_CLASSES =
  "relative flex w-fit items-center gap-px p-0.5 [print-color-adjust:exact] forced-colors:border rounded-8 bg-surface-main-surface-sunken-1"

const ITEM_CLASSES =
  "relative z-1 flex h-7 cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 px-2 py-1 text-14-bold whitespace-nowrap text-text-main-base transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] in-data-[size=small]:h-6 in-data-[size=small]:rounded-4 in-data-[size=small]:px-1.5 in-data-[size=small]:py-0.5 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-base not-data-disabled:not-data-checked:hover:bg-surface-hover-base data-checked:text-text-main-strong forced-colors:bg-transparent forced-colors:data-checked:outline-2 forced-colors:data-checked:-outline-offset-2 forced-colors:data-checked:outline-[Highlight] outline-hidden focus-visible:shadow-focus-ring forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:data-checked:focus-visible:outline-offset-2 forced-colors:data-checked:focus-visible:outline-[ButtonText] data-disabled:cursor-not-allowed data-disabled:opacity-50"

const INDICATOR_CLASSES =
  "pointer-events-none absolute inset-y-[round(0.125rem,var(--dp,0.015625px))] z-0 w-0 rounded-6 bg-surface-main-surface-2 shadow-weak transition-[left,width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] [print-color-adjust:exact] in-data-[size=small]:rounded-4 motion-reduce:transition-none forced-colors:hidden"

function normalizeValue(value: LegacyValue | undefined) {
  if (Array.isArray(value)) return value[0]
  return value
}

function SegmentedControl({
  className,
  size = "base",
  surface = 1,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  children,
  ...props
}: SegmentedControlProps) {
  const isLegacyArray = Array.isArray(value) || Array.isArray(defaultValue)
  const isLegacyRef = React.useRef(isLegacyArray)
  isLegacyRef.current = isLegacyArray

  const normalizedValue = normalizeValue(value)
  const normalizedDefault = normalizeValue(defaultValue)

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = React.useState({ left: 0, width: 0 })
  const [ready, setReady] = React.useState(false)

  const measure = React.useCallback(() => {
    const group = rootRef.current
    if (!group) return
    const item = group.querySelector(
      ':scope > [data-component-item="segmented-control-item"][data-checked]'
    ) as HTMLElement | null
    if (!item) {
      setPosition({ left: 0, width: 0 })
      return
    }
    const gr = group.getBoundingClientRect()
    const ar = item.getBoundingClientRect()
    const k = gr.width > 0 ? group.offsetWidth / gr.width : 1
    setPosition({
      left: (ar.left - gr.left) * k - group.clientLeft,
      width: ar.width * k,
    })
  }, [])

  React.useLayoutEffect(() => {
    measure()
    const raf = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(raf)
  }, [measure, size, surface, normalizedValue, normalizedDefault])

  React.useEffect(() => {
    const group = rootRef.current
    if (!group) return
    const observer = new MutationObserver(() => measure())
    observer.observe(group, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-checked", "data-unchecked"],
    })
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null
    resizeObserver?.observe(group)
    return () => {
      observer.disconnect()
      resizeObserver?.disconnect()
    }
  }, [measure])

  return (
    <RadioGroupPrimitive
      ref={rootRef}
      render={<fieldset disabled={disabled || undefined} />}
      data-component-item="segmented-control"
      data-slot="segmented-control"
      data-component="segmented-control"
      data-size={size}
      data-surface={surface}
      disabled={disabled}
      value={value !== undefined ? normalizedValue : undefined}
      defaultValue={
        value === undefined ? normalizedDefault : undefined
      }
      onValueChange={(next, eventDetails) => {
        onValueChange?.(
          (isLegacyRef.current ? [next] : next) as unknown as string,
          eventDetails
        )
      }}
      className={cn(
        ROOT_CLASSES,
        size === "small" ? "rounded-6" : "rounded-8",
        surface === 2
          ? "bg-surface-special-gray"
          : "bg-surface-main-surface-sunken-1",
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        data-component-item="segmented-control-indicator"
        data-slot="segmented-control-indicator"
        className={INDICATOR_CLASSES}
        style={{
          left: position.left,
          width: position.width,
          transition: ready
            ? undefined
            : "none",
        }}
      />
    </RadioGroupPrimitive>
  )
}

type SegmentedControlItemBaseProps = Omit<
  RadioPrimitive.Root.Props<string>,
  "render" | "nativeButton" | "children" | "className"
> & {
  value: string
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  className?: string
}

export type SegmentedControlItemProps = SegmentedControlItemBaseProps &
  (
    | { children: React.ReactNode; "aria-label"?: string }
    | { children?: undefined; "aria-label": string }
  )

function SegmentedControlItem({
  className,
  iconLeft,
  iconRight,
  children,
  ...props
}: SegmentedControlItemProps) {
  const hasChildren = children !== undefined && children !== null
  return (
    <RadioPrimitive.Root
      render={<button type="button" />}
      nativeButton
      data-component-item="segmented-control-item"
      data-slot="segmented-control-item"
      className={cn(ITEM_CLASSES, className)}
      {...props}
    >
      {iconLeft}
      {hasChildren ? (
        <span
          className="px-1"
          data-component-item="segmented-control-item-label"
        >
          {children}
        </span>
      ) : null}
      {iconRight}
    </RadioPrimitive.Root>
  )
}

const SegmentedControlNamespace = Object.assign(SegmentedControl, {
  Root: SegmentedControl,
  Item: SegmentedControlItem,
})

export { SegmentedControlNamespace as SegmentedControl, SegmentedControlItem }
