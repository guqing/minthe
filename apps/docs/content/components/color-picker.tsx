import { ColorPickerLabeledDemo } from "@/components/examples/color-picker/labeled"
import { ColorPickerOpacityDemo } from "@/components/examples/color-picker/opacity"
import { ColorPickerPlayground } from "@/components/playgrounds/color-picker"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "color-picker",
  title: "Color picker",
  description: "A hex color field built on Input's parts: a swatch that opens a picking popup, plus a text control that accepts any CSS color and normalizes it to `#RRGGBB`.",
  group: "Components",
  playground: <ColorPickerPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Any CSS color",
      description: "The text control takes any CSS color and turns it into uppercase hex. Say so in `ColorPicker.Description`.",
      render: <ColorPickerLabeledDemo />,
      code: exampleSources["color-picker/labeled"],
    },
    {
      id: "opacity",
      title: "With opacity",
      description: "A percent field and an alpha slider turn on opacity. Below 100%, the value becomes eight-digit hex.",
      render: <ColorPickerOpacityDemo />,
      code: exampleSources["color-picker/opacity"],
    },
  ],
  anatomy: "<ColorPicker defaultValue=\"#16A34A\" name=\"primary\">\n  <ColorPickerHeader>\n    <ColorPickerLabel>Primary color</ColorPickerLabel>\n  </ColorPickerHeader>\n  <ColorPickerGroup size=\"base\">\n    <ColorPickerControl placeholder=\"16A34A\" />\n    <ColorPickerSwatch />\n  </ColorPickerGroup>\n  <ColorPickerDescription>Hex, rgb(), hsl(), or a named color</ColorPickerDescription>\n  <ColorPickerPortal>\n    <ColorPickerPositioner>\n      <ColorPickerPopup />\n    </ColorPickerPositioner>\n  </ColorPickerPortal>\n</ColorPicker>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "value, defaultValue",
          type: "string",
          default: "\"\"",
          required: false,
          description: "Any CSS color: hex with or without `#`, `rgb()`, `hsl()`, `hsb()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()`, `color()`, or a named color. `\"\"` means empty.",
        },
        {
          name: "onValueChange",
          type: "(value: string, details: { reason, rgba }) => void",
          required: false,
          description: "Fires on every change, drag steps included. `value` is uppercase `#RRGGBB` or `\"\"`; `rgba` is the parsed color or `null`.",
        },
        {
          name: "onValueCommitted",
          type: "(value: string, details: { reason, rgba }) => void",
          required: false,
          description: "Fires on pointer release, an arrow key, a text commit, or an eyedropper pick.",
        },
        {
          name: "name, disabled, readOnly, invalid",
          type: "Base UI",
          default: "false",
          required: false,
          description: "As on `Input`. `readOnly` keeps the text focusable, disables the swatch, and makes the popup inert.",
        },
        {
          name: "validate, validationMode",
          type: "Base UI",
          required: false,
          description: "Forwarded to Base UI `Field`.",
        },
        {
          name: "open, defaultOpen, onOpenChange",
          type: "Base UI",
          required: false,
          description: "Typed as Base UI `Popover`.",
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
      part: "Control",
      props: [
        {
          name: "placeholder, required, autoComplete",
          type: "native",
          required: false,
          description: "`Root` owns `value` and `onValueChange`.",
        },
      ],
    },
    {
      part: "Positioner",
      props: [
        {
          name: "side",
          type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"",
          default: "\"bottom\"",
          required: false,
          description: "",
        },
        {
          name: "align",
          type: "\"start\" | \"center\" | \"end\"",
          default: "\"start\"",
          required: false,
          description: "Mentha default; Base UI's is `\"center\"`.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "6",
          required: false,
          description: "Mentha default; Base UI's is `0`.",
        },
      ],
    },
    {
      part: "Popup",
      props: [
        {
          name: "initialFocus",
          type: "boolean | RefObject | function",
          required: false,
          description: "Focuses `Area` on a keyboard open and the popup on a pointer open. `false` leaves focus in place.",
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
          description: "`null` drops it.",
        },
      ],
    },
  ],
  keys: [
    { keys: "Esc", action: "Closes the popup and returns focus to the swatch." },
    { keys: "Arrow keys", action: "Moves the Area and sliders; Shift steps by 10." },
    { keys: "Home / End", action: "Jumps to the ends of the Area or slider." },
    { keys: "Page Up / Page Down", action: "Moves brightness by 10." },
    { keys: "Enter", action: "Commits the text control without submitting the form." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"color-picker\"", description: "Root `<fieldset>`." },
    { name: "data-component-item=\"color-picker-group\"", description: "The bordered group." },
    { name: "data-component-item=\"color-picker-control\"", description: "The hex text control." },
    { name: "data-component-item=\"color-picker-swatch\"", description: "The swatch trigger; `data-popup-open`." },
    { name: "data-component-item=\"color-picker-popup\"", description: "The portaled dialog." },
    { name: "data-component-item=\"color-picker-area\" / -hue-slider / -alpha-slider", description: "The picking surfaces and sliders." },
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
        lookWith: ["side", "align"],
      },
    ],
  },
  accessibility: [
    "The popup is a dialog named “Color picker”; the swatch is named “Open color picker”.",
    "Esc and Close return focus to the swatch.",
    "Area and sliders are `role=\"slider\"` with physical arrow keys, in RTL too.",
    "Shift + arrow steps by 10; Home/End jump to the ends; Page Up/Page Down move brightness by 10.",
  ],
  gotchas: [
    "Output is always hex, and there is no `alpha` prop. Rendering `AlphaSlider` or `ColorPickerOpacity` turns opacity on.",
    "The text control prints hex without `#` and commits on blur or Enter.",
    "Colors outside sRGB are mapped to the closest displayable color.",
    "Eyedropper renders nothing where the EyeDropper API is missing.",
  ],
  patterns: [
    {
      title: "Controlled",
      description: "Store the hex value in your app and keep the field controlled.",
      code: "const [color, setColor] = useState(\"#16A34A\");\n\n<ColorPicker name=\"accent\" onValueChange={setColor} value={color}>\n  …\n</ColorPicker>",
    },
  ],
})
