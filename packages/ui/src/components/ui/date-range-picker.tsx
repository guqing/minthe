"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "@/lib/cn";
import {
  DATE_PRESET_BUTTON_CLASS,
  DateCalendar,
  DateDescription,
  DateError,
  DateFieldContext,
  DateHeader,
  DateLabel,
  DateOptional,
  DatePortal,
  DatePopup,
  DatePositioner,
  DateTrigger,
  DateValue,
  type MonthParts,
  addDays,
  compareDays,
  endOfWeekDay,
  formatDayAriaLabel,
  formatMonthTitle,
  parseDay,
  resolveLocale,
  resolveWeekStartsOn,
  startOfWeekDay,
  todayInTimeZone,
} from "./date-picker-core";

export type DateRange = {
  start: string;
  end: string;
  preset?: string;
};

export type DateRangeValue = DateRange | { preset: string } | null;

export type DateRangePresetRange =
  | { last: number; offset?: number }
  | { startOf: "week" | "month" | "year" }
  | { start: string | "min"; end?: string };

export type DateRangePresetProps = {
  value: string;
  range: DateRangePresetRange;
  children: React.ReactNode;
  className?: string;
};

type PopoverActions = { close: () => void; unmount: () => void };

type ResolvedPreset = {
  value: string;
  range: DateRangePresetRange;
  children: React.ReactNode;
};

type DateRangePickerContextValue = {
  effectiveStart: string | null;
  effectiveEnd: string | null;
  pendingStart: string | null;
  hoverDay: string | null;
  activePreset: string | null;
  selectDay: (day: string) => void;
  selectPreset: (preset: ResolvedPreset) => void;
  setHoverDay: (day: string | null) => void;
  today: string;
  min?: string;
  max?: string;
  weekStartsOn: number;
  resolvePreset: (range: DateRangePresetRange) => DateRange | null;
};

const DateRangePickerContext =
  React.createContext<DateRangePickerContextValue | null>(null);

function useDateRangePickerContext() {
  const context = React.useContext(DateRangePickerContext);
  if (!context) {
    throw new Error(
      "DateRangePicker parts must be used within <DateRangePicker>.",
    );
  }
  return context;
}

function zonedMidnightUtc(day: string, timeZone: string) {
  const parts = parseDay(day);
  if (!parts) return new Date(NaN);
  const target = Date.UTC(parts.year, parts.month - 1, parts.day);
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const offsetAt = (timestamp: number) => {
    const formatted = formatter.formatToParts(new Date(timestamp));
    const get = (type: string) =>
      Number(formatted.find((part) => part.type === type)?.value ?? 0);
    const asUtc = Date.UTC(
      get("year"),
      get("month") - 1,
      get("day"),
      get("hour"),
      get("minute"),
      get("second"),
    );
    return asUtc - timestamp;
  };
  let timestamp = target - offsetAt(target);
  timestamp = target - offsetAt(timestamp);
  return new Date(timestamp);
}

export function toInstantRange(
  range: { start: string; end: string; preset?: string },
  options: { timeZone: string },
) {
  const { timeZone } = options;
  const from = zonedMidnightUtc(range.start, timeZone);
  const to = zonedMidnightUtc(addDays(range.end, 1), timeZone);
  return { from, to };
}

function resolvePresetRange(
  range: DateRangePresetRange,
  context: {
    today: string;
    min?: string;
    max?: string;
    weekStartsOn: number;
  },
): DateRange | null {
  const { today, min, max, weekStartsOn } = context;
  let start: string;
  let end: string;
  if ("last" in range) {
    end = addDays(today, -(range.offset ?? 0));
    start = addDays(end, -(range.last - 1));
  } else if ("startOf" in range) {
    end = today;
    if (range.startOf === "week") start = startOfWeekDay(today, weekStartsOn);
    else if (range.startOf === "month") start = `${today.slice(0, 8)}01`;
    else start = `${today.slice(0, 4)}-01-01`;
  } else {
    if (range.start === "min") {
      if (!min) return null;
      start = min;
    } else {
      start = range.start;
    }
    end = range.end ?? today;
  }
  if (min && compareDays(start, min) < 0) start = min;
  if (max && compareDays(end, max) > 0) end = max;
  if (compareDays(start, end) > 0) return null;
  return { start, end };
}

function partName(type: unknown): string {
  if (typeof type === "function") {
    const fn = type as { displayName?: string; name?: string };
    return fn.displayName ?? fn.name ?? "";
  }
  if (type && typeof type === "object") {
    try {
      const ref = type as { displayName?: string; name?: string };
      return ref.displayName ?? (typeof ref.name === "string" ? ref.name : "");
    } catch {
      return "";
    }
  }
  return "";
}

function collectPresets(children: React.ReactNode, acc: ResolvedPreset[]) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    const props = child.props as DateRangePresetProps;
    const isPreset =
      child.type === DateRangePickerPreset ||
      partName(child.type) === "DateRangePickerPreset" ||
      (props.value !== undefined && props.range !== undefined);
    if (isPreset) {
      acc.push({
        value: props.value,
        range: props.range,
        children: props.children,
      });
      return;
    }
    const nested = (child.props as { children?: React.ReactNode }).children;
    if (nested) collectPresets(nested, acc);
  });
}

export function formatDateRange(
  range: DateRange,
  locale: string,
  today?: string,
) {
  const startParts = parseDay(range.start);
  const endParts = parseDay(range.end);
  if (!startParts || !endParts) return "";
  const fmt = (day: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(
      new Date(
        Date.UTC(
          parseDay(day)!.year,
          parseDay(day)!.month - 1,
          parseDay(day)!.day,
        ),
      ),
    );
  const referenceYear = parseDay(today)?.year ?? new Date().getUTCFullYear();
  const showYear = (year: number) => year !== referenceYear;
  if (range.start === range.end) {
    return fmt(range.start, {
      month: "short",
      day: "numeric",
      ...(showYear(startParts.year) ? { year: "numeric" as const } : {}),
    });
  }
  const yearSuffix = showYear(endParts.year) ? `, ${endParts.year}` : "";
  if (
    startParts.year === endParts.year &&
    startParts.month === endParts.month
  ) {
    return `${fmt(range.start, { month: "short", day: "numeric" })} – ${endParts.day}${yearSuffix}`;
  }
  if (startParts.year === endParts.year) {
    return `${fmt(range.start, { month: "short", day: "numeric" })} – ${fmt(range.end, { month: "short", day: "numeric" })}${yearSuffix}`;
  }
  return `${fmt(range.start, { month: "short", day: "numeric", year: "numeric" })} – ${fmt(range.end, { month: "short", day: "numeric", year: "numeric" })}`;
}

export type DateRangePickerProps = {
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onValueChange?: (
    value: DateRange,
    details: { reason: "preset" | "calendar" },
  ) => void;
  min?: string;
  max?: string;
  locale?: string;
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  timeZone?: string;
  today?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: React.ComponentProps<typeof Popover.Root>["onOpenChange"];
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  children?: React.ReactNode;
};

const DateRangePicker = React.forwardRef<
  HTMLFieldSetElement,
  DateRangePickerProps
>(function DateRangePicker(
  {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    min,
    max = "today",
    locale: localeProp = "en-US",
    weekStartsOn: weekStartsOnProp,
    timeZone,
    today: todayProp,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    invalid = false,
    name,
    className,
    children,
  },
  ref,
) {
  const [internalValue, setInternalValue] = React.useState<DateRangeValue>(
    () => defaultValue ?? null,
  );
  const value = valueProp !== undefined ? valueProp : internalValue;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = openProp ?? internalOpen;
  const actionsRef = React.useRef<PopoverActions | null>(null);
  const [pendingStart, setPendingStart] = React.useState<string | null>(null);
  const [hoverDay, setHoverDay] = React.useState<string | null>(null);

  const locale = resolveLocale(localeProp);
  const weekStartsOn = resolveWeekStartsOn(locale, weekStartsOnProp);
  const today = todayProp ?? todayInTimeZone(timeZone);
  const resolvedMin = parseDay(min) ? min : undefined;
  const resolvedMax = max === "today" ? today : parseDay(max) ? max : undefined;

  const presets = React.useMemo(() => {
    const acc: ResolvedPreset[] = [];
    collectPresets(children, acc);
    return acc;
  }, [children]);

  const resolvePreset = React.useCallback(
    (range: DateRangePresetRange) =>
      resolvePresetRange(range, {
        today,
        min: resolvedMin,
        max: resolvedMax,
        weekStartsOn,
      }),
    [today, resolvedMin, resolvedMax, weekStartsOn],
  );

  const effectiveRange: DateRange | null = React.useMemo(() => {
    if (!value) return null;
    if ("start" in value && "end" in value && value.start && value.end) {
      if (value.preset) {
        const preset = presets.find((item) => item.value === value.preset);
        if (preset) {
          const resolved = resolvePreset(preset.range);
          if (resolved) return resolved;
        }
      }
      return { start: value.start, end: value.end, preset: value.preset };
    }
    if ("preset" in value && value.preset) {
      const preset = presets.find((item) => item.value === value.preset);
      if (preset) return resolvePreset(preset.range);
    }
    return null;
  }, [value, presets, resolvePreset]);

  const activePreset = React.useMemo(() => {
    if (!effectiveRange) return null;
    for (const preset of presets) {
      const resolved = resolvePreset(preset.range);
      if (
        resolved &&
        resolved.start === effectiveRange.start &&
        resolved.end === effectiveRange.end
      ) {
        return preset.value;
      }
    }
    return null;
  }, [effectiveRange, presets, resolvePreset]);

  const activePresetNode = React.useMemo(() => {
    if (!activePreset) return null;
    return (
      presets.find((item) => item.value === activePreset)?.children ?? null
    );
  }, [activePreset, presets]);

  // A committed range opens on its end month so the focused endpoint (the
  // end day) is always visible, matching the reference picker.
  const displayDay = effectiveRange?.end ?? effectiveRange?.start ?? today;
  const [display, setDisplay] = React.useState<MonthParts>(() => {
    const parts = parseDay(displayDay);
    return parts
      ? { year: parts.year, month: parts.month }
      : { year: 1970, month: 1 };
  });
  const displayRef = React.useRef(display);

  React.useEffect(() => {
    if (!open) return;
    const parts = parseDay(displayDay);
    if (!parts) return;
    if (
      parts.year !== displayRef.current.year ||
      parts.month !== displayRef.current.month
    ) {
      const next = { year: parts.year, month: parts.month };
      displayRef.current = next;
      setDisplay(next);
    }
  }, [open, displayDay]);

  React.useEffect(() => {
    if (!open) {
      setPendingStart(null);
      setHoverDay(null);
    }
  }, [open]);

  const labelId = React.useId();
  const triggerId = React.useId();
  const titleId = React.useId();

  const close = React.useCallback(() => {
    actionsRef.current?.close();
  }, []);

  const emit = React.useCallback(
    (next: DateRange, reason: "preset" | "calendar") => {
      if (valueProp === undefined) setInternalValue(next);
      onValueChange?.(next, { reason });
    },
    [valueProp, onValueChange],
  );

  const selectDay = React.useCallback(
    (day: string) => {
      if (!pendingStart) {
        setPendingStart(day);
        setHoverDay(day);
        return;
      }
      const start = compareDays(pendingStart, day) <= 0 ? pendingStart : day;
      const end = compareDays(pendingStart, day) <= 0 ? day : pendingStart;
      setPendingStart(null);
      setHoverDay(null);
      const matched = presets.find((preset) => {
        const resolved = resolvePreset(preset.range);
        return resolved && resolved.start === start && resolved.end === end;
      });
      emit(
        matched ? { start, end, preset: matched.value } : { start, end },
        "calendar",
      );
      close();
    },
    [pendingStart, presets, resolvePreset, emit, close],
  );

  const selectPreset = React.useCallback(
    (preset: ResolvedPreset) => {
      const resolved = resolvePreset(preset.range);
      if (!resolved) return;
      setPendingStart(null);
      setHoverDay(null);
      emit({ ...resolved, preset: preset.value }, "preset");
      close();
    },
    [resolvePreset, emit, close],
  );

  const valueNode = activePresetNode
    ? activePresetNode
    : effectiveRange
      ? formatDateRange(effectiveRange, locale, today)
      : null;

  const handleOpenChange = React.useCallback<
    NonNullable<React.ComponentProps<typeof Popover.Root>["onOpenChange"]>
  >(
    (nextOpen, details) => {
      if (
        !nextOpen &&
        details.reason === "escape-key" &&
        pendingStart !== null
      ) {
        details.cancel();
        setPendingStart(null);
        setHoverDay(null);
        return;
      }
      if (openProp === undefined) setInternalOpen(nextOpen);
      onOpenChange?.(nextOpen, details);
    },
    [openProp, onOpenChange, pendingStart],
  );

  return (
    <DateRangePickerContext.Provider
      value={{
        effectiveStart: effectiveRange?.start ?? null,
        effectiveEnd: effectiveRange?.end ?? null,
        pendingStart,
        hoverDay,
        activePreset,
        selectDay,
        selectPreset,
        setHoverDay,
        today,
        min: resolvedMin,
        max: resolvedMax,
        weekStartsOn,
        resolvePreset,
      }}
    >
      <DateFieldContext.Provider
        value={{
          prefix: "date-range-picker",
          labelId,
          triggerId,
          titleId,
          valueNode,
          placeholder: "Select dates",
          open,
          setOpen: (next) => {
            if (openProp === undefined) setInternalOpen(next);
          },
          disabled,
          invalid,
          locale,
          weekStartsOn,
          today,
          min: resolvedMin,
          max: resolvedMax,
          display,
          setDisplay: (next) => {
            displayRef.current = next;
            setDisplay(next);
          },
        }}
      >
        <Popover.Root
          open={open}
          onOpenChange={handleOpenChange}
          actionsRef={actionsRef}
        >
          <fieldset
            ref={ref}
            data-component-item="date-range-picker"
            data-input-field=""
            data-disabled={disabled ? "" : undefined}
            data-invalid={invalid ? "" : undefined}
            className={cn(
              "group/field flex w-50 max-w-full min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid",
              className,
            )}
          >
            {name ? (
              <input
                type="hidden"
                name={name}
                value={
                  effectiveRange
                    ? `${effectiveRange.start}/${effectiveRange.end}`
                    : ""
                }
                onChange={() => {}}
              />
            ) : null}
            {children}
          </fieldset>
        </Popover.Root>
      </DateFieldContext.Provider>
    </DateRangePickerContext.Provider>
  );
});

function DateRangePickerHeader(props: React.ComponentProps<typeof DateHeader>) {
  return <DateHeader {...props} />;
}

function DateRangePickerLabel(props: React.ComponentProps<typeof DateLabel>) {
  return <DateLabel {...props} />;
}

function DateRangePickerOptional(
  props: React.ComponentProps<typeof DateOptional>,
) {
  return <DateOptional {...props} />;
}

function DateRangePickerDescription(
  props: React.ComponentProps<typeof DateDescription>,
) {
  return <DateDescription {...props} />;
}

function DateRangePickerError(props: React.ComponentProps<typeof DateError>) {
  return <DateError {...props} />;
}

function DateRangePickerTrigger(
  props: React.ComponentProps<typeof DateTrigger>,
) {
  return <DateTrigger {...props} />;
}

function DateRangePickerValue(props: React.ComponentProps<typeof DateValue>) {
  return <DateValue {...props} />;
}

function DateRangePickerPortal(props: React.ComponentProps<typeof DatePortal>) {
  return <DatePortal {...props} />;
}

function DateRangePickerPositioner(
  props: React.ComponentProps<typeof DatePositioner>,
) {
  return <DatePositioner {...props} />;
}

function DateRangePickerPopup(props: React.ComponentProps<typeof DatePopup>) {
  return <DatePopup {...props} />;
}

function DateRangePickerCalendar(
  props: Omit<
    React.ComponentProps<typeof DateCalendar>,
    | "mode"
    | "start"
    | "end"
    | "previewDay"
    | "onPreviewDay"
    | "onPreviewLeave"
    | "onSelectDay"
  >,
) {
  const context = useDateRangePickerContext();
  return (
    <DateCalendar
      {...props}
      mode="range"
      start={context.pendingStart ?? context.effectiveStart}
      end={context.pendingStart ? null : context.effectiveEnd}
      previewDay={context.pendingStart ? context.hoverDay : null}
      onPreviewDay={context.setHoverDay}
      onPreviewLeave={() => context.setHoverDay(null)}
      onSelectDay={context.selectDay}
    />
  );
}

function DateRangePickerPresets({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="date-range-picker-presets"
      className={cn(
        "relative flex shrink-0 flex-col gap-0.5 p-2.5 max-sm:grid max-sm:grid-cols-2",
        className,
      )}
      {...props}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-y-(--hairline) -end-1 w-2 shrink-0 self-stretch text-stroke-main-base max-sm:hidden"
        aria-orientation="vertical"
        data-component-item="divider"
        data-orientation="vertical"
        role="separator"
      >
        <div
          className="absolute inset-y-0 left-1/2 w-px origin-left scale-x-50 bg-current [print-color-adjust:exact] print:scale-x-100 forced-colors:bg-[CanvasText]"
          data-component-item="divider-line"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-x-(--hairline) -bottom-1 py-1 text-stroke-main-base sm:hidden"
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
  );
}

function DateRangePickerPreset({
  value,
  range,
  children,
  className,
  ...props
}: DateRangePresetProps & Omit<React.ComponentProps<"button">, "value">) {
  const context = useDateRangePickerContext();
  const resolved = context.resolvePreset(range);
  if (!resolved) return null;
  const active = context.activePreset === value;
  return (
    <button
      type="button"
      data-component-item="date-range-picker-preset"
      data-variant="ghost"
      data-active={active ? "" : undefined}
      aria-current={active ? true : undefined}
      data-date-range-preset=""
      className={cn(DATE_PRESET_BUTTON_CLASS, className)}
      onClick={() => context.selectPreset({ value, range, children })}
      {...props}
    >
      <span className="px-1" data-component-item="button-label">
        {children}
      </span>
    </button>
  );
}

const DateRangePickerNamespace = Object.assign(DateRangePicker, {
  Root: DateRangePicker,
  Calendar: DateRangePickerCalendar,
  Description: DateRangePickerDescription,
  Header: DateRangePickerHeader,
  Label: DateRangePickerLabel,
  Popup: DateRangePickerPopup,
  Portal: DateRangePickerPortal,
  Positioner: DateRangePickerPositioner,
  Preset: DateRangePickerPreset,
  Presets: DateRangePickerPresets,
  Trigger: DateRangePickerTrigger,
})

export {
  DateRangePickerNamespace as DateRangePicker,
  DateRangePickerCalendar,
  DateRangePickerDescription,
  DateRangePickerError,
  DateRangePickerHeader,
  DateRangePickerLabel,
  DateRangePickerOptional,
  DateRangePickerPopup,
  DateRangePickerPortal,
  DateRangePickerPositioner,
  DateRangePickerPreset,
  DateRangePickerPresets,
  DateRangePickerTrigger,
  DateRangePickerValue,
};
