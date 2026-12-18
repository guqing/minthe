"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "@/lib/cn";

export type DayParts = { year: number; month: number; day: number };
export type MonthParts = { year: number; month: number };

const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseDay(value: string | null | undefined): DayParts | null {
  if (!value) return null;
  const match = value.match(DAY_RE);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function formatDay(parts: DayParts) {
  return `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

export function dayUtcDate(day: string) {
  const parts = parseDay(day);
  if (!parts) return new Date(NaN);
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
}

export function dayToEpoch(day: string) {
  return Math.floor(dayUtcDate(day).getTime() / 86400000);
}

export function epochToDay(epoch: number) {
  const d = new Date(epoch * 86400000);
  return formatDay({
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  });
}

export function addDays(day: string, amount: number) {
  return epochToDay(dayToEpoch(day) + amount);
}

export function compareDays(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function clampDay(day: string, min?: string, max?: string) {
  if (min && compareDays(day, min) < 0) return min;
  if (max && compareDays(day, max) > 0) return max;
  return day;
}

export function dayOfWeek(day: string) {
  return dayUtcDate(day).getUTCDay();
}

export function startOfWeekDay(day: string, weekStartsOn: number) {
  const diff = (dayOfWeek(day) - weekStartsOn + 7) % 7;
  return addDays(day, -diff);
}

export function endOfWeekDay(day: string, weekStartsOn: number) {
  return addDays(startOfWeekDay(day, weekStartsOn), 6);
}

export function startOfMonthDay(parts: MonthParts) {
  return formatDay({ year: parts.year, month: parts.month, day: 1 });
}

export function endOfMonthDay(parts: MonthParts) {
  const d = new Date(Date.UTC(parts.year, parts.month, 0));
  return formatDay({
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
  });
}

export function monthOfDay(day: string): MonthParts {
  const parts = parseDay(day);
  if (!parts) {
    const now = new Date();
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 };
  }
  return { year: parts.year, month: parts.month };
}

export function addMonths(month: MonthParts, amount: number): MonthParts {
  const index = month.year * 12 + (month.month - 1) + amount;
  return {
    year: Math.floor(index / 12),
    month: (((index % 12) + 12) % 12) + 1,
  };
}

export function compareMonths(a: MonthParts, b: MonthParts) {
  return a.year * 12 + a.month - (b.year * 12 + b.month);
}

export function todayInTimeZone(timeZone?: string) {
  const now = new Date();
  const resolvedZone = timeZone || undefined;
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: resolvedZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const parts = formatter.formatToParts(now);
    const get = (type: string) =>
      Number(parts.find((p) => p.type === type)?.value ?? 0);
    return formatDay({
      year: get("year"),
      month: get("month"),
      day: get("day"),
    });
  } catch {
    return formatDay({
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
    });
  }
}

export function resolveLocale(locale: string | undefined) {
  const value = locale || "en-US";
  try {
    new Intl.DateTimeFormat(value);
    return value;
  } catch {
    return "en-US";
  }
}

export function resolveWeekStartsOn(
  locale: string,
  weekStartsOn: number | undefined,
) {
  if (
    weekStartsOn !== undefined &&
    Number.isInteger(weekStartsOn) &&
    weekStartsOn >= 0 &&
    weekStartsOn <= 6
  ) {
    return weekStartsOn;
  }
  try {
    const intlLocale = new Intl.Locale(locale) as Intl.Locale & {
      weekInfo?: { firstDay?: number };
      getWeekInfo?: () => { firstDay?: number };
    };
    const info = intlLocale.weekInfo ?? intlLocale.getWeekInfo?.();
    const firstDay = info?.firstDay;
    if (typeof firstDay === "number") {
      return firstDay === 7 ? 0 : firstDay;
    }
  } catch {
    // Fall through.
  }
  return 0;
}

function formatUtc(
  day: string,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone: "UTC",
  }).format(dayUtcDate(day));
}

function currentUtcYear() {
  return new Date().getUTCFullYear();
}

/**
 * Trigger labels drop the year when it matches the picker's current year,
 * matching the reference client ("Jul 26" instead of "Jul 26, 2026").
 */
export function formatTriggerDay(day: string, locale: string, today?: string) {
  const year = parseDay(day)?.year;
  const referenceYear = parseDay(today)?.year ?? currentUtcYear();
  return formatUtc(day, locale, {
    month: "short",
    day: "numeric",
    ...(year !== undefined && year !== referenceYear
      ? { year: "numeric" as const }
      : {}),
  });
}

export function formatMonthTitle(month: MonthParts, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(month.year, month.month - 1, 1)));
}

export function formatDayAriaLabel(day: string, locale: string) {
  return formatUtc(day, locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function getWeekdays(locale: string, weekStartsOn: number) {
  const narrowFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "narrow",
    timeZone: "UTC",
  });
  const longFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    timeZone: "UTC",
  });
  const base = startOfWeekDay("2023-01-01", weekStartsOn);
  return Array.from({ length: 7 }, (_, index) => {
    const day = addDays(base, index);
    const date = dayUtcDate(day);
    return {
      narrow: narrowFormatter.format(date),
      long: longFormatter.format(date),
    };
  });
}

/**
 * The reference grid always renders 6 weeks (42 days) starting at the week
 * containing the first of the month, so paging never changes the height.
 * Days outside the month are included and stay interactive.
 */
export function getMonthWeeks(month: MonthParts, weekStartsOn: number) {
  const start = startOfWeekDay(startOfMonthDay(month), weekStartsOn);
  return Array.from({ length: 6 }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, dayIndex) =>
      addDays(start, weekIndex * 7 + dayIndex),
    ),
  );
}

export const DATE_TRIGGER_BUTTON_CLASS =
  "group/trigger relative flex w-full min-w-0 cursor-interactive touch-manipulation items-center gap-1.5 rounded-6 px-2 py-1.5 text-14-regular text-text-main-strong outline-hidden select-none [print-color-adjust:exact] data-[size=small]:py-1 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak forced-colors:border [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon-main-weak bg-surface-main-surface-1 not-data-disabled:enabled:hover:bg-hover-base-surface-main-surface-1 data-popup-open:bg-hover-base-surface-main-surface-1 group-not-data-invalid/field:focus-visible:after:shadow-weak-focus not-data-disabled:group-data-invalid/field:focus-visible:after:shadow-weak-focus not-data-disabled:group-data-invalid/field:after:shadow-weak-destructive forced-colors:not-data-disabled:group-data-invalid/field:border-2 disabled:cursor-not-allowed not-in-data-disabled:disabled:opacity-50 data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50";

export const DATE_CALENDAR_BUTTON_CLASS =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong w-7 px-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 not-data-disabled:aria-disabled:hover:bg-transparent";

export const DATE_PRESET_BUTTON_CLASS =
  "relative inline-flex cursor-interactive touch-manipulation items-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 h-7 px-2 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong w-full justify-start";

export const DATE_POPUP_CLASS =
  "relative flex max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base outline-hidden select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-box-6 after:shadow-strong forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2";

const INFO_PATH =
  "M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z";

function InfoIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      className={className}
      {...props}
    >
      <path
        clipRule="evenodd"
        d={INFO_PATH}
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

function CalendarIcon({ prefix }: { prefix: string }) {
  return (
    <svg
      aria-hidden="true"
      data-component-item={`${prefix}-trigger-icon`}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path
        d="M2.66667 4.66667C2.66667 3.93029 3.26362 3.33333 4 3.33333H12C12.7364 3.33333 13.3333 3.93029 13.3333 4.66667V12C13.3333 12.7364 12.7364 13.3333 12 13.3333H4C3.26362 13.3333 2.66667 12.7364 2.66667 12V4.66667Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M2.66667 6.66667H13.3333M5.33333 3.33333V2M10.6667 3.33333V2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ChevronGrabberIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path
        d="M5.333 6 8 3.333 10.667 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M5.333 10 8 12.667 10.667 10"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export type DateFieldContextValue = {
  prefix: "date-picker" | "date-range-picker";
  labelId: string;
  triggerId: string;
  titleId: string;
  valueNode: React.ReactNode | null;
  placeholder: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled: boolean;
  invalid: boolean;
  locale: string;
  weekStartsOn: number;
  today: string;
  min?: string;
  max?: string;
  display: MonthParts;
  setDisplay: (month: MonthParts) => void;
};

export const DateFieldContext =
  React.createContext<DateFieldContextValue | null>(null);

export function useDateFieldContext() {
  const context = React.useContext(DateFieldContext);
  if (!context)
    throw new Error("Date picker parts must be used within its Root.");
  return context;
}

export function DateHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = useDateFieldContext();
  return (
    <div
      data-component-item={`${context.prefix}-header`}
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  );
}

export function DateLabel({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const context = useDateFieldContext();
  return (
    <div
      data-component-item={`${context.prefix}-label`}
      id={context.labelId}
      className={cn(
        "flex items-center gap-1 text-13-bold text-text-main-strong group-data-disabled/field:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-1">{children}</span>
    </div>
  );
}

export function DateOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const context = useDateFieldContext();
  return (
    <span
      data-component-item={`${context.prefix}-optional`}
      className={cn("text-13-regular text-text-main-weak", className)}
      {...props}
    />
  );
}

const descriptionClass =
  "flex items-start gap-1 text-13-regular text-text-main-base [:where([class~='group/field']):has([data-input-error])_&]:hidden [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weaker";

export function DateDescription({
  className,
  children,
  icon,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  const context = useDateFieldContext();
  return (
    <p
      data-component-item={`${context.prefix}-description`}
      className={cn(descriptionClass, className)}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item={`${context.prefix}-description-icon`} />
      ) : (
        icon
      )}
      <span data-component-item={`${context.prefix}-description-text`}>
        {children}
      </span>
    </p>
  );
}

export function DateError({
  className,
  children,
  match = true,
  icon,
  ...props
}: React.ComponentProps<"div"> & {
  match?: boolean | keyof ValidityState;
  icon?: React.ReactNode;
}) {
  const context = useDateFieldContext();
  if (match === false) return null;
  return (
    <div
      data-component-item={`${context.prefix}-error`}
      role="alert"
      className={cn(
        "hidden items-start gap-1 has-data-input-error:flex [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-alert-destructive",
        className,
      )}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item={`${context.prefix}-error-icon`} />
      ) : (
        icon
      )}
      <span className="sr-only select-none">Error:</span>
      <div
        data-component-item={`${context.prefix}-error-text`}
        data-input-error=""
        data-invalid=""
        className="text-13-regular text-text-alert-destructive"
      >
        {children}
      </div>
    </div>
  );
}

export function DateValue({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const context = useDateFieldContext();
  const placeholder = children ?? context.placeholder;
  const hasValue =
    context.valueNode !== null && context.valueNode !== undefined;
  return (
    <span
      data-component-item={`${context.prefix}-value`}
      data-placeholder={hasValue ? undefined : ""}
      dir="auto"
      className={cn(
        "min-w-0 flex-1 truncate px-0.5 data-placeholder:text-text-main-weak ltr:text-left rtl:text-right",
        className,
      )}
      {...props}
    >
      {hasValue ? context.valueNode : placeholder}
    </span>
  );
}

export type DateTriggerProps = React.ComponentProps<typeof Popover.Trigger> & {
  size: "base" | "small";
  surface?: 1 | 2;
};

export function DateTrigger({
  size,
  surface = 1,
  className,
  children,
  ...props
}: DateTriggerProps) {
  const context = useDateFieldContext();
  const hasValue =
    context.valueNode !== null && context.valueNode !== undefined;
  return (
    <Popover.Trigger
      id={context.triggerId}
      data-component-item={`${context.prefix}-trigger`}
      data-size={size}
      data-surface={surface}
      data-placeholder={hasValue ? undefined : ""}
      data-disabled={context.disabled ? "" : undefined}
      disabled={context.disabled}
      aria-invalid={context.invalid || undefined}
      aria-labelledby={`${context.labelId} ${context.triggerId}`}
      type="button"
      className={cn(
        DATE_TRIGGER_BUTTON_CLASS,
        surface === 2 && "bg-surface-main-surface-2",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <CalendarIcon prefix={context.prefix} />
          <DateValue />
          <span
            aria-hidden="true"
            data-component-item={`${context.prefix}-icon`}
            className="ms-0.5 flex shrink-0 items-center text-icon-main-weak group-not-data-placeholder/trigger:text-icon-main-base [&>svg]:size-4"
          >
            <ChevronGrabberIcon />
          </span>
        </>
      )}
    </Popover.Trigger>
  );
}

export function DatePortal({
  children,
  ...props
}: React.ComponentProps<typeof Popover.Portal>) {
  return <Popover.Portal {...props}>{children}</Popover.Portal>;
}

export function DatePositioner({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof Popover.Positioner>) {
  const context = useDateFieldContext();
  return (
    <Popover.Positioner
      data-component-item={`${context.prefix}-positioner`}
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cn("z-50 print:hidden", className)}
      {...props}
    />
  );
}

const DATE_POPUP_INITIAL_FOCUS_SELECTORS = [
  '[data-date-range-preset][data-active]',
  '[data-date-range-preset]:not([data-disabled])',
  '[role="grid"] [tabindex="0"]',
];

export function DatePopup({
  className,
  children,
  initialFocus,
  ...props
}: React.ComponentProps<typeof Popover.Popup>) {
  const context = useDateFieldContext();
  const popupRef = React.useRef<HTMLDivElement | null>(null);
  const resolvedInitialFocus =
    initialFocus ??
    ((openType: "mouse" | "touch" | "pen" | "keyboard" | "") => {
      const popup = popupRef.current;
      if (openType !== "keyboard" || popup === null) return popup ?? true;
      for (const selector of DATE_POPUP_INITIAL_FOCUS_SELECTORS) {
        const element = popup.querySelector<HTMLElement>(selector);
        if (element) return element;
      }
      return true;
    });
  return (
    <Popover.Popup
      ref={popupRef}
      data-component-item={`${context.prefix}-popup`}
      aria-labelledby={`${context.labelId} ${context.titleId}`}
      initialFocus={resolvedInitialFocus}
      className={cn(DATE_POPUP_CLASS, className)}
      {...props}
    >
      <div className="min-h-0 w-full scrollbar-none overflow-x-hidden overflow-y-auto overscroll-none rounded-box-6 [&::-webkit-scrollbar]:hidden">
        <div className="flex min-h-full max-sm:flex-col">{children}</div>
      </div>
    </Popover.Popup>
  );
}

const dayCellClass =
  "group/day relative cursor-interactive touch-manipulation p-0 outline-hidden select-none [print-color-adjust:exact] before:pointer-events-none before:absolute before:inset-y-0 before:hidden before:bg-surface-special-gray forced-colors:outline-0 forced-colors:before:hidden data-band:before:block data-[band=middle]:before:-inset-x-1.25 data-[band=first]:before:start-0 data-[band=first]:before:-end-1.25 data-[band=last]:before:-start-1.25 data-[band=last]:before:end-0 data-[band=start]:before:start-1/2 data-[band=start]:before:-end-1.25 data-[band=end]:before:-start-1.25 data-[band=end]:before:end-1/2 data-disabled:cursor-not-allowed";

const dayLabelClass =
  "relative flex size-7 items-center justify-center gap-0.5 rounded-4 px-1.5 py-1 text-14-bold text-text-main-base [print-color-adjust:exact] group-focus-visible/day:shadow-weak-focus after:absolute after:-inset-x-1.25 after:-inset-y-1 forced-colors:outline-0 forced-colors:outline-solid forced-colors:group-focus-visible/day:outline-2 not-data-disabled:not-data-selected:hover:bg-surface-hover-base-strong data-[range=middle]:text-text-main-strong forced-colors:data-[range=middle]:border forced-colors:data-[range=middle]:border-[Highlight] data-selected:bg-surface-brand-base data-selected:text-text-main-on-brand forced-colors:data-selected:border-2 forced-colors:data-selected:border-[Highlight] data-disabled:opacity-50";

export type CalendarProps = {
  mode: "single" | "range";
  start?: string | null;
  end?: string | null;
  /** Day under the pointer or keyboard focus while a range start is pending. */
  previewDay?: string | null;
  onPreviewDay?: (day: string) => void;
  onPreviewLeave?: () => void;
  onSelectDay: (day: string) => void;
  onClose?: () => void;
  className?: string;
  "aria-label"?: string;
};

export function DateCalendar({
  mode,
  start,
  end,
  previewDay,
  onPreviewDay,
  onPreviewLeave,
  onSelectDay,
  className,
  ...props
}: CalendarProps) {
  const context = useDateFieldContext();
  const {
    prefix,
    locale,
    weekStartsOn,
    today,
    min,
    max,
    disabled,
    display,
    setDisplay,
    titleId,
  } = context;
  const weekdays = React.useMemo(
    () => getWeekdays(locale, weekStartsOn),
    [locale, weekStartsOn],
  );
  const weeks = React.useMemo(
    () => getMonthWeeks(display, weekStartsOn),
    [display, weekStartsOn],
  );

  const previewing = mode === "range" && Boolean(start) && !end;
  let rangeStart = start;
  let rangeEnd = end;
  if (previewing && start) {
    if (previewDay && compareDays(previewDay, start) < 0) {
      rangeStart = previewDay;
      rangeEnd = start;
    } else if (previewDay && compareDays(previewDay, start) > 0) {
      rangeStart = start;
      rangeEnd = previewDay;
    } else {
      rangeStart = start;
      rangeEnd = start;
    }
  }

  const initialFocusDay = (() => {
    const gridStart = weeks[0][0];
    const gridEnd = weeks[weeks.length - 1][6];
    const inGrid = (day: string) => day >= gridStart && day <= gridEnd;
    // A completed range opens on its end day, matching the reference; fall
    // back to the start, then today, then the first of the month.
    const seeds = mode === "range" && end ? [end, start] : [start];
    for (const seed of seeds) {
      if (seed && parseDay(seed) && inGrid(seed)) return seed;
    }
    if (today >= startOfMonthDay(display) && today <= endOfMonthDay(display))
      return today;
    return startOfMonthDay(display);
  })();
  const [focusedDay, setFocusedDay] = React.useState(initialFocusDay);
  const dayRefs = React.useRef(new Map<string, HTMLTableCellElement>());
  const focusRequested = React.useRef(false);
  const gridRef = React.useRef<HTMLTableElement | null>(null);

  React.useEffect(() => {
    setFocusedDay((current) => {
      if (
        current >= startOfMonthDay(display) &&
        current <= endOfMonthDay(display)
      )
        return current;
      return initialFocusDay;
    });
  }, [display, initialFocusDay]);

  React.useEffect(() => {
    if (!focusRequested.current) return;
    focusRequested.current = false;
    const node = dayRefs.current.get(focusedDay);
    if (node) node.focus();
    else gridRef.current?.focus();
  }, [focusedDay, display]);

  const isDisabledDay = (day: string) =>
    disabled ||
    Boolean(min && compareDays(day, min) < 0) ||
    Boolean(max && compareDays(day, max) > 0);

  const moveFocus = (day: string) => {
    const clamped = clampDay(day, min, max);
    focusRequested.current = true;
    const month = monthOfDay(clamped);
    if (compareMonths(month, display) !== 0) setDisplay(month);
    setFocusedDay(clamped);
    if (previewing) onPreviewDay?.(clamped);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTableCellElement>,
    day: string,
  ) => {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        moveFocus(addDays(day, -1));
        break;
      case "ArrowRight":
        event.preventDefault();
        moveFocus(addDays(day, 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        moveFocus(addDays(day, -7));
        break;
      case "ArrowDown":
        event.preventDefault();
        moveFocus(addDays(day, 7));
        break;
      case "Home":
        event.preventDefault();
        moveFocus(startOfWeekDay(day, weekStartsOn));
        break;
      case "End":
        event.preventDefault();
        moveFocus(endOfWeekDay(day, weekStartsOn));
        break;
      case "PageUp":
        event.preventDefault();
        moveFocus(addDays(day, event.shiftKey ? -365 : -30));
        break;
      case "PageDown":
        event.preventDefault();
        moveFocus(addDays(day, event.shiftKey ? 365 : 30));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!isDisabledDay(day)) onSelectDay(day);
        break;
      default:
        break;
    }
  };

  const canPrev = !min || compareMonths(display, monthOfDay(min)) > 0;
  const canNext = !max || compareMonths(display, monthOfDay(max)) < 0;
  const monthTitle = formatMonthTitle(display, locale);

  return (
    <div
      data-component-item={`${prefix}-calendar`}
      className={cn(
        "flex min-w-0 flex-col gap-8 bg-surface-main-surface-2 px-4 py-2.5",
        className,
      )}
      {...props}
    >
      <div
        data-component-item={`${prefix}-calendar-header`}
        className="flex items-center justify-between gap-2"
      >
        <div
          data-component-item={`${prefix}-calendar-title`}
          id={titleId}
          aria-live="off"
          className="min-w-0 truncate text-14-bold text-text-main-weak"
        >
          {monthTitle}
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            data-component-item={`${prefix}-previous-month`}
            data-variant="ghost"
            aria-label="Previous month"
            aria-disabled={!canPrev || undefined}
            className={DATE_CALENDAR_BUTTON_CLASS}
            onClick={() => {
              if (canPrev) setDisplay(addMonths(display, -1));
            }}
          >
            <svg
              className="rtl:rotate-180"
              aria-hidden="true"
              fill="none"
              height="16"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                d="M10 2.66666L5.13807 7.52857C4.87772 7.78892 4.87772 8.21103 5.13807 8.47138L10 13.3333"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>
          <button
            type="button"
            data-component-item={`${prefix}-next-month`}
            data-variant="ghost"
            aria-label="Next month"
            aria-disabled={!canNext || undefined}
            className={DATE_CALENDAR_BUTTON_CLASS}
            onClick={() => {
              if (canNext) setDisplay(addMonths(display, 1));
            }}
          >
            <svg
              className="rtl:rotate-180"
              aria-hidden="true"
              fill="none"
              height="16"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                d="M6 2.66666L10.8619 7.52857C11.1223 7.78892 11.1223 8.21103 10.8619 8.47138L6 13.3333"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      </div>
      <table
        ref={gridRef}
        role="grid"
        tabIndex={-1}
        aria-labelledby={titleId}
        aria-multiselectable={mode === "range" || undefined}
        data-component-item={`${prefix}-calendar-grid`}
        className="-mx-2.5 -my-2 border-separate border-spacing-x-2.5 border-spacing-y-2"
        onPointerLeave={() => {
          if (previewing) onPreviewLeave?.();
        }}
      >
        <thead>
          <tr>
            {weekdays.map((weekday) => (
              <th
                key={weekday.long}
                scope="col"
                data-component-item={`${prefix}-calendar-weekday`}
                className="size-7 p-0 text-center text-14-bold text-text-main-weak"
              >
                <span aria-hidden="true">{weekday.narrow}</span>
                <span className="sr-only select-none">{weekday.long}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex} data-component-item={`${prefix}-calendar-week`}>
              {week.map((day, dayIndex) => {
                const parts = parseDay(day);
                if (!parts) return null;
                const outside =
                  parts.month !== display.month || parts.year !== display.year;
                const dayDisabled = isDisabledDay(day);
                const isStart = Boolean(rangeStart && day === rangeStart);
                const isEnd = Boolean(rangeEnd && day === rangeEnd);
                const inRange = Boolean(
                  mode === "range" &&
                  rangeStart &&
                  rangeEnd &&
                  compareDays(day, rangeStart) >= 0 &&
                  compareDays(day, rangeEnd) <= 0,
                );
                let range: "single" | "start" | "middle" | "end" | undefined;
                if (mode === "single") {
                  range = isStart ? "single" : undefined;
                } else if (isStart && isEnd) {
                  range = "single";
                } else if (isStart) {
                  range = "start";
                } else if (isEnd) {
                  range = "end";
                } else if (inRange) {
                  range = "middle";
                }
                const selected =
                  range === "single" ||
                  range === "start" ||
                  range === "end" ||
                  day === start;
                let band:
                  "first" | "middle" | "last" | "start" | "end" | undefined;
                if (range === "start") {
                  if (dayIndex !== 6) band = "start";
                } else if (range === "end") {
                  if (dayIndex !== 0) band = "end";
                } else if (range === "middle") {
                  if (dayIndex === 0) band = "first";
                  else if (dayIndex === 6) band = "last";
                  else band = "middle";
                }
                const isToday = day === today;
                return (
                  <td
                    key={day}
                    ref={(node) => {
                      if (node) dayRefs.current.set(day, node);
                      else dayRefs.current.delete(day);
                    }}
                    role="gridcell"
                    aria-label={formatDayAriaLabel(day, locale)}
                    aria-selected={inRange || selected}
                    aria-disabled={dayDisabled || undefined}
                    data-component-item={`${prefix}-calendar-day`}
                    data-day={dayToEpoch(day)}
                    data-date={day}
                    data-outside={outside ? "" : undefined}
                    data-today={isToday ? "" : undefined}
                    data-disabled={dayDisabled ? "" : undefined}
                    data-range={range}
                    data-band={band}
                    tabIndex={focusedDay === day ? 0 : -1}
                    onPointerEnter={() => {
                      if (!previewing || dayDisabled) return;
                      onPreviewDay?.(day);
                    }}
                    onClick={() => {
                      if (dayDisabled) return;
                      setFocusedDay(day);
                      onSelectDay(day);
                    }}
                    onFocus={() => {
                      if (!dayDisabled) setFocusedDay(day);
                    }}
                    onKeyDown={(event) => handleKeyDown(event, day)}
                    className={cn(dayCellClass)}
                  >
                    <span
                      aria-hidden="true"
                      data-component-item={`${prefix}-calendar-day-label`}
                      data-range={range}
                      data-selected={selected ? "" : undefined}
                      data-disabled={dayDisabled ? "" : undefined}
                      className={dayLabelClass}
                    >
                      {parts.day}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DateCalendarHeaderPlaceholder() {
  return null;
}
