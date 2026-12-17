"use client"

import * as React from "react"
import {
  CalendarDate,
  type DayOfWeek,
  endOfMonth,
  endOfWeek,
  getLocalTimeZone,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  today,
} from "@internationalized/date"
import { useDirection } from "@base-ui/react/direction-provider"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/cn"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type PopoverRootProps = React.ComponentProps<typeof Popover>
type PopoverContentProps = React.ComponentProps<typeof PopoverContent>
type PopoverTriggerProps = React.ComponentProps<typeof PopoverTrigger>
type PopoverActions = { close: () => void; unmount: () => void }

export type DateRange = {
  start: CalendarDate | null
  end: CalendarDate | null
}

export type DateRangePreset = {
  label: React.ReactNode
  range: DateRange | (() => DateRange)
}

const EMPTY_RANGE: DateRange = { start: null, end: null }

function toUtcDate(date: CalendarDate) {
  return new Date(Date.UTC(date.year, date.month - 1, date.day))
}

function formatMonthYear(date: CalendarDate, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(toUtcDate(date))
}

function formatFullDate(date: CalendarDate, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(toUtcDate(date))
}

function formatTriggerDate(date: CalendarDate, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(toUtcDate(date))
}

function clampDate(
  date: CalendarDate,
  minValue?: CalendarDate,
  maxValue?: CalendarDate
) {
  if (minValue && date.compare(minValue) < 0) return minValue
  if (maxValue && date.compare(maxValue) > 0) return maxValue
  return date
}

function getWeekdayHeaders(locale: string, weekStartsOn: DayOfWeek) {
  const shortFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  })
  const longFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    timeZone: "UTC",
  })
  const base = startOfWeek(new CalendarDate(2023, 1, 1), locale, weekStartsOn)
  return Array.from({ length: 7 }, (_, index) => {
    const day = base.add({ days: index })
    return {
      short: shortFormatter.format(toUtcDate(day)),
      long: longFormatter.format(toUtcDate(day)),
    }
  })
}

function sameRange(a: DateRange, b: DateRange) {
  const sameDate = (left: CalendarDate | null, right: CalendarDate | null) => {
    if (!left && !right) return true
    if (!left || !right) return false
    return isSameDay(left, right)
  }
  return sameDate(a.start, b.start) && sameDate(a.end, b.end)
}

function resolvePresetRange(preset: DateRangePreset): DateRange {
  return typeof preset.range === "function" ? preset.range() : preset.range
}

type DateRangePickerContextValue = {
  range: DateRange
  setRange: (range: DateRange) => void
  close: () => void
  presets: DateRangePreset[]
  minValue?: CalendarDate
  maxValue?: CalendarDate
  disabled: boolean
  locale: string
  weekStartsOn: DayOfWeek
  calendarRef: React.RefObject<HTMLDivElement | null>
}

const DateRangePickerContext =
  React.createContext<DateRangePickerContextValue | null>(null)

function useDateRangePickerContext() {
  const context = React.useContext(DateRangePickerContext)
  if (!context) {
    throw new Error(
      "DateRangePicker parts must be used within <DateRangePicker>."
    )
  }
  return context
}

export type DateRangePickerProps = {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange) => void
  minValue?: CalendarDate
  maxValue?: CalendarDate
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: PopoverRootProps["onOpenChange"]
  disabled?: boolean
  locale?: string
  weekStartsOn?: DayOfWeek
  presets?: DateRangePreset[]
  children?: React.ReactNode
}

function DateRangePicker({
  value,
  defaultValue = EMPTY_RANGE,
  onValueChange,
  minValue,
  maxValue,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  locale = "en-US",
  weekStartsOn = "sun",
  presets = [],
  children,
}: DateRangePickerProps) {
  const [internalRange, setInternalRange] = React.useState<DateRange>(
    () => defaultValue
  )
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const actionsRef = React.useRef<PopoverActions | null>(null)
  const calendarRef = React.useRef<HTMLDivElement | null>(null)

  const currentRange = value ?? internalRange
  const isOpen = open ?? internalOpen

  const setRange = React.useCallback(
    (next: DateRange) => {
      if (value === undefined) {
        setInternalRange(next)
      }
      onValueChange?.(next)
    },
    [value, onValueChange]
  )

  const handleOpenChange = React.useCallback<
    NonNullable<PopoverRootProps["onOpenChange"]>
  >(
    (nextOpen, eventDetails) => {
      if (open === undefined) {
        setInternalOpen(nextOpen)
      }
      onOpenChange?.(nextOpen, eventDetails)
    },
    [open, onOpenChange]
  )

  const close = React.useCallback(() => {
    actionsRef.current?.close()
  }, [])

  return (
    <DateRangePickerContext.Provider
      value={{
        range: currentRange,
        setRange,
        close,
        presets,
        minValue,
        maxValue,
        disabled,
        locale,
        weekStartsOn,
        calendarRef,
      }}
    >
      <Popover
        open={isOpen}
        onOpenChange={handleOpenChange}
        actionsRef={actionsRef}
      >
        {children}
      </Popover>
    </DateRangePickerContext.Provider>
  )
}

function defaultRangeLabel(range: DateRange, locale: string) {
  const start = range.start
    ? formatTriggerDate(range.start, locale)
    : null
  const end = range.end ? formatTriggerDate(range.end, locale) : null
  if (start && end) {
    if (range.start && range.end && isSameDay(range.start, range.end)) {
      return start
    }
    return `${start} – ${end}`
  }
  if (start) return `${start} – …`
  if (end) return `… – ${end}`
  return null
}

function DateRangePickerTrigger({
  className,
  children,
  placeholder = "Pick a date range",
  format,
  disabled,
  ...props
}: PopoverTriggerProps & {
  placeholder?: string
  format?: (range: DateRange) => string
}) {
  const context = useDateRangePickerContext()
  const isDisabled = disabled ?? context.disabled
  const label =
    (format ? format(context.range) : null) ??
    defaultRangeLabel(context.range, context.locale) ??
    placeholder
  const hasValue = Boolean(context.range.start || context.range.end)

  return (
    <PopoverTrigger
      data-component="date-range-picker-trigger"
      data-placeholder={hasValue ? undefined : ""}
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
          <CalendarIcon
            className="size-4 shrink-0 text-icon"
            aria-hidden="true"
          />
          <span
            data-slot="date-range-picker-trigger-value"
            className={cn(
              "min-w-0 flex-1 truncate text-left",
              !hasValue && "text-muted-foreground"
            )}
          >
            {label}
          </span>
        </>
      )}
    </PopoverTrigger>
  )
}

function DateRangePickerPresets({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = useDateRangePickerContext()
  if (context.presets.length === 0) return null

  return (
    <div
      data-slot="date-range-picker-presets"
      role="group"
      aria-label="Presets"
      className={cn(
        "flex min-w-32 flex-col gap-0.5 border-r border-border pr-3",
        className
      )}
      {...props}
    >
      {context.presets.map((preset, index) => {
        const range = resolvePresetRange(preset)
        const active = sameRange(range, context.range)
        return (
          <Button
            key={index}
            type="button"
            variant={active ? "secondary" : "ghost"}
            size="small"
            data-component="date-range-picker-preset"
            data-active={active ? "" : undefined}
            aria-pressed={active}
            disabled={context.disabled}
            className="justify-start"
            onClick={() => {
              context.setRange(range)
              context.close()
            }}
          >
            {preset.label}
          </Button>
        )
      })}
    </div>
  )
}

function DateRangePickerContent({
  className,
  children,
  align = "start",
  sideOffset = 4,
  initialFocus,
  ...props
}: Omit<PopoverContentProps, "align" | "sideOffset"> &
  Pick<PopoverContentProps, "align" | "sideOffset">) {
  const context = useDateRangePickerContext()
  return (
    <PopoverContent
      data-component="date-range-picker-content"
      align={align}
      sideOffset={sideOffset}
      initialFocus={
        initialFocus ??
        (() =>
          context.calendarRef.current?.querySelector<HTMLElement>(
            '[data-slot="date-range-picker-day"][tabindex="0"]'
          ) ?? null)
      }
      className={cn("w-auto p-3", className)}
      {...props}
    >
      {children ?? (
        <div className="flex items-start gap-3">
          <DateRangePickerPresets />
          <DateRangePickerCalendar />
        </div>
      )}
    </PopoverContent>
  )
}

function DateRangePickerCalendar({ className }: { className?: string }) {
  const context = useDateRangePickerContext()
  const {
    range,
    minValue,
    maxValue,
    disabled,
    locale,
    weekStartsOn,
  } = context
  const direction = useDirection()
  const todayDate = React.useMemo(() => today(getLocalTimeZone()), [])
  const [focusedDate, setFocusedDate] = React.useState<CalendarDate>(() =>
    clampDate(range.start ?? range.end ?? todayDate, minValue, maxValue)
  )
  const [hoveredDate, setHoveredDate] = React.useState<CalendarDate | null>(
    null
  )
  const pendingFocusRef = React.useRef(false)
  const dayRefs = React.useRef(new Map<string, HTMLButtonElement>())

  const weekdays = React.useMemo(
    () => getWeekdayHeaders(locale, weekStartsOn),
    [locale, weekStartsOn]
  )

  const weeks = React.useMemo(() => {
    const monthStart = startOfMonth(focusedDate)
    const monthEnd = endOfMonth(focusedDate)
    const gridStart = startOfWeek(monthStart, locale, weekStartsOn)
    const gridEnd = endOfWeek(monthEnd, locale, weekStartsOn)
    const days: CalendarDate[] = []
    let cursor = gridStart
    while (cursor.compare(gridEnd) <= 0) {
      days.push(cursor)
      cursor = cursor.add({ days: 1 })
    }
    const rows: CalendarDate[][] = []
    for (let index = 0; index < days.length; index += 7) {
      rows.push(days.slice(index, index + 7))
    }
    return rows
  }, [focusedDate, locale, weekStartsOn])

  const effectiveRange = React.useMemo<DateRange>(() => {
    if (range.start && !range.end && hoveredDate) {
      const [start, end] =
        range.start.compare(hoveredDate) <= 0
          ? [range.start, hoveredDate]
          : [hoveredDate, range.start]
      return { start, end }
    }
    return range
  }, [range, hoveredDate])

  React.useEffect(() => {
    if (!pendingFocusRef.current) return
    pendingFocusRef.current = false
    dayRefs.current.get(focusedDate.toString())?.focus()
  }, [focusedDate])

  const moveFocus = (next: CalendarDate) => {
    pendingFocusRef.current = true
    setFocusedDate(clampDate(next, minValue, maxValue))
  }

  const canGoPreviousMonth =
    !disabled &&
    (!minValue ||
      startOfMonth(focusedDate).compare(startOfMonth(minValue)) > 0)
  const canGoNextMonth =
    !disabled &&
    (!maxValue || startOfMonth(focusedDate).compare(startOfMonth(maxValue)) < 0)

  const selectDay = (day: CalendarDate) => {
    if (!range.start || range.end) {
      context.setRange({ start: day, end: null })
      setHoveredDate(day)
      return
    }
    if (day.compare(range.start) < 0) {
      context.setRange({ start: day, end: null })
      setHoveredDate(day)
      return
    }
    context.setRange({ start: range.start, end: day })
    context.close()
  }

  const handleDayKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    day: CalendarDate
  ) => {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault()
        moveFocus(
          direction === "rtl"
            ? day.add({ days: 1 })
            : day.subtract({ days: 1 })
        )
        break
      case "ArrowRight":
        event.preventDefault()
        moveFocus(
          direction === "rtl"
            ? day.subtract({ days: 1 })
            : day.add({ days: 1 })
        )
        break
      case "ArrowUp":
        event.preventDefault()
        moveFocus(day.subtract({ days: 7 }))
        break
      case "ArrowDown":
        event.preventDefault()
        moveFocus(day.add({ days: 7 }))
        break
      case "Home":
        event.preventDefault()
        moveFocus(startOfWeek(day, locale, weekStartsOn))
        break
      case "End":
        event.preventDefault()
        moveFocus(endOfWeek(day, locale, weekStartsOn))
        break
      case "PageUp":
        event.preventDefault()
        moveFocus(
          day.subtract({ months: 1, years: event.shiftKey ? 1 : 0 })
        )
        break
      case "PageDown":
        event.preventDefault()
        moveFocus(day.add({ months: 1, years: event.shiftKey ? 1 : 0 }))
        break
      default:
        break
    }
  }

  const monthLabel = formatMonthYear(focusedDate, locale)

  return (
    <div
      ref={context.calendarRef}
      data-slot="date-range-picker-calendar"
      className={cn("flex w-fit flex-col gap-2", className)}
    >
      <div
        data-slot="date-range-picker-header"
        className="flex items-center justify-between gap-2"
      >
        <Button
          variant="ghost"
          size="small"
          shape="square"
          type="button"
          aria-label="Previous month"
          disabled={!canGoPreviousMonth}
          onClick={() => moveFocus(focusedDate.subtract({ months: 1 }))}
        >
          <ChevronLeftIcon />
        </Button>
        <div
          data-slot="date-range-picker-title"
          aria-live="polite"
          className="text-label text-foreground"
        >
          {monthLabel}
        </div>
        <Button
          variant="ghost"
          size="small"
          shape="square"
          type="button"
          aria-label="Next month"
          disabled={!canGoNextMonth}
          onClick={() => moveFocus(focusedDate.add({ months: 1 }))}
        >
          <ChevronRightIcon />
        </Button>
      </div>

      <table
        role="grid"
        data-slot="date-range-picker-grid"
        aria-label={monthLabel}
        className="border-collapse"
        onMouseLeave={() => setHoveredDate(null)}
      >
        <thead>
          <tr>
            {weekdays.map((weekday) => (
              <th
                key={weekday.long}
                scope="col"
                className="px-0 pb-1 text-center text-meta-sm font-normal text-muted-foreground"
              >
                <abbr title={weekday.long} className="no-underline">
                  {weekday.short}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((day) => {
                const key = day.toString()
                const isRangeStart = Boolean(
                  effectiveRange.start &&
                    isSameDay(day, effectiveRange.start)
                )
                const isRangeEnd = Boolean(
                  effectiveRange.end && isSameDay(day, effectiveRange.end)
                )
                const isInRange =
                  Boolean(effectiveRange.start && effectiveRange.end) &&
                  Boolean(
                    effectiveRange.start &&
                      effectiveRange.end &&
                      day.compare(effectiveRange.start) >= 0 &&
                      day.compare(effectiveRange.end) <= 0
                  )
                const isFocusedDay = isSameDay(day, focusedDate)
                const isOutsideMonth = !isSameMonth(day, focusedDate)
                const isDisabledDay =
                  disabled ||
                  Boolean(minValue && day.compare(minValue) < 0) ||
                  Boolean(maxValue && day.compare(maxValue) > 0)
                const isEdge = isRangeStart || isRangeEnd

                return (
                  <td
                    key={key}
                    role="gridcell"
                    aria-selected={isInRange}
                    className="p-0 text-center"
                  >
                    <button
                      ref={(node) => {
                        if (node) {
                          dayRefs.current.set(key, node)
                        } else {
                          dayRefs.current.delete(key)
                        }
                      }}
                      type="button"
                      data-slot="date-range-picker-day"
                      data-date={key}
                      data-selected={isInRange ? "" : undefined}
                      data-range-start={isRangeStart ? "" : undefined}
                      data-range-end={isRangeEnd ? "" : undefined}
                      data-in-range={isInRange ? "" : undefined}
                      data-today={isToday(day, getLocalTimeZone()) ? "" : undefined}
                      data-outside-month={isOutsideMonth ? "" : undefined}
                      tabIndex={isFocusedDay ? 0 : -1}
                      disabled={isDisabledDay}
                      aria-label={formatFullDate(day, locale)}
                      onClick={() => selectDay(day)}
                      onMouseEnter={() => {
                        if (range.start && !range.end) {
                          setHoveredDate(day)
                        }
                      }}
                      onFocus={() => {
                        if (!isDisabledDay) {
                          if (!isSameDay(day, focusedDate)) {
                            setFocusedDate(day)
                          }
                          if (range.start && !range.end) {
                            setHoveredDate(day)
                          }
                        }
                      }}
                      onKeyDown={(event) => handleDayKeyDown(event, day)}
                      className={cn(
                        "inline-flex size-8 items-center justify-center rounded-md text-body tabular-nums outline-none transition-colors focus-visible:shadow-focus-ring",
                        "disabled:pointer-events-none disabled:opacity-50",
                        isInRange && "bg-accent text-accent-foreground",
                        isEdge &&
                          "bg-primary text-primary-foreground",
                        !isRangeStart && isInRange && "rounded-l-none",
                        !isRangeEnd && isInRange && "rounded-r-none",
                        isEdge
                          ? "hover:bg-primary focus-visible:bg-primary"
                          : "hover:bg-accent focus-visible:bg-accent",
                        !isInRange && isOutsideMonth && "text-muted-foreground",
                        !isInRange && !isOutsideMonth && "text-foreground",
                        isToday(day, getLocalTimeZone()) && !isInRange && "text-label"
                      )}
                    >
                      {day.day}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export {
  DateRangePicker,
  DateRangePickerCalendar,
  DateRangePickerContent,
  DateRangePickerPresets,
  DateRangePickerTrigger,
}
