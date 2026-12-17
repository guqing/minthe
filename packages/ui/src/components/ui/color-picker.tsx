"use client"

import * as React from "react"
import { cn } from "@/lib/cn"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const FALLBACK_COLOR = "#000000"

export function normalizeHexColor(input: string): string | null {
  let value = input.trim().replace(/^#/, "")
  if (/^[0-9a-fA-F]{3}$/.test(value)) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("")
  }
  if (!/^[0-9a-fA-F]{6}$/.test(value)) {
    return null
  }
  return `#${value.toLowerCase()}`
}

type ColorPickerContextValue = {
  value: string
  setValue: (value: string) => void
  disabled: boolean
}

const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(
  null
)

function useColorPickerContext() {
  const context = React.useContext(ColorPickerContext)
  if (!context) {
    throw new Error("ColorPicker parts must be used within <ColorPicker>.")
  }
  return context
}

type PopoverRootProps = React.ComponentProps<typeof Popover>

export type ColorPickerProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: PopoverRootProps["onOpenChange"]
  disabled?: boolean
  children?: React.ReactNode
}

function ColorPicker({
  value,
  defaultValue = FALLBACK_COLOR,
  onValueChange,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  children,
}: ColorPickerProps) {
  const [internalValue, setInternalValue] = React.useState(
    () => normalizeHexColor(defaultValue) ?? FALLBACK_COLOR
  )
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)

  const current =
    normalizeHexColor(value ?? internalValue) ?? FALLBACK_COLOR
  const isOpen = open ?? internalOpen

  const setValue = React.useCallback(
    (next: string) => {
      const normalized = normalizeHexColor(next)
      if (!normalized) return
      if (value === undefined) {
        setInternalValue(normalized)
      }
      onValueChange?.(normalized)
    },
    [value, onValueChange]
  )

  const handleOpenChange = React.useCallback<NonNullable<PopoverRootProps["onOpenChange"]>>(
    (nextOpen, eventDetails) => {
      if (open === undefined) {
        setInternalOpen(nextOpen)
      }
      onOpenChange?.(nextOpen, eventDetails)
    },
    [open, onOpenChange]
  )

  return (
    <ColorPickerContext.Provider value={{ value: current, setValue, disabled }}>
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        {children}
      </Popover>
    </ColorPickerContext.Provider>
  )
}

function ColorPickerTrigger({
  className,
  children,
  disabled,
  ...props
}: React.ComponentProps<typeof PopoverTrigger>) {
  const context = useColorPickerContext()
  const isDisabled = disabled ?? context.disabled

  return (
    <PopoverTrigger
      data-slot="color-picker-trigger"
      data-component="color-picker"
      disabled={isDisabled}
      className={cn(
        "inline-flex h-8 w-full items-center gap-2 rounded-md border border-input bg-surface-raised px-2.5 text-body text-foreground shadow-weak transition-[color,box-shadow,border-color] outline-none",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
        "data-popup-open:border-ring",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span
            data-slot="color-picker-swatch"
            aria-hidden="true"
            className="size-4 shrink-0 rounded-sm border border-border"
            style={{ backgroundColor: context.value }}
          />
          <span className="min-w-0 flex-1 truncate font-mono text-code-sm">
            {context.value}
          </span>
        </>
      )}
    </PopoverTrigger>
  )
}

function ColorPickerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      data-slot="color-picker-content"
      className={cn("w-auto p-3", className)}
      {...props}
    >
      {children ?? (
        <div className="flex w-56 flex-col gap-2.5">
          <ColorPickerInput />
          <ColorPickerHexInput />
        </div>
      )}
    </PopoverContent>
  )
}

function ColorPickerInput({
  className,
  disabled,
  "aria-label": ariaLabel = "Pick color",
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "onChange">) {
  const context = useColorPickerContext()
  const isDisabled = disabled ?? context.disabled

  return (
    <input
      type="color"
      data-slot="color-picker-input"
      aria-label={ariaLabel}
      value={context.value}
      disabled={isDisabled}
      onChange={(event) => context.setValue(event.target.value)}
      className={cn(
        "h-9 w-full cursor-pointer rounded-md border border-input bg-surface-raised p-0.5 outline-none transition-[box-shadow,border-color]",
        "focus-visible:border-ring focus-visible:shadow-focus-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function ColorPickerHexInput({
  className,
  disabled,
  "aria-label": ariaLabel = "Hex color",
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<typeof Input>, "value" | "onChange">) {
  const context = useColorPickerContext()
  const isDisabled = disabled ?? context.disabled
  const [draft, setDraft] = React.useState(context.value)
  const [invalid, setInvalid] = React.useState(false)
  const focusedRef = React.useRef(false)

  React.useEffect(() => {
    if (!focusedRef.current) {
      setDraft(context.value)
      setInvalid(false)
    }
  }, [context.value])

  const commit = (raw: string) => {
    const normalized = normalizeHexColor(raw)
    if (!normalized) {
      setInvalid(true)
      return false
    }
    setInvalid(false)
    setDraft(normalized)
    context.setValue(normalized)
    return true
  }

  return (
    <Input
      data-slot="color-picker-hex-input"
      aria-label={ariaLabel}
      aria-invalid={invalid || undefined}
      value={draft}
      disabled={isDisabled}
      maxLength={7}
      autoComplete="off"
      spellCheck={false}
      className={cn("font-mono text-code-sm", className)}
      onFocus={(event) => {
        focusedRef.current = true
        onFocus?.(event)
      }}
      onChange={(event) => {
        const next = event.target.value
        setDraft(next)
        setInvalid(false)
        const normalized = normalizeHexColor(next)
        if (normalized) {
          context.setValue(normalized)
        }
      }}
      onBlur={(event) => {
        focusedRef.current = false
        if (draft.trim() === "") {
          setDraft(context.value)
          setInvalid(false)
        } else {
          commit(draft)
        }
        onBlur?.(event)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          commit(draft)
        }
        onKeyDown?.(event)
      }}
      {...props}
    />
  )
}

function ColorPickerPresets({
  colors,
  className,
  ...props
}: React.ComponentProps<"div"> & { colors: string[] }) {
  const context = useColorPickerContext()
  const normalizedColors = React.useMemo(
    () =>
      colors
        .map((color) => normalizeHexColor(color) ?? color)
        .filter((color) => normalizeHexColor(color) !== null),
    [colors]
  )
  const selectedIndex = normalizedColors.indexOf(context.value)
  const [activeIndex, setActiveIndex] = React.useState(
    selectedIndex >= 0 ? selectedIndex : 0
  )
  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  React.useEffect(() => {
    if (selectedIndex >= 0) {
      setActiveIndex(selectedIndex)
    }
  }, [selectedIndex])

  const focusAt = (index: number) => {
    if (normalizedColors.length === 0) return
    const next = (index + normalizedColors.length) % normalizedColors.length
    setActiveIndex(next)
    buttonRefs.current[next]?.focus()
  }

  return (
    <div
      data-slot="color-picker-presets"
      role="group"
      aria-label="Preset colors"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      {...props}
    >
      {normalizedColors.map((color, index) => {
        const selected = color === context.value
        return (
          <button
            key={color}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            type="button"
            data-slot="color-picker-preset"
            data-color={color}
            data-selected={selected ? "" : undefined}
            aria-label={`Use color ${color}`}
            aria-pressed={selected}
            tabIndex={index === activeIndex ? 0 : -1}
            disabled={context.disabled}
            onClick={() => {
              setActiveIndex(index)
              context.setValue(color)
            }}
            onFocus={() => setActiveIndex(index)}
            onKeyDown={(event) => {
              switch (event.key) {
                case "ArrowRight":
                case "ArrowDown":
                  event.preventDefault()
                  focusAt(index + 1)
                  break
                case "ArrowLeft":
                case "ArrowUp":
                  event.preventDefault()
                  focusAt(index - 1)
                  break
                case "Home":
                  event.preventDefault()
                  focusAt(0)
                  break
                case "End":
                  event.preventDefault()
                  focusAt(normalizedColors.length - 1)
                  break
                default:
                  break
              }
            }}
            className={cn(
              "size-6 shrink-0 rounded-sm border border-border outline-none transition-[box-shadow,border-color]",
              "hover:border-stroke-strong focus-visible:border-ring focus-visible:shadow-focus-ring",
              "disabled:pointer-events-none disabled:opacity-50",
              selected && "border-primary shadow-weak-focus"
            )}
            style={{ backgroundColor: color }}
          />
        )
      })}
    </div>
  )
}

export {
  ColorPicker,
  ColorPickerContent,
  ColorPickerHexInput,
  ColorPickerInput,
  ColorPickerPresets,
  ColorPickerTrigger,
}
