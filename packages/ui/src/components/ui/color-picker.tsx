"use client"

import * as React from "react"
import { Popover } from "@base-ui/react/popover"
import { NumberField } from "@base-ui/react/number-field"
import { cn } from "@/lib/cn"

export type Rgba = { r: number; g: number; b: number; a: number }

export type ColorPickerChangeDetails = {
  reason: string
  rgba: Rgba | null
}

type ColorPickerContextValue = {
  rgba: Rgba | null
  value: string
  setRgba: (rgba: Rgba | null, reason: string, commit?: boolean) => void
  setAlpha: (alpha: number, reason: string, commit?: boolean) => void
  alphaEnabled: boolean
  disabled: boolean
  readOnly: boolean
  invalid: boolean
  name?: string
  controlId: string
  labelId: string
  open: boolean
  setOpen: (open: boolean) => void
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

const NAMED_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  orange: "#ffa500",
  purple: "#800080",
  gray: "#808080",
  grey: "#808080",
  silver: "#c0c0c0",
  maroon: "#800000",
  olive: "#808000",
  lime: "#00ff00",
  aqua: "#00ffff",
  cyan: "#00ffff",
  teal: "#008080",
  navy: "#000080",
  fuchsia: "#ff00ff",
  magenta: "#ff00ff",
  pink: "#ffc0cb",
  rebeccapurple: "#663399",
  transparent: "#00000000",
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function parseAlpha(part: string | undefined) {
  if (part === undefined) return 1
  const trimmed = part.trim()
  return trimmed.endsWith("%")
    ? clamp(Number(trimmed.slice(0, -1)) / 100, 0, 1)
    : clamp(Number(trimmed), 0, 1)
}

function parseChannel(part: string) {
  const trimmed = part.trim()
  if (trimmed.endsWith("%")) {
    return clamp((Number(trimmed.slice(0, -1)) / 100) * 255, 0, 255)
  }
  return clamp(Number(trimmed), 0, 255)
}

function hslToRgb(h: number, s: number, l: number) {
  const hue = ((h % 360) + 360) % 360
  const sat = clamp(s, 0, 1)
  const light = clamp(l, 0, 1)
  const c = (1 - Math.abs(2 * light - 1)) * sat
  const hp = hue / 60
  const x = c * (1 - Math.abs((hp % 2) - 1))
  let r = 0
  let g = 0
  let b = 0
  if (hp < 1) [r, g, b] = [c, x, 0]
  else if (hp < 2) [r, g, b] = [x, c, 0]
  else if (hp < 3) [r, g, b] = [0, c, x]
  else if (hp < 4) [r, g, b] = [0, x, c]
  else if (hp < 5) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  const m = light - c / 2
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  }
}

export function parseColor(input: string): Rgba | null {
  const text = input.trim().toLowerCase()
  if (!text) return null
  const named = NAMED_COLORS[text]
  if (named) return parseColor(named)
  const hexMatch = text.match(/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/)
  if (hexMatch) {
    let h = hexMatch[1]
    if (h.length === 3 || h.length === 4) {
      h = h
        .split("")
        .map((c) => c + c)
        .join("")
    }
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1
    return { r, g, b, a }
  }
  const rgbMatch = text.match(
    /^rgba?\(\s*([^\s,]+)[\s,]+([^\s,]+)[\s,]+([^\s,/)]+)(?:[\s,/]+([^\s)]+))?\s*\)$/
  )
  if (rgbMatch) {
    const r = parseChannel(rgbMatch[1])
    const g = parseChannel(rgbMatch[2])
    const b = parseChannel(rgbMatch[3])
    const a = parseAlpha(rgbMatch[4])
    if ([r, g, b, a].some((v) => Number.isNaN(v))) return null
    return {
      r: Math.round(r),
      g: Math.round(g),
      b: Math.round(b),
      a,
    }
  }
  const hslMatch = text.match(
    /^hsla?\(\s*([^\s,]+)(?:deg)?[\s,]+([^\s,%]+)%?[\s,]+([^\s,%/)]+)%?(?:[\s,/]+([^\s)]+))?\s*\)$/
  )
  if (hslMatch) {
    const h = Number(hslMatch[1])
    const s = Number(hslMatch[2]) / 100
    const l = Number(hslMatch[3]) / 100
    const a = parseAlpha(hslMatch[4])
    if ([h, s, l, a].some((v) => Number.isNaN(v))) return null
    const rgb = hslToRgb(h, s, l)
    return { ...rgb, a }
  }
  return null
}

function toHexPart(value: number) {
  return Math.round(clamp(value, 0, 255))
    .toString(16)
    .padStart(2, "0")
    .toUpperCase()
}

export function toHex(rgba: Rgba, includeAlpha = true) {
  const base = `#${toHexPart(rgba.r)}${toHexPart(rgba.g)}${toHexPart(rgba.b)}`
  if (includeAlpha && rgba.a < 1) {
    return `${base}${toHexPart(Math.round(rgba.a * 255))}`
  }
  return base
}

function rgbToHsv(rgba: Rgba) {
  const r = rgba.r / 255
  const g = rgba.g / 255
  const b = rgba.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  let h = 0
  if (delta !== 0) {
    if (max === r) h = 60 * (((g - b) / delta) % 6)
    else if (max === g) h = 60 * ((b - r) / delta + 2)
    else h = 60 * ((r - g) / delta + 4)
  }
  if (h < 0) h += 360
  const s = max === 0 ? 0 : delta / max
  return { h: clamp(h, 0, 353), s: s * 100, v: max * 100 }
}

function hsvToRgb(h: number, s: number, v: number) {
  const hue = ((h % 360) + 360) % 360
  const sat = clamp(s, 0, 100) / 100
  const val = clamp(v, 0, 100) / 100
  const c = val * sat
  const hp = hue / 60
  const x = c * (1 - Math.abs((hp % 2) - 1))
  let r = 0
  let g = 0
  let b = 0
  if (hp < 1) [r, g, b] = [c, x, 0]
  else if (hp < 2) [r, g, b] = [x, c, 0]
  else if (hp < 3) [r, g, b] = [0, c, x]
  else if (hp < 4) [r, g, b] = [0, x, c]
  else if (hp < 5) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  const m = val - c
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  }
}

function hueRgb(hue: number) {
  return hsvToRgb(hue, 100, 100)
}

function rgbaCss(rgba: Rgba, withAlpha = true) {
  if (!withAlpha || rgba.a >= 1) {
    return `rgb(${rgba.r} ${rgba.g} ${rgba.b} / 1)`
  }
  return `rgb(${rgba.r} ${rgba.g} ${rgba.b} / ${Number(rgba.a.toFixed(4))})`
}

const INFO_PATH =
  "M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"

function InfoIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20" className={className} {...props}>
      <path clipRule="evenodd" d={INFO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

function containsPart(
  children: React.ReactNode,
  type: unknown
): boolean {
  let found = false
  React.Children.forEach(children, (child) => {
    if (found || !React.isValidElement(child)) return
    if (child.type === type) {
      found = true
      return
    }
    const props = child.props as { children?: React.ReactNode }
    if (props.children && containsPart(props.children, type)) found = true
  })
  return found
}

export interface ColorPickerProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, details: ColorPickerChangeDetails) => void
  onValueCommitted?: (value: string, details: ColorPickerChangeDetails) => void
  name?: string
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  validate?: (value: unknown) => string | string[] | null | void
  validationMode?: "onSubmit" | "onBlur" | "onChange"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: React.ComponentProps<typeof Popover.Root>["onOpenChange"]
  className?: string
  children?: React.ReactNode
}

function ColorPicker({
  value,
  defaultValue = "",
  onValueChange,
  onValueCommitted,
  name,
  disabled = false,
  readOnly = false,
  invalid = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}: ColorPickerProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const currentValue = value !== undefined ? value : internalValue
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen
  const [focused, setFocused] = React.useState(false)
  const controlId = React.useId()
  const labelId = React.useId()
  const alphaEnabled =
    containsPart(children, ColorPickerOpacity) ||
    containsPart(children, ColorPickerAlphaSlider)

  const parsed = React.useMemo(() => parseColor(currentValue), [currentValue])
  const rgba: Rgba | null = React.useMemo(() => {
    if (!parsed) return null
    if (!alphaEnabled && currentValue && parsed.a < 1) {
      return parsed
    }
    return parsed
  }, [parsed, alphaEnabled, currentValue])

  const setRgba = React.useCallback(
    (next: Rgba | null, reason: string, commit = false) => {
      if (disabled || readOnly) return
      let normalized: Rgba | null = next
      if (next && !alphaEnabled) normalized = { ...next, a: 1 }
      const nextValue = normalized ? toHex(normalized, alphaEnabled || (normalized?.a ?? 1) < 1) : ""
      if (value === undefined) setInternalValue(nextValue)
      onValueChange?.(nextValue, { reason, rgba: next })
      if (commit) onValueCommitted?.(nextValue, { reason, rgba: next })
    },
    [value, onValueChange, onValueCommitted, disabled, readOnly, alphaEnabled]
  )

  const setAlpha = React.useCallback(
    (alpha: number, reason: string, commit = false) => {
      if (!rgba) return
      setRgba({ ...rgba, a: clamp(alpha, 0, 1) }, reason, commit)
    },
    [rgba, setRgba]
  )

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInternalOpen(next)
    },
    [openProp]
  )

  return (
    <ColorPickerContext.Provider
      value={{
        rgba,
        value: rgba ? toHex(rgba, alphaEnabled || rgba.a < 1) : "",
        setRgba,
        setAlpha,
        alphaEnabled,
        disabled,
        readOnly,
        invalid,
        name,
        controlId,
        labelId,
        open,
        setOpen,
      }}
    >
      <Popover.Root
        open={open}
        onOpenChange={(nextOpen, details) => {
          setOpen(nextOpen)
          onOpenChange?.(nextOpen, details)
        }}
      >
        <fieldset
          data-component-item="color-picker"
          data-input-field=""
          data-disabled={disabled ? "" : undefined}
          data-readonly={readOnly ? "" : undefined}
          data-invalid={invalid ? "" : undefined}
          data-focused={focused ? "" : undefined}
          data-filled={rgba ? "" : undefined}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setFocused(false)
            }
          }}
          className={cn(
            "group/field flex min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid",
            className
          )}
        >
          {children}
        </fieldset>
      </Popover.Root>
    </ColorPickerContext.Provider>
  )
}

function ColorPickerHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="color-picker-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  )
}

function ColorPickerLabel({
  className,
  children,
  ...props
}: React.ComponentProps<"label">) {
  const context = useColorPickerContext()
  return (
    <label
      data-component-item="color-picker-label"
      htmlFor={context.controlId}
      className={cn(
        "flex items-center gap-1 text-13-bold text-text-main-strong group-data-disabled/field:cursor-not-allowed",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-1" id={context.labelId}>
        {children}
      </span>
    </label>
  )
}

function ColorPickerOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="color-picker-optional"
      className={cn("text-13-regular text-text-main-weak", className)}
      {...props}
    />
  )
}

const descriptionClass =
  "flex items-start gap-1 text-13-regular text-text-main-base [:where([class~='group/field']):has([data-input-error])_&]:hidden [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weaker"

function ColorPickerDescription({
  className,
  children,
  icon,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <p
      data-component-item="color-picker-description"
      className={cn(descriptionClass, className)}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="color-picker-description-icon" />
      ) : (
        icon
      )}
      <span data-component-item="color-picker-description-text">
        {children}
      </span>
    </p>
  )
}

function ColorPickerError({
  className,
  children,
  match = true,
  icon,
  ...props
}: React.ComponentProps<"div"> & {
  match?: boolean | keyof ValidityState
  icon?: React.ReactNode
}) {
  const context = useColorPickerContext()
  if (match === false) return null
  if (typeof match === "boolean" && match && !context.invalid) return null
  if (typeof match === "string" && !context.invalid) return null
  return (
    <div
      data-component-item="color-picker-error"
      role="alert"
      className={cn(
        "hidden items-start gap-1 has-data-input-error:flex [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-alert-destructive",
        className
      )}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="color-picker-error-icon" />
      ) : (
        icon
      )}
      <span className="sr-only select-none">Error:</span>
      <div
        data-component-item="color-picker-error-text"
        data-input-error=""
        data-invalid=""
        className="text-13-regular text-text-alert-destructive"
      >
        {children}
      </div>
    </div>
  )
}

export type ColorPickerGroupProps = React.ComponentProps<"div"> & {
  size: "base" | "small"
  surface?: 1 | 2
}

function ColorPickerGroup({
  size,
  surface = 1,
  className,
  ...props
}: ColorPickerGroupProps) {
  return (
    <div
      data-component-item="color-picker-group"
      data-size={size}
      data-surface={surface}
      className={cn(
        "relative flex w-full items-center rounded-6 [print-color-adjust:exact] forced-colors:border forced-colors:group-data-disabled/field:border-[GrayText] after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak bg-surface-main-surface-1 group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-1 group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 group-not-data-invalid/field:group-data-focused/field:after:shadow-weak-focus group-not-data-disabled/field:group-data-invalid/field:after:shadow-weak-destructive forced-colors:group-not-data-disabled/field:group-data-invalid/field:border-2",
        surface === 2 && "bg-surface-main-surface-2",
        className
      )}
      {...props}
    />
  )
}

const controlClass =
  "w-full min-w-0 flex-1 border-0 autofill-reset bg-transparent py-1.5 ps-0 pe-1.5 text-14-regular text-text-main-strong outline-hidden placeholder:text-text-main-weak autofill:bg-clip-text focus:ring-0 in-data-[size=small]:py-1 data-com-onepassword-filled:bg-clip-text data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

function ColorPickerControl({
  className,
  placeholder,
  name,
  id,
  value: _value,
  defaultValue: _defaultValue,
  ...props
}: Omit<React.ComponentProps<"input">, "onChange" | "type">) {
  const context = useColorPickerContext()
  const display = React.useMemo(() => {
    if (!context.rgba) return ""
    const hex = toHex(context.rgba, !context.alphaEnabled && context.rgba.a < 1)
    return hex.slice(1)
  }, [context.rgba, context.alphaEnabled])
  const [draft, setDraft] = React.useState(display)
  const focusedRef = React.useRef(false)
  const selectedRef = React.useRef(false)

  React.useEffect(() => {
    if (!focusedRef.current) setDraft(display)
  }, [display])

  const commit = (raw: string, reason = "input") => {
    if (raw.trim() === "") {
      context.setRgba(null, reason, true)
      setDraft("")
      return
    }
    const parsed = parseColor(raw)
    if (!parsed) {
      setDraft(display)
      return
    }
    const next =
      context.alphaEnabled || !context.rgba
        ? parsed
        : { ...parsed, a: context.rgba.a }
    const normalized = context.alphaEnabled
      ? { ...parsed, a: context.rgba?.a ?? parsed.a }
      : { ...next, a: 1 }
    context.setRgba(normalized, reason, true)
    setDraft(toHex(normalized, !context.alphaEnabled && normalized.a < 1).slice(1))
  }

  return (
    <input
      data-component-item="color-picker-control"
      id={id ?? context.controlId}
      name={name ?? context.name}
      type="text"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      placeholder={placeholder}
      disabled={context.disabled || props.disabled}
      readOnly={context.readOnly}
      aria-invalid={context.invalid || undefined}
      value={draft}
      className={cn(controlClass, className)}
      onFocus={(event) => {
        focusedRef.current = true
        selectedRef.current = false
        props.onFocus?.(event)
      }}
      onMouseDown={(event) => {
        if (!selectedRef.current) {
          selectedRef.current = true
          event.preventDefault()
          event.currentTarget.focus()
          event.currentTarget.select()
        }
        props.onMouseDown?.(event)
      }}
      onChange={(event) => {
        setDraft(event.target.value)
      }}
      onBlur={(event) => {
        focusedRef.current = false
        selectedRef.current = false
        commit(draft)
        props.onBlur?.(event)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          commit(draft)
        } else if (event.key === "Escape") {
          setDraft(display)
          event.currentTarget.blur()
        }
        props.onKeyDown?.(event)
      }}
      {...props}
    />
  )
}

function ColorPickerSwatch({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Popover.Trigger>, "children">) {
  const context = useColorPickerContext()
  const disabled = context.disabled || context.readOnly
  const rgba = context.rgba
  return (
    <Popover.Trigger
      data-component-item="color-picker-swatch"
      data-readonly={context.readOnly ? "" : undefined}
      disabled={disabled}
      aria-label="Open color picker"
      aria-describedby={context.labelId}
      type="button"
      className={cn(
        "relative order-first flex w-8 shrink-0 cursor-interactive touch-manipulation items-center justify-start self-stretch rounded-s-[calc(var(--corner-6)-0.5px)] ps-2 outline-hidden select-none in-data-[size=small]:w-7 in-data-[size=small]:ps-1.5 before:pointer-events-none before:absolute before:start-1.5 before:top-1/2 before:size-5 before:-translate-y-1/2 before:rounded-4 focus-visible:before:shadow-focus-ring in-data-[size=small]:before:start-1 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 group-data-disabled/field:cursor-not-allowed data-readonly:cursor-default",
        className
      )}
      {...props}
    >
      <span className="bg-surface-main-surface-0 bg-[linear-gradient(45deg,var(--black-a4)_25%,transparent_25%),linear-gradient(-45deg,var(--black-a4)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--black-a4)_75%),linear-gradient(-45deg,transparent_75%,var(--black-a4)_75%)] bg-size-[8px_8px] bg-position-[0_0,0_4px,4px_-4px,-4px_0] forced-color-adjust-none [print-color-adjust:exact] dark:bg-[linear-gradient(45deg,var(--white-a5)_25%,transparent_25%),linear-gradient(-45deg,var(--white-a5)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--white-a5)_75%),linear-gradient(-45deg,transparent_75%,var(--white-a5)_75%)] print:bg-none! relative block size-4 overflow-hidden rounded-3 forced-colors:border">
        <span
          className="absolute inset-0 forced-color-adjust-none"
          style={{
            backgroundColor: rgba ? rgbaCss(rgba) : "transparent",
          }}
        />
        <span className="pointer-events-none absolute inset-0 rounded-3 shadow-[inset_0_0_0_var(--hairline)_var(--black-a5)] forced-colors:hidden" />
      </span>
    </Popover.Trigger>
  )
}

function ColorPickerPortal({
  children,
  ...props
}: React.ComponentProps<typeof Popover.Portal>) {
  return <Popover.Portal {...props}>{children}</Popover.Portal>
}

function ColorPickerPositioner({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof Popover.Positioner>) {
  return (
    <Popover.Positioner
      data-component-item="color-picker-positioner"
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cn("z-50 print:hidden", className)}
      {...props}
    />
  )
}

const popupClass =
  "grid max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) scrollbar-none grid-cols-[minmax(0,1fr)_auto_auto] gap-y-3 overflow-y-auto overscroll-contain rounded-box-6 bg-surface-main-surface-1 p-3 text-14-regular text-text-main-base shadow-base outline-hidden [&::-webkit-scrollbar]:hidden forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

function ColorPickerPopup({
  className,
  children,
  initialFocus,
  ...props
}: React.ComponentProps<typeof Popover.Popup>) {
  const popupRef = React.useRef<HTMLDivElement | null>(null)
  const resolvedInitialFocus =
    initialFocus ??
    ((openType: "mouse" | "touch" | "pen" | "keyboard" | "") => {
      const popup = popupRef.current
      if (!popup) return true
      if (openType !== "keyboard") return popup
      return (
        popup.querySelector<HTMLElement>(
          '[data-component-item="color-picker-area"]'
        ) ?? popup
      )
    })
  return (
    <Popover.Popup
      ref={popupRef}
      data-component-item="color-picker-popup"
      role="dialog"
      aria-label="Color picker"
      initialFocus={resolvedInitialFocus}
      className={cn(popupClass, className)}
      {...props}
    >
      {children ?? (
        <>
          <ColorPickerToolbar>
            <ColorPickerEyedropper />
            <ColorPickerClose />
          </ColorPickerToolbar>
          <ColorPickerArea />
          <ColorPickerHueSlider />
        </>
      )}
    </Popover.Popup>
  )
}

const popupButtonClass =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong px-0 size-6 rounded-4"

function ColorPickerToolbar({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="color-picker-toolbar"
      className={cn(
        "relative col-span-3 -mx-[calc(0.75rem-var(--hairline))] -mt-[calc(0.75rem-var(--hairline))] flex h-7 items-center justify-end gap-0.5 rounded-t-[calc(var(--corner-box-6)-var(--hairline))] bg-surface-main-surface-0 px-0.5",
        className
      )}
      {...props}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-1 py-1 text-stroke-main-base"
        aria-orientation="horizontal"
        data-component-item="divider"
        data-orientation="horizontal"
        role="separator"
      >
        <div
          className="h-px w-full origin-top scale-y-50 bg-current [print-color-adjust:exact] print:scale-y-100 forced-colors:bg-[CanvasText]"
          data-component-item="divider-line"
        />
      </div>
    </div>
  )
}

function ColorPickerEyedropper({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const context = useColorPickerContext()
  const [supported, setSupported] = React.useState(true)
  React.useEffect(() => {
    if (typeof window === "undefined" || !("EyeDropper" in window)) {
      setSupported(false)
    }
  }, [])
  if (!supported) return null
  return (
    <button
      type="button"
      data-component-item="color-picker-eyedropper"
      data-variant="ghost"
      aria-label="Pick a color from the screen"
      className={cn(popupButtonClass, className)}
      onClick={async () => {
        try {
          const EyeDropperCtor = (
            window as unknown as {
              EyeDropper?: new () => {
                open: () => Promise<{ sRGBHex: string }>
              }
            }
          ).EyeDropper
          if (!EyeDropperCtor) return
          const result = await new EyeDropperCtor().open()
          const parsed = parseColor(result.sRGBHex)
          if (parsed) context.setRgba(parsed, "eyedropper", true)
        } catch {
          // Picker dismissed.
        }
      }}
      {...props}
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
        data-component-item="color-picker-eyedropper-icon"
      >
        <path
          d="M10.3905 2.9428L2.8619 10.4714C2.7369 10.5964 2.6667 10.766 2.6667 10.9428V12.6667C2.6667 13.0349 2.9651 13.3333 3.3333 13.3333H5.0572C5.234 13.3333 5.4036 13.2631 5.5286 13.1381L13.0572 5.6095C13.5779 5.0888 13.5779 4.2446 13.0572 3.7239L12.2761 2.9428C11.7555 2.4221 10.9112 2.4221 10.3905 2.9428Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M6.6667 4.6667L11.3333 9.3333"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  )
}

function ColorPickerClose({
  className,
  ...props
}: React.ComponentProps<typeof Popover.Close>) {
  return (
    <Popover.Close
      data-component-item="color-picker-close"
      data-variant="ghost"
      aria-label="Close"
      type="button"
      className={cn(popupButtonClass, className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="16"
        viewBox="0 0 16 16"
        width="16"
        data-component-item="color-picker-close-icon"
      >
        <path
          d="M4.16669 4.16663L11.8334 11.8333M11.8334 4.16663L4.16669 11.8333"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      </svg>
    </Popover.Close>
  )
}

function useDrag(
  ref: React.RefObject<HTMLElement | null>,
  onStart: (event: React.PointerEvent<HTMLElement>) => void,
  onMove: (event: PointerEvent, rect: DOMRect) => void,
  onEnd: () => void
) {
  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    let dragging = false
    const handleMove = (event: PointerEvent) => {
      if (!dragging) return
      onMove(event, node.getBoundingClientRect())
    }
    const handleUp = () => {
      if (!dragging) return
      dragging = false
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
      onEnd()
    }
    const handleDown = (event: PointerEvent) => {
      dragging = true
      window.addEventListener("pointermove", handleMove)
      window.addEventListener("pointerup", handleUp)
    }
    node.addEventListener("pointerdown", handleDown)
    return () => {
      node.removeEventListener("pointerdown", handleDown)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
  }, [ref, onMove, onEnd])

  return (event: React.PointerEvent<HTMLElement>) => {
    onStart(event)
  }
}

void useDrag

function ColorPickerArea({
  className,
  style,
  ...props
}: React.ComponentProps<"div">) {
  const context = useColorPickerContext()
  const ref = React.useRef<HTMLDivElement | null>(null)
  const draggingRef = React.useRef(false)
  const rgba = context.rgba ?? { r: 0, g: 0, b: 0, a: 1 }
  const hsv = rgbToHsv(rgba)
  const pure = hueRgb(hsv.h)

  const updateFromPoint = (clientX: number, clientY: number, commit: boolean) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100)
    const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100)
    context.setRgba({ ...hsvToRgb(hsv.h, s, v), a: rgba.a }, "drag", commit)
  }

  React.useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!draggingRef.current) return
      updateFromPoint(event.clientX, event.clientY, false)
    }
    const handleUp = (event: PointerEvent) => {
      if (!draggingRef.current) return
      draggingRef.current = false
      updateFromPoint(event.clientX, event.clientY, true)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
    window.addEventListener("pointermove", handleMove)
    window.addEventListener("pointerup", handleUp)
    return () => {
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
  })

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let s = hsv.s
    let v = hsv.v
    const step = event.shiftKey ? 10 : 1
    let handled = true
    switch (event.key) {
      case "ArrowLeft":
        s = clamp(s - step, 0, 100)
        break
      case "ArrowRight":
        s = clamp(s + step, 0, 100)
        break
      case "ArrowUp":
        v = clamp(v + step, 0, 100)
        break
      case "ArrowDown":
        v = clamp(v - step, 0, 100)
        break
      case "Home":
        s = 0
        break
      case "End":
        s = 100
        break
      case "PageUp":
        v = clamp(v + 10, 0, 100)
        break
      case "PageDown":
        v = clamp(v - 10, 0, 100)
        break
      default:
        handled = false
    }
    if (handled) {
      event.preventDefault()
      context.setRgba({ ...hsvToRgb(hsv.h, s, v), a: rgba.a }, "keyboard", true)
    }
  }

  return (
    <div
      ref={ref}
      data-component-item="color-picker-area"
      data-color-picker-area=""
      role="slider"
      tabIndex={0}
      aria-label="Saturation and brightness"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(hsv.s)}
      aria-valuetext={`Saturation ${Math.round(hsv.s)}%, brightness ${Math.round(hsv.v)}%`}
      className={cn(
        "relative size-57.5 max-w-full min-w-0 touch-none outline-hidden select-none [print-color-adjust:exact] focus-visible:shadow-focus-ring forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        className
      )}
      style={{ cursor: "crosshair", ...style }}
      onPointerDown={(event) => {
        draggingRef.current = true
        event.currentTarget.focus()
        updateFromPoint(event.clientX, event.clientY, false)
      }}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <span
        className="pointer-events-none absolute inset-0 forced-color-adjust-none"
        aria-hidden="true"
        style={{
          backgroundColor: `rgb(${pure.r}, ${pure.g}, ${pure.b})`,
          backgroundImage:
            "linear-gradient(to top, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(to right, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 100%)",
        }}
      />
      <span
        className="absolute size-0"
        style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%` }}
      >
        <span
          data-component-item="color-picker-area-thumb"
          className="absolute inset-0 size-3.75 -translate-1/2 cursor-none touch-none rounded-full border-[1.5px] border-white shadow-[0_0_0_1px_var(--black-a7)] forced-color-adjust-none"
          style={{ backgroundColor: `rgb(${rgba.r}, ${rgba.g}, ${rgba.b})` }}
        />
      </span>
    </div>
  )
}

const sliderClass =
  "relative ms-2.5 w-3.5 shrink-0 cursor-interactive touch-none self-stretch rounded-[min(var(--corner-4),4px)] outline-hidden select-none before:absolute before:-inset-x-1.25 before:inset-y-0 focus-visible:shadow-focus-ring forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"

const sliderTrackClass =
  "absolute inset-0 rounded-[min(var(--corner-4),4px)] forced-color-adjust-none [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-[min(var(--corner-4),4px)] after:shadow-[inset_0_0_0_var(--hairline)_var(--black-a5)]"

const sliderThumbClass =
  "pointer-events-none absolute inset-x-px h-1.5 -translate-y-1/2 rounded-3 bg-white shadow-[0_1px_3px_var(--black-a7)] forced-color-adjust-none"

const HUE_GRADIENT = Array.from({ length: 24 }, (_, index) => {
  const hue = (index / 24) * 353
  const rgb = hslToRgb(hue, 1, 0.5)
  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b}) ${((index / 24) * 100).toFixed(3)}%`
}).join(", ")

function ColorPickerHueSlider({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = useColorPickerContext()
  const ref = React.useRef<HTMLDivElement | null>(null)
  const draggingRef = React.useRef(false)
  const rgba = context.rgba ?? { r: 0, g: 0, b: 0, a: 1 }
  const hsv = rgbToHsv(rgba)
  const hue = hsv.h

  const updateFromPoint = (clientY: number, commit: boolean) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const nextHue = clamp(((clientY - rect.top) / rect.height) * 353, 0, 353)
    const rgb = hsvToRgb(nextHue, Math.max(hsv.s, 1), Math.max(hsv.v, 1))
    context.setRgba({ ...rgb, a: rgba.a }, "drag", commit)
  }

  React.useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!draggingRef.current) return
      updateFromPoint(event.clientY, false)
    }
    const handleUp = (event: PointerEvent) => {
      if (!draggingRef.current) return
      draggingRef.current = false
      updateFromPoint(event.clientY, true)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
    window.addEventListener("pointermove", handleMove)
    window.addEventListener("pointerup", handleUp)
    return () => {
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
  })

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 1
    let next = hue
    let handled = true
    switch (event.key) {
      case "ArrowDown":
      case "ArrowLeft":
        next = clamp(hue + step, 0, 353)
        break
      case "ArrowUp":
      case "ArrowRight":
        next = clamp(hue - step, 0, 353)
        break
      case "Home":
        next = 0
        break
      case "End":
        next = 353
        break
      default:
        handled = false
    }
    if (handled) {
      event.preventDefault()
      const rgb = hsvToRgb(next, Math.max(hsv.s, 1), Math.max(hsv.v, 1))
      context.setRgba({ ...rgb, a: rgba.a }, "keyboard", true)
    }
  }

  const pct = (hue / 353) * 100
  const offset = ((0.5 - pct / 100) * 6).toFixed(3)

  return (
    <div
      ref={ref}
      data-component-item="color-picker-hue-slider"
      role="slider"
      tabIndex={0}
      aria-label="Hue"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={353}
      aria-valuenow={Math.round(hue)}
      aria-valuetext={`${Math.round(hue)} degrees`}
      className={cn(sliderClass, className)}
      onPointerDown={(event) => {
        draggingRef.current = true
        event.currentTarget.focus()
        updateFromPoint(event.clientY, false)
      }}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <span
        data-component-item="color-picker-hue-slider-track"
        className={sliderTrackClass}
        style={{ backgroundImage: `linear-gradient(${HUE_GRADIENT})` }}
      />
      <span
        data-component-item="color-picker-hue-slider-thumb"
        className={sliderThumbClass}
        style={{ top: `calc(${pct}% + ${offset}px)` }}
      />
    </div>
  )
}

function ColorPickerAlphaSlider({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = useColorPickerContext()
  const ref = React.useRef<HTMLDivElement | null>(null)
  const draggingRef = React.useRef(false)
  const rgba = context.rgba ?? { r: 0, g: 0, b: 0, a: 1 }
  const alpha = rgba.a

  const updateFromPoint = (clientY: number, commit: boolean) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const nextAlpha = clamp(1 - (clientY - rect.top) / rect.height, 0, 1)
    context.setAlpha(nextAlpha, "drag", commit)
  }

  React.useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!draggingRef.current) return
      updateFromPoint(event.clientY, false)
    }
    const handleUp = (event: PointerEvent) => {
      if (!draggingRef.current) return
      draggingRef.current = false
      updateFromPoint(event.clientY, true)
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
    window.addEventListener("pointermove", handleMove)
    window.addEventListener("pointerup", handleUp)
    return () => {
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
  })

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = (event.shiftKey ? 10 : 1) / 100
    let next = alpha
    let handled = true
    switch (event.key) {
      case "ArrowUp":
      case "ArrowRight":
        next = clamp(alpha + step, 0, 1)
        break
      case "ArrowDown":
      case "ArrowLeft":
        next = clamp(alpha - step, 0, 1)
        break
      case "Home":
        next = 0
        break
      case "End":
        next = 1
        break
      default:
        handled = false
    }
    if (handled) {
      event.preventDefault()
      context.setAlpha(next, "keyboard", true)
    }
  }

  return (
    <div
      ref={ref}
      data-component-item="color-picker-alpha-slider"
      role="slider"
      tabIndex={0}
      aria-label="Opacity"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(alpha * 100)}
      aria-valuetext={`${Math.round(alpha * 100)} percent`}
      className={cn(sliderClass, className)}
      onPointerDown={(event) => {
        draggingRef.current = true
        event.currentTarget.focus()
        updateFromPoint(event.clientY, false)
      }}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <span
        data-component-item="color-picker-alpha-slider-track"
        className={sliderTrackClass}
        style={{
          backgroundImage: `linear-gradient(rgb(${rgba.r}, ${rgba.g}, ${rgba.b}) 0%, rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, 0) 100%)`,
        }}
      />
      <span
        data-component-item="color-picker-alpha-slider-thumb"
        className={sliderThumbClass}
        style={{ top: `calc(${(1 - alpha) * 100}% + 2.4px)` }}
      />
    </div>
  )
}

export type ColorPickerOpacityProps = Omit<
  React.ComponentProps<typeof NumberField.Root>,
  "value" | "onValueChange" | "min" | "max" | "render" | "className"
> & {
  className?: string
}

function ColorPickerOpacity({
  className,
  disabled,
  ...props
}: ColorPickerOpacityProps) {
  const context = useColorPickerContext()
  const alpha = context.rgba?.a ?? 1
  const percent = Math.round(alpha * 100)
  return (
    <NumberField.Root
      data-component-item="color-picker-opacity"
      data-color-picker-opacity=""
      min={0}
      max={100}
      step={1}
      value={percent}
      disabled={disabled ?? context.disabled}
      readOnly={context.readOnly}
      onValueChange={(next) => {
        context.setAlpha((next ?? 100) / 100, "opacity", false)
      }}
      onValueCommitted={(next) => {
        context.setAlpha((next ?? 100) / 100, "opacity", true)
      }}
      className={cn(
        "group/field relative flex shrink-0 items-center self-stretch rounded-6 [print-color-adjust:exact] focus-within:z-1 focus-within:shadow-focus-ring data-scrubbing:z-1 data-scrubbing:shadow-focus-ring forced-colors:focus-within:outline-2 forced-colors:focus-within:outline-solid",
        className
      )}
      {...props}
    >
      <NumberField.Input
        data-component-item="color-picker-opacity-input"
        aria-label="Opacity"
        className="w-11 min-w-0 border-0 autofill-reset bg-transparent py-0 ps-1 pe-0 text-end text-14-regular text-text-main-strong tabular-nums outline-hidden autofill:bg-clip-text focus:ring-0 data-com-onepassword-filled:bg-clip-text data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2"
      />
      <NumberField.ScrubArea
        data-component-item="color-picker-opacity-scrub-area"
        role="presentation"
        className="relative flex cursor-scrub items-center gap-1 self-stretch select-none [print-color-adjust:exact] ps-1 pe-1.5 text-icon-main-weak [&_svg]:size-4 [&_svg]:shrink-0 group-not-data-disabled/field:not-data-readonly:hover:text-icon-main-base data-scrubbing:text-icon-main-base group-data-disabled/field:cursor-not-allowed data-readonly:cursor-auto"
      >
        %
      </NumberField.ScrubArea>
    </NumberField.Root>
  )
}

const ColorPickerNamespace = Object.assign(ColorPicker, {
  Root: ColorPicker,
  AlphaSlider: ColorPickerAlphaSlider,
  Area: ColorPickerArea,
  Close: ColorPickerClose,
  Control: ColorPickerControl,
  Description: ColorPickerDescription,
  Eyedropper: ColorPickerEyedropper,
  Group: ColorPickerGroup,
  Header: ColorPickerHeader,
  HueSlider: ColorPickerHueSlider,
  Label: ColorPickerLabel,
  Popup: ColorPickerPopup,
  Portal: ColorPickerPortal,
  Positioner: ColorPickerPositioner,
  Swatch: ColorPickerSwatch,
  Toolbar: ColorPickerToolbar,
})

export {
  ColorPickerNamespace as ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerClose,
  ColorPickerControl,
  ColorPickerDescription,
  ColorPickerError,
  ColorPickerEyedropper,
  ColorPickerGroup,
  ColorPickerHeader,
  ColorPickerHueSlider,
  ColorPickerLabel,
  ColorPickerOpacity,
  ColorPickerOptional,
  ColorPickerPopup,
  ColorPickerPortal,
  ColorPickerPositioner,
  ColorPickerSwatch,
  ColorPickerToolbar,
}
