import { DateRangePickerPresetsDemo } from "@/components/examples/date-range-picker/presets"
import { DateRangePickerControlledDemo } from "@/components/examples/date-range-picker/controlled"
import { DateRangePickerCalendarOnlyDemo } from "@/components/examples/date-range-picker/calendar-only"
import { DateRangePickerPlayground } from "@/components/playgrounds/date-range-picker"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "date-range-picker",
  title: "Date range picker",
  description: "A Select-style trigger that opens preset buttons next to a one-month range calendar.",
  group: "Components",
  playground: <DateRangePickerPlayground />,
  examples: [
    {
      id: "presets",
      title: "Presets",
      description: "Presets sit next to the calendar. Store the preset key, not the dates, so Last 7 days keeps rolling.",
      render: <DateRangePickerPresetsDemo />,
      code: exampleSources["date-range-picker/presets"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description: "`onValueChange` fires once per commit. `toInstantRange` turns the days into `Date` objects for an API call.",
      render: <DateRangePickerControlledDemo />,
      code: exampleSources["date-range-picker/controlled"],
    },
    {
      id: "calendar-only",
      title: "Calendar only",
      description: "Without presets, the popup holds only the calendar.",
      render: <DateRangePickerCalendarOnlyDemo />,
      code: exampleSources["date-range-picker/calendar-only"],
    },
  ],
  anatomy: "<DateRangePicker defaultValue={{ preset: \"last-7-days\" }} min=\"2020-01-01\">\n  <DateRangePickerHeader>\n    <DateRangePickerLabel>Period</DateRangePickerLabel>\n  </DateRangePickerHeader>\n  <DateRangePickerTrigger size=\"base\" />\n  <DateRangePickerPortal>\n    <DateRangePickerPositioner>\n      <DateRangePickerPopup>\n        <DateRangePickerPresets>\n          <DateRangePickerPreset range={{ last: 1 }} value=\"today\">\n            Today\n          </DateRangePickerPreset>\n          <DateRangePickerPreset range={{ last: 7 }} value=\"last-7-days\">\n            Last 7 days\n          </DateRangePickerPreset>\n        </DateRangePickerPresets>\n        <DateRangePickerCalendar />\n      </DateRangePickerPopup>\n    </DateRangePickerPositioner>\n  </DateRangePickerPortal>\n</DateRangePicker>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "value, defaultValue",
          type: "{ start, end, preset? } | { preset } | null",
          default: "null",
          required: false,
          description: "Days are `\"YYYY-MM-DD\"`. When `preset` names a rendered `Preset`, its range wins over stored dates.",
        },
        {
          name: "onValueChange",
          type: "(value: DateRange, { reason: \"preset\" | \"calendar\" }) => void",
          required: false,
          description: "Fires once per commit: a preset click or the second day click. `value.preset` is set when the range equals a preset.",
        },
        {
          name: "min",
          type: "string",
          required: false,
          description: "A `YYYY-MM-DD` day; earlier days are disabled. Presets are clamped to it, and one with nothing left (All time without `min` ) is not rendered.",
        },
        {
          name: "max",
          type: "string",
          default: "\"today\"",
          required: false,
          description: "A `YYYY-MM-DD` day or `\"today\"`; only `max` accepts `\"today\"`. Presets are clamped to it.",
        },
        {
          name: "locale",
          type: "string",
          default: "\"en-US\"",
          required: false,
          description: "BCP 47 tag for the month title, weekdays, day labels, trigger text, and week start. Invalid tags fall back to `\"en-US\"`.",
        },
        {
          name: "weekStartsOn",
          type: "0 | 1 | 2 | 3 | 4 | 5 | 6",
          required: false,
          description: "`0` is Sunday. Defaults to the locale's. Pass it when browsers disagree (for `zh-CN`, Safari says Sunday).",
        },
        {
          name: "timeZone",
          type: "string",
          required: false,
          description: "IANA zone; defaults to the browser's. Decides today and `max=\"today\"`.",
        },
        {
          name: "today",
          type: "string",
          required: false,
          description: "Today in `timeZone` as `YYYY-MM-DD`, computed on the server. Seeds presets and the trigger text until the browser clock takes over.",
        },
        {
          name: "open, defaultOpen, onOpenChange",
          type: "boolean",
          required: false,
          description: "",
        },
        {
          name: "disabled, invalid",
          type: "boolean",
          default: "false",
          required: false,
          description: "`invalid` sets `aria-invalid` on the trigger.",
        },
        {
          name: "name",
          type: "string",
          required: false,
          description: "Hidden input with `start/end` (an ISO 8601 interval, empty when unset). A form reset restores `defaultValue`.",
        },
      ],
    },
    {
      part: "Error",
      props: [
        {
          name: "match",
          type: "boolean",
          default: "true",
          required: false,
          description: "Shows whenever rendered, so render it only while the value is invalid.",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "size",
          type: "\"base\" | \"small\"",
          required: true,
          description: "32px or 28px.",
        },
        {
          name: "surface",
          type: "1 | 2",
          default: "1",
          required: false,
          description: "",
        },
      ],
    },
    {
      part: "Preset",
      props: [
        {
          name: "value",
          type: "string",
          required: true,
          description: "The key you store in a URL.",
        },
        {
          name: "range",
          type: "{ last, offset? } | { startOf: \"week\" | \"month\" | \"year\" } | { start: \"YYYY-MM-DD\" | \"min\", end? }",
          required: true,
          description: "`last: 7` is today and the six days before.",
        },
      ],
    },
    {
      part: "Positioner",
      props: [
        {
          name: "align",
          type: "\"start\" | \"center\" | \"end\"",
          default: "\"start\"",
          required: false,
          description: "Mentha default; Base UI's is `\"center\"`.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: "PreviousMonth",
          required: false,
          description: "Defaults to `\"Previous month\"` and `\"Next month\"`. Pass it to translate.",
        },
      ],
    },
  ],
  keys: [
    { keys: "← / →", action: "Moves by day." },
    { keys: "↑ / ↓", action: "Moves by week." },
    { keys: "Page Up / Page Down", action: "Moves by month." },
    { keys: "Shift + Page Up / Page Down", action: "Moves by year." },
    { keys: "Home / End", action: "Jumps to the week’s start or end." },
    { keys: "Esc", action: "Drops a half-picked range, then closes." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"date-range-picker\"", description: "Root `<fieldset>`." },
    { name: "data-component-item=\"date-range-picker-trigger\"", description: "The Select-style trigger." },
    { name: "data-component-item=\"date-range-picker-presets\" / -preset", description: "The preset column and buttons; `data-active`." },
    { name: "data-component-item=\"date-range-picker-calendar-day\"", description: "A day cell; `data-range`, `data-band`, `data-today`, `data-outside`, `data-disabled`." },
    { name: "data-component-item=\"date-range-picker-calendar-day-label\"", description: "The day pill; `data-selected`." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
      {
        part: "Header",
        accepts: ["justify-between"],
        lookWith: [],
      },
      {
        part: "Label",
        accepts: ["sr-only"],
        lookWith: [],
      },
      {
        part: "Positioner",
        accepts: ["z-*"],
        lookWith: ["align"],
      },
    ],
  },
  accessibility: [
    "The calendar is a `role=\"grid\"` with arrow, Page Up/Down, Shift Page Up/Down, and Home/End navigation.",
    "Opening with the keyboard focuses the active preset, then the first preset, then a day.",
    "Esc first drops a half-picked range, then closes without changing the value.",
    "The trigger exposes `data-placeholder` until a range is selected.",
  ],
  gotchas: [
    "Presets must be visible in the JSX passed to Root.",
    "Store `value.preset` in the URL when set so rolling presets stay current.",
    "Use one zone per page for Root, `toInstantRange`, and the server’s `today`.",
    "The first day click starts a range and the second commits and closes.",
  ],
  patterns: [
    {
      title: "URL state",
      description: "Store the preset key when set so the link keeps rolling.",
      code: "<DateRangePicker.Root value={range} onValueChange={(next) => setRange(next.preset ? { preset: next.preset } : next)}>…</DateRangePicker.Root>",
    },
  ],
})
