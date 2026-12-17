import { OTPInputLabeledDemo } from "@/components/examples/otp-input/labeled"
import { OTPInputVerifyDemo } from "@/components/examples/otp-input/verify"
import { OTPInputRecoveryDemo } from "@/components/examples/otp-input/recovery"
import { OTPInputPinDemo } from "@/components/examples/otp-input/pin"
import { OTPInputPlayground } from "@/components/playgrounds/otp-input"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "otp-input",
  title: "OTP input",
  description: "A Base UI OTP field built on Input's parts: one square box per character of a one-time code, with the whole code submitted under one `name`.",
  group: "Components",
  playground: <OTPInputPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Verification code",
      description: "One box per character, split by a separator. Paste and autofill fill every slot at once.",
      render: <OTPInputLabeledDemo />,
      code: exampleSources["otp-input/labeled"],
    },
    {
      id: "verify",
      title: "Verify and show an error",
      description: "Verify when the last slot fills. While checking, the field is read-only. Try 123456.",
      render: <OTPInputVerifyDemo />,
      code: exampleSources["otp-input/verify"],
    },
    {
      id: "recovery",
      title: "Recovery code",
      description: "Letters and digits, uppercased as you type, in the small size.",
      render: <OTPInputRecoveryDemo />,
      code: exampleSources["otp-input/recovery"],
    },
    {
      id: "pin",
      title: "Masked PIN",
      description: "`mask` hides the characters. Use it only for a PIN the user chose.",
      render: <OTPInputPinDemo />,
      code: exampleSources["otp-input/pin"],
    },
  ],
  anatomy: "<OTPInput length={6} name=\"code\">\n  <OTPInputHeader>\n    <OTPInputLabel>Verification code</OTPInputLabel>\n  </OTPInputHeader>\n  <OTPInputGroup size=\"base\">\n    <OTPInputSlot />\n    <OTPInputSlot />\n    <OTPInputSlot />\n    <OTPInputSeparator />\n    <OTPInputSlot />\n    <OTPInputSlot />\n    <OTPInputSlot />\n  </OTPInputGroup>\n  <OTPInputDescription>Enter the 6-digit code we emailed you.</OTPInputDescription>\n</OTPInput>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "length",
          type: "number",
          required: true,
          description: "Must equal the number of `Slot`s.",
        },
        {
          name: "name",
          type: "string",
          required: false,
          description: "The hidden input that carries the whole code.",
        },
        {
          name: "value, defaultValue, onValueChange",
          type: "string",
          required: false,
          description: "The whole code, not one slot.",
        },
        {
          name: "onValueComplete",
          type: "(value, eventDetails) => void",
          required: false,
          description: "Fires once when the last slot fills, by typing, paste, or autofill.",
        },
        {
          name: "autoSubmit",
          type: "boolean",
          default: "false",
          required: false,
          description: "Submits the owning form on completion.",
        },
        {
          name: "validationType",
          type: "\"numeric\" | \"alpha\" | \"alphanumeric\" | \"none\"",
          default: "\"numeric\"",
          required: false,
          description: "Rejected characters are dropped; `inputMode` follows it.",
        },
        {
          name: "normalizeValue",
          type: "(value) => string",
          required: false,
          description: "For example, uppercase a recovery code.",
        },
        {
          name: "mask",
          type: "boolean",
          default: "false",
          required: false,
          description: "Dots instead of characters. Only for a PIN the user chose; a code from email or SMS has to be read back.",
        },
        {
          name: "disabled, readOnly, required, invalid",
          type: "boolean",
          required: false,
          description: "As on `Input.Root`.",
        },
        {
          name: "validate, validationMode",
          type: "Base UI",
          required: false,
          description: "As on `Input.Root`.",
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
          description: "Boxes are 32px or 28px.",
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
      part: "Slot",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: "\"Character N of M\"",
          required: false,
          description: "Ignored on the first slot, which takes the field label. Pass it to translate.",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "Moves into and out of the one-time code." },
    { keys: "← / →", action: "Moves between slots." },
    { keys: "Backspace", action: "Clears the current slot." },
    { keys: "Cmd/Ctrl + Backspace", action: "Clears the whole code." },
    { keys: "Home / End / ↑ / ↓", action: "Jumps to the first slot or the first empty one." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"otp-input\"", description: "Root `<fieldset>`." },
    { name: "data-component-item=\"otp-input-group\"", description: "The slot row; `data-size` and `data-surface`." },
    { name: "data-component-item=\"otp-input-slot\"", description: "Each character input." },
    { name: "data-component-item=\"otp-input-separator\"", description: "The dash separator." },
    { name: "data-disabled / data-readonly / data-complete / data-invalid / data-focused / data-filled", description: "Field state on Root and every Slot." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["validationType"],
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
    ],
  },
  accessibility: [
    "Only one slot is in the tab order; clicking any slot focuses the first empty one.",
    "Arrows, Backspace, Cmd/Ctrl+Backspace, Home/End, and ↑/↓ are built in.",
    "Paste and autofill fill every slot at once.",
    "The separator is decorative and `aria-hidden`.",
  ],
  gotchas: [
    "Render exactly `length` slots; Base UI warns otherwise.",
    "Paste or autofill into any slot fills the rest and drops spaces and dashes.",
    "After a wrong code, clear `value` and focus the first slot yourself.",
    "There is no loading state; use `readOnly` while verifying.",
  ],
  patterns: [
    {
      title: "Verify on completion",
      description: "Verify when the last slot fills, with the loading state on the submit button.",
      code: "<form onSubmit={submit}>\n  <OTPInput\n    invalid={status === \"rejected\"}\n    length={6}\n    onValueChange={setValue}\n    onValueComplete={verify}\n    readOnly={status === \"verifying\"}\n    value={value}\n  >\n    …\n  </OTPInput>\n  <Button loading={status === \"verifying\"} type=\"submit\">Verify</Button>\n</form>",
    },
  ],
})
