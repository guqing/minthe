import { NumberInputSteppersDemo } from "@/components/examples/number-input/steppers"
import { NumberInputScrubDemo } from "@/components/examples/number-input/scrub"
import { NumberInputInvalidDemo } from "@/components/examples/number-input/invalid"
import { NumberInputSmallDemo } from "@/components/examples/number-input/small"
import { NumberInputPlayground } from "@/components/playgrounds/number-input"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "number-input",
  title: "Number input",
  description: "A Base UI NumberField styled like `Input`. With steppers, the value sits centered between hairline dividers; without them, it looks like an `Input` and can take `Addon`, `Suffix`, `Shortcut`, `Action`, or a `ScrubArea` (drag left or right to change the value).",
  group: "Components",
  playground: <NumberInputPlayground />,
  examples: [
    {
      id: "steppers",
      title: "Steppers",
      description: "Steppers on both sides center the value. The description shows a live total.",
      render: <NumberInputSteppersDemo />,
      code: exampleSources["number-input/steppers"],
    },
    {
      id: "scrub",
      title: "Scrub area",
      description: "Without steppers, the value is start-aligned, as in an Input. Drag the unit sideways to change the value.",
      render: <NumberInputScrubDemo />,
      code: exampleSources["number-input/scrub"],
    },
    {
      id: "invalid",
      title: "Invalid",
      description: "`invalid` shows the destructive ring and the error. The value is below `min`, so the decrement button is disabled.",
      render: <NumberInputInvalidDemo />,
      code: exampleSources["number-input/invalid"],
    },
    {
      id: "small",
      title: "Sizes",
      description: "`size` on `NumberInput.Group` has no default. Use `base` in forms and `small` in dense rows.",
      render: <NumberInputSmallDemo />,
      code: exampleSources["number-input/small"],
    },
  ],
  anatomy: "<NumberInput defaultValue={0} max={10} min={0} name=\"quantity\">\n  <NumberInputHeader>\n    <NumberInputLabel>\n      Quantity\n      <NumberInputOptional>(Optional)</NumberInputOptional>\n    </NumberInputLabel>\n  </NumberInputHeader>\n  <NumberInputGroup size=\"base\">\n    <NumberInputIncrement />\n    <NumberInputControl />\n    <NumberInputDecrement />\n  </NumberInputGroup>\n  <NumberInputDescription>Helper text</NumberInputDescription>\n  <NumberInputError match>Enter a quantity to continue.</NumberInputError>\n</NumberInput>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "name",
          type: "string",
          required: false,
          description: "Lands on the hidden form input.",
        },
        {
          name: "value, defaultValue",
          type: "number | null",
          required: false,
          description: "`null` means cleared. Never a string.",
        },
        {
          name: "onValueChange",
          type: "(value: number | null, eventDetails) => void",
          required: false,
          description: "`eventDetails.reason` includes `\"increment-press\"`, `\"decrement-press\"`, `\"keyboard\"`, `\"input-change\"`, `\"input-clear\"`, `\"input-blur\"`.",
        },
        {
          name: "onValueCommitted",
          type: "(value: number | null, eventDetails) => void",
          required: false,
          description: "Fires on blur, Enter, and stepper release.",
        },
        {
          name: "min, max",
          type: "number",
          required: false,
          description: "Steppers disable at the bounds.",
        },
        {
          name: "step",
          type: "number | \"any\"",
          default: "1",
          required: false,
          description: "",
        },
        {
          name: "smallStep",
          type: "number",
          default: "0.1",
          required: false,
          description: "⌥ Alt with an arrow key.",
        },
        {
          name: "largeStep",
          type: "number",
          default: "10",
          required: false,
          description: "⇧ Shift with an arrow key.",
        },
        {
          name: "allowOutOfRange",
          type: "boolean",
          default: "false",
          required: false,
          description: "Typed values are clamped unless `true`.",
        },
        {
          name: "allowWheelScrub, snapOnStep",
          type: "boolean",
          default: "false",
          required: false,
          description: "",
        },
        {
          name: "format, locale",
          type: "Intl.NumberFormatOptions, Intl.LocalesArgument",
          required: false,
          description: "Display formatting only.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          required: false,
          description: "Renders ` `, so the control, steppers, ScrubArea, and `Tooltip.Info` disable.",
        },
        {
          name: "readOnly, required",
          type: "boolean",
          default: "false",
          required: false,
          description: "",
        },
        {
          name: "invalid",
          type: "boolean",
          required: false,
          description: "Forces the destructive ring and shows `Error`.",
        },
        {
          name: "validate",
          type: "(value, formValues) => string | string[] | Promise | null",
          required: false,
          description: "",
        },
        {
          name: "validationMode",
          type: "\"onSubmit\" | \"onBlur\" | \"onChange\"",
          default: "\"onSubmit\"",
          required: false,
          description: "",
        },
        {
          name: "actionsRef",
          type: "RefObject<Field.Root.Actions>",
          required: false,
          description: "Field actions only; NumberField's `actionsRef` is not exposed.",
        },
      ],
    },
    {
      part: "Group",
      props: [
        {
          name: "size",
          type: "\"base\" | \"small\"",
          required: true,
          description: "No default. Match neighboring `Input.Group`s.",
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
      part: "Control",
      props: [
        {
          name: "placeholder, aria-label",
          type: "native",
          required: false,
          description: "",
        },
      ],
    },
    {
      part: "ScrubArea",
      props: [
        {
          name: "variant",
          type: "\"suffix\" | \"addon\"",
          default: "\"suffix\"",
          required: false,
          description: "`\"addon\"` sets `data-input-addon=\"end\"`.",
        },
      ],
    },
    {
      part: "Error",
      props: [
        {
          name: "match",
          type: "boolean | keyof ValidityState",
          required: false,
          description: "Renders nothing unless it applies; pair a bare `match` with `invalid`.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "icon",
          type: "ReactNode",
          default: "<SquareInfo />",
          required: false,
          description: "",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "Focuses the textbox; steppers stay out of the tab order." },
    { keys: "Arrow Up / Arrow Down", action: "Steps by `step`." },
    { keys: "Alt + Arrow", action: "Steps by `smallStep`." },
    { keys: "Shift + Arrow", action: "Steps by `largeStep`." },
    { keys: "Home / End", action: "Jumps to `min` / `max` when defined." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"number-input\"", description: "Root `<fieldset>` and field state." },
    { name: "data-component-item=\"number-input-group\"", description: "The bordered group; `data-size` and `data-surface`." },
    { name: "data-component-item=\"number-input-control\"", description: "The textbox." },
    { name: "data-component-item=\"number-input-increment\" / -decrement", description: "Steppers; `data-number-stepper`." },
    { name: "data-component-item=\"number-input-scrub-area\"", description: "Scrub area; `data-input-addon=\"end\"` for the addon variant." },
    { name: "data-disabled / data-readonly / data-invalid / data-focused / data-filled", description: "Field state on Root, Control, and steppers." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["validationMode"],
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
        part: "Suffix",
        accepts: ["gap-*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "The textbox is the only tab stop; steppers are pointer targets outside the tab order.",
    "Arrow keys, Alt/Shift arrows, Home/End, and press-and-hold repeat are built in.",
    "Root renders a fieldset so disabled state reaches the control, steppers, ScrubArea, and Tooltip.Info.",
    "Error is announced with `role=\"alert\"` and hides the description while shown.",
  ],
  gotchas: [
    "The visible control is a text box, not `<input type=\"number\">`; a hidden input carries `name`.",
    "Root already uses `render` for its `<fieldset>`; do not pass your own.",
    "ScrubArea uses pointer lock; Safari and touch show the native cursor.",
    "Steppers and `ScrubArea variant=\"addon\"` both need the last slot.",
  ],
  patterns: [
    {
      title: "Controlled with a live total",
      description: "Store the value in state and show a live total in the description.",
      code: "const [seats, setSeats] = useState<number | null>(1);\n\n<NumberInput max={50} min={1} name=\"seats\" onValueChange={setSeats} value={seats}>\n  <NumberInputHeader>\n    <NumberInputLabel>Seats</NumberInputLabel>\n  </NumberInputHeader>\n  <NumberInputGroup size=\"base\">\n    <NumberInputIncrement />\n    <NumberInputControl />\n    <NumberInputDecrement />\n  </NumberInputGroup>\n  <NumberInputDescription>{seats ?? 0} × $12/mo</NumberInputDescription>\n</NumberInput>",
    },
  ],
})
