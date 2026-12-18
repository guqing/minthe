"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "@/lib/cn";
import {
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
  formatTriggerDay,
  monthOfDay,
  parseDay,
  resolveLocale,
  resolveWeekStartsOn,
  todayInTimeZone,
} from "./date-picker-core";

type PopoverActions = { close: () => void; unmount: () => void };

type DatePickerContextValue = {
  value: string | null;
  selectDay: (day: string) => void;
};

const DatePickerContext = React.createContext<DatePickerContextValue | null>(
  null,
);

function useDatePickerContext() {
  const context = React.useContext(DatePickerContext);
  if (!context) {
    throw new Error("DatePicker parts must be used within <DatePicker>.");
  }
  return context;
}

export type DatePickerProps = {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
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

const DatePicker = React.forwardRef<HTMLFieldSetElement, DatePickerProps>(
  function DatePicker(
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
    const [internalValue, setInternalValue] = React.useState<string | null>(
      () => (parseDay(defaultValue) ? defaultValue : null),
    );
    const value =
      valueProp !== undefined
        ? parseDay(valueProp)
          ? valueProp
          : null
        : internalValue;
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = openProp ?? internalOpen;
    const actionsRef = React.useRef<PopoverActions | null>(null);

    const locale = resolveLocale(localeProp);
    const weekStartsOn = resolveWeekStartsOn(locale, weekStartsOnProp);
    const today = todayProp ?? todayInTimeZone(timeZone);
    const resolvedMin = parseDay(min) ? min : undefined;
    const resolvedMax =
      max === "today" ? today : parseDay(max) ? max : undefined;

    const [display, setDisplay] = React.useState<MonthParts>(() =>
      monthOfDay(value ?? today),
    );
    const displayRef = React.useRef(display);

    React.useEffect(() => {
      if (!open) return;
      const next = monthOfDay(value ?? today);
      if (
        next.year !== displayRef.current.year ||
        next.month !== displayRef.current.month
      ) {
        displayRef.current = next;
        setDisplay(next);
      }
    }, [open, value, today]);

    const labelId = React.useId();
    const triggerId = React.useId();
    const titleId = React.useId();

    const close = React.useCallback(() => {
      actionsRef.current?.close();
    }, []);

    const selectDay = React.useCallback(
      (day: string) => {
        if (valueProp === undefined) setInternalValue(day);
        onValueChange?.(day);
        close();
      },
      [valueProp, onValueChange, close],
    );

    const handleOpenChange = React.useCallback<
      NonNullable<React.ComponentProps<typeof Popover.Root>["onOpenChange"]>
    >(
      (nextOpen, details) => {
        if (openProp === undefined) setInternalOpen(nextOpen);
        onOpenChange?.(nextOpen, details);
      },
      [openProp, onOpenChange],
    );

    return (
      <DatePickerContext.Provider value={{ value, selectDay }}>
        <DateFieldContext.Provider
          value={{
            prefix: "date-picker",
            labelId,
            triggerId,
            titleId,
            valueNode: value ? formatTriggerDay(value, locale, today) : null,
            placeholder: "Select date",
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
              data-component-item="date-picker"
              data-input-field=""
              data-disabled={disabled ? "" : undefined}
              data-invalid={invalid ? "" : undefined}
              className={cn(
                "group/field flex min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid",
                className,
              )}
            >
              {name ? (
                <input
                  type="hidden"
                  name={name}
                  value={value ?? ""}
                  onChange={() => {}}
                />
              ) : null}
              {children}
            </fieldset>
          </Popover.Root>
        </DateFieldContext.Provider>
      </DatePickerContext.Provider>
    );
  },
);

function DatePickerHeader(props: React.ComponentProps<typeof DateHeader>) {
  return <DateHeader {...props} />;
}

function DatePickerLabel(props: React.ComponentProps<typeof DateLabel>) {
  return <DateLabel {...props} />;
}

function DatePickerOptional(props: React.ComponentProps<typeof DateOptional>) {
  return <DateOptional {...props} />;
}

function DatePickerDescription(
  props: React.ComponentProps<typeof DateDescription>,
) {
  return <DateDescription {...props} />;
}

function DatePickerError(props: React.ComponentProps<typeof DateError>) {
  return <DateError {...props} />;
}

function DatePickerTrigger(props: React.ComponentProps<typeof DateTrigger>) {
  return <DateTrigger {...props} />;
}

function DatePickerValue(props: React.ComponentProps<typeof DateValue>) {
  return <DateValue {...props} />;
}

function DatePickerPortal(props: React.ComponentProps<typeof DatePortal>) {
  return <DatePortal {...props} />;
}

function DatePickerPositioner(
  props: React.ComponentProps<typeof DatePositioner>,
) {
  return <DatePositioner {...props} />;
}

function DatePickerPopup(props: React.ComponentProps<typeof DatePopup>) {
  return <DatePopup {...props} />;
}

function DatePickerCalendar(
  props: Omit<
    React.ComponentProps<typeof DateCalendar>,
    "mode" | "start" | "end" | "onSelectDay"
  >,
) {
  const context = useDatePickerContext();
  return (
    <DateCalendar
      {...props}
      mode="single"
      start={context.value}
      end={context.value}
      onSelectDay={context.selectDay}
    />
  );
}

const DatePickerNamespace = Object.assign(DatePicker, {
  Root: DatePicker,
  Calendar: DatePickerCalendar,
  Description: DatePickerDescription,
  Header: DatePickerHeader,
  Label: DatePickerLabel,
  Optional: DatePickerOptional,
  Popup: DatePickerPopup,
  Portal: DatePickerPortal,
  Positioner: DatePickerPositioner,
  Trigger: DatePickerTrigger,
})

export {
  DatePickerNamespace as DatePicker,
  DatePickerCalendar,
  DatePickerDescription,
  DatePickerError,
  DatePickerHeader,
  DatePickerLabel,
  DatePickerOptional,
  DatePickerPopup,
  DatePickerPortal,
  DatePickerPositioner,
  DatePickerTrigger,
  DatePickerValue,
};
