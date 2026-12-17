import { DatePickerLabeledDemo } from "@/components/examples/date-picker/labeled"
import { DatePickerFutureDemo } from "@/components/examples/date-picker/future"
import { DatePickerPlayground } from "@/components/playgrounds/date-picker"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "date-picker",
  title: "Date picker",
  description: "Select-style trigger that opens a one-month calendar for picking one day.",
  group: "Components",
  playground: <DatePickerPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "A trigger styled like Select opens a one-month calendar. Days after today are disabled by default.",
      render: <DatePickerLabeledDemo />,
      code: exampleSources["date-picker/labeled"],
    },
    {
      id: "future",
      title: "Future dates",
      description: "Pass a later `max` to allow future days, such as for an expiry date. The value is a `YYYY-MM-DD` string.",
      render: <DatePickerFutureDemo />,
      code: exampleSources["date-picker/future"],
    },
  ],
  anatomy: "<DatePicker defaultValue=\"2026-10-01\" min=\"2020-01-01\">\n  <DatePickerHeader>\n    <DatePickerLabel>Since</DatePickerLabel>\n  </DatePickerHeader>\n  <DatePickerTrigger size=\"base\" />\n  <DatePickerPortal>\n    <DatePickerPositioner>\n      <DatePickerPopup>\n        <DatePickerCalendar />\n      </DatePickerPopup>\n    </DatePickerPositioner>\n  </DatePickerPortal>\n</DatePicker>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "value, defaultValue",
          type: "string | null",
          default: "null",
          required: false,
          description: "A `YYYY-MM-DD` day, with no time and no zone.",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          required: false,
          description: "Fires once per pick.",
        },
        {
          name: "min",
          type: "string",
          required: false,
          description: "A `YYYY-MM-DD` day; earlier days are disabled.",
        },
        {
          name: "max",
          type: "string",
          default: "\"today\"",
          required: false,
          description: "A `YYYY-MM-DD` day or `\"today\"`. Pass a later `max` for future days (expiry dates, schedules).",
        },
        {
          name: "locale",
          type: "string",
          default: "\"en-US\"",
          required: false,
          description: "BCP 47 tag for month title, weekdays, day labels, trigger text, and week start.",
        },
        {
          name: "weekStartsOn",
          type: "0 | 1 | 2 | 3 | 4 | 5 | 6",
          required: false,
          description: "`0` is Sunday. Defaults to the locale's.",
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
          description: "Today in `timeZone` as `YYYY-MM-DD`, from the server, so the server HTML drops the current year (\"Jul 26\").",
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
          description: "Hidden input with the `YYYY-MM-DD` value, empty when unset. A form reset restores `defaultValue`.",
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
    { keys: "Esc", action: "Closes without changing the value." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"date-picker\"", description: "Root `<fieldset>`." },
    { name: "data-component-item=\"date-picker-trigger\"", description: "The Select-style trigger." },
    { name: "data-component-item=\"date-picker-popup\"", description: "The portaled dialog." },
    { name: "data-component-item=\"date-picker-calendar-day\"", description: "A day cell; `data-range`, `data-band`, `data-today`, `data-outside`, `data-disabled`." },
    { name: "data-component-item=\"date-picker-calendar-day-label\"", description: "The day pill; `data-selected`." },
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
    "The calendar is a `role=\"grid\"` of day buttons with full keyboard navigation.",
    "Opening with the keyboard focuses the selected day; Esc closes without changing the value.",
    "The trigger is a button with `aria-expanded` and `aria-haspopup=\"dialog\"`.",
    "Days blocked by `min`/`max` are marked disabled.",
  ],
  gotchas: [
    "There are no presets. Picking a day commits and closes.",
    "Send the day to an API with `toInstantRange`, never `new Date(day)`.",
    "A `min` you compute yourself must use the picker’s `timeZone`.",
    "A form reset restores `defaultValue`.",
  ],
  patterns: [
    {
      title: "Controlled, sent to an API",
      description: "Keep the day as a string and convert it with `toInstantRange`.",
      code: "const [since, setSince] = useState<string | null>(lastRun);\n<DatePicker value={since} onValueChange={setSince}>…</DatePicker>;\nconst from = since ? toInstantRange({ start: since, end: since }, { timeZone }).from : undefined;",
    },
  ],
})
