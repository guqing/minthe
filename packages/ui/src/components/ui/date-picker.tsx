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

type DatePickerContextValue = {
  value: CalendarDate | null
  setValue: (value: CalendarDate | null) => void
  close: () => void
  minValue?: CalendarDate
  maxValue?: CalendarDate
  disabled: boolean
  locale: string
  weekStartsOn: DayOfWeek
  calendarRef: React.RefObject<HTMLDivElement | null>
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(
  null
)

function useDatePickerContext() {
  const context = React.useContext(DatePickerContext)
  if (!context) {
    throw new Error("DatePicker parts must be used within <DatePicker>.")
  }
  return context
}

export type DatePickerProps = {
  value?: CalendarDate | null
  defaultValue?: CalendarDate | null
  onValueChange?: (value: CalendarDate | null) => void
  minValue?: CalendarDate
  maxValue?: CalendarDate
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: PopoverRootProps["onOpenChange"]
  disabled?: boolean
  locale?: string
  weekStartsOn?: DayOfWeek
  children?: React.ReactNode
}

function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  minValue,
  maxValue,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  locale = "en-US",
  weekStartsOn = "sun",
  children,
}: DatePickerProps) {
  const [internalValue, setInternalValue] = React.useState<CalendarDate | null>(
    defaultValue
  )
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const actionsRef = React.useRef<PopoverActions | null>(null)
  const calendarRef = React.useRef<HTMLDivElement | null>(null)

  const selected = value !== undefined ? value : internalValue
  const isOpen = open ?? internalOpen

  const setValue = React.useCallback(
    (next: CalendarDate | null) => {
      if (value === undefined) {
        setInternalValue(next)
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
    <DatePickerContext.Provider
      value={{
        value: selected,
        setValue,
        close,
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
    </DatePickerContext.Provider>
  )
}

function DatePickerTrigger({
  className,
  children,
  placeholder = "Pick a date",
  format,
  disabled,
  ...props
}: PopoverTriggerProps & {
  placeholder?: string
  format?: (value: CalendarDate) => string
}) {
  const context = useDatePickerContext()
  const isDisabled = disabled ?? context.disabled
  const label = context.value
    ? (format?.(context.value) ??
      formatTriggerDate(context.value, context.locale))
    : placeholder

  return (
    <PopoverTrigger
      data-component="date-picker-trigger"
      data-placeholder={context.value ? undefined : ""}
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
            data-slot="date-picker-trigger-value"
            className={cn(
              "min-w-0 flex-1 truncate text-left",
              !context.value && "text-muted-foreground"
            )}
          >
            {label}
          </span>
        </>
      )}
    </PopoverTrigger>
  )
}

function DatePickerContent({
  className,
  children,
  align = "start",
  sideOffset = 4,
  initialFocus,
  ...props
}: Omit<PopoverContentProps, "align" | "sideOffset"> &
  Pick<PopoverContentProps, "align" | "sideOffset">) {
  const context = useDatePickerContext()
  return (
    <PopoverContent
      data-component="date-picker-content"
      align={align}
      sideOffset={sideOffset}
      initialFocus={
        initialFocus ??
        (() =>
          context.calendarRef.current?.querySelector<HTMLElement>(
            '[data-slot="date-picker-day"][tabindex="0"]'
          ) ?? null)
      }
      className={cn("w-auto p-3", className)}
      {...props}
    >
      {children ?? <DatePickerCalendar />}
    </PopoverContent>
  )
}

function DatePickerCalendar({ className }: { className?: string }) {
  const context = useDatePickerContext()
  const { value, minValue, maxValue, disabled, locale, weekStartsOn } = context
  const direction = useDirection()
  const todayDate = React.useMemo(() => today(getLocalTimeZone()), [])
  const [focusedDate, setFocusedDate] = React.useState<CalendarDate>(() =>
    clampDate(value ?? todayDate, minValue, maxValue)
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
    context.setValue(day)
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
      data-slot="date-picker-calendar"
      className={cn("flex w-fit flex-col gap-2", className)}
    >
      <div
        data-slot="date-picker-header"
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
          data-slot="date-picker-title"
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
        data-slot="date-picker-grid"
        aria-label={monthLabel}
        className="border-collapse"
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
                const isSelected = Boolean(value && isSameDay(day, value))
                const isFocusedDay = isSameDay(day, focusedDate)
                const isOutsideMonth = !isSameMonth(day, focusedDate)
                const isDisabledDay =
                  disabled ||
                  Boolean(minValue && day.compare(minValue) < 0) ||
                  Boolean(maxValue && day.compare(maxValue) > 0)

                return (
                  <td
                    key={key}
                    role="gridcell"
                    aria-selected={isSelected}
                    className="p-0.5 text-center"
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
                      data-slot="date-picker-day"
                      data-date={key}
                      data-selected={isSelected ? "" : undefined}
                      data-today={isToday(day, getLocalTimeZone()) ? "" : undefined}
                      data-outside-month={isOutsideMonth ? "" : undefined}
                      tabIndex={isFocusedDay ? 0 : -1}
                      disabled={isDisabledDay}
                      aria-label={formatFullDate(day, locale)}
                      onClick={() => selectDay(day)}
                      onFocus={() => {
                        if (!isDisabledDay && !isSameDay(day, focusedDate)) {
                          setFocusedDate(day)
                        }
                      }}
                      onKeyDown={(event) => handleDayKeyDown(event, day)}
                      className={cn(
                        "inline-flex size-8 items-center justify-center rounded-md text-body tabular-nums text-foreground outline-none transition-colors",
                        "hover:bg-accent focus-visible:bg-accent focus-visible:shadow-focus-ring",
                        "disabled:pointer-events-none disabled:opacity-50",
                        "data-[outside-month]:text-muted-foreground",
                        "data-[today]:text-label",
                        "data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary"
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
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
}
