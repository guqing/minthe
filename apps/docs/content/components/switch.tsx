import { SwitchPlayground } from "@/components/playgrounds/switch"
import { SwitchLabeledDemo } from "@/components/examples/switch/labeled"
import { SwitchSettingsDemo } from "@/components/examples/switch/settings"
import { SwitchDisabledDemo } from "@/components/examples/switch/disabled"
import { SwitchSizesDemo } from "@/components/examples/switch/sizes"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "switch",
  title: "Switch",
  description: "An on-and-off control on a sunken track 28px wide; the thumb slides 14px, and the checked track fills with surface-brand-base.",
  group: "Components",
  playground: <SwitchPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "Switch.Field wires the label, hint, and description to the switch, and clicking the label toggles it.",
      render: <SwitchLabeledDemo />,
      code: exampleSources["switch/labeled"],
    },
    {
      id: "settings",
      title: "Settings list",
      description: "Switches at the end of each row, the base text size, and padding and dividers on the rows.",
      render: <SwitchSettingsDemo />,
      code: exampleSources["switch/settings"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled Switch.Field dims the whole row. Say why in the description.",
      render: <SwitchDisabledDemo />,
      code: exampleSources["switch/disabled"],
    },
    {
      id: "sizes",
      title: "Bare switch sizes",
      description: "Without a Field, the switch needs an aria-label. size=\"base\" is the 18px-tall track; size=\"small\" is the 15px-tall one.",
      render: <SwitchSizesDemo />,
      code: exampleSources["switch/sizes"],
    },
  ],
  anatomy: "import { Switch } from \"@mintlify/mentha/switch\";\nimport { Tooltip } from \"@mintlify/mentha/tooltip\";\n\n<Switch.Field>\n  <Switch.Root defaultChecked size=\"small\">\n    <Switch.Thumb />\n  </Switch.Root>\n  <Switch.Content>\n    <Switch.Header>\n      <Switch.Label>Label</Switch.Label>\n      <Switch.Hint>(Optional)</Switch.Hint>\n      <Tooltip.Info>Changes go live as soon as you save.</Tooltip.Info>\n    </Switch.Header>\n    <Switch.Description>Updates will affect your live site.</Switch.Description>\n  </Switch.Content>\n</Switch.Field>;",
  props: [
  {
    "part": "Root",
    "props": [
      {
        "name": "size",
        "type": "\"base\" | \"small\"",
        "description": "Track 18px or 15px tall, both 28px wide. Inside Field the small track always renders, so pass \"small\" there.",
        "required": true
      },
      {
        "name": "checked, defaultChecked",
        "type": "boolean",
        "description": "",
        "default": "false"
      },
      {
        "name": "onCheckedChange",
        "type": "(checked, eventDetails) => void",
        "description": ""
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "50% opacity and cursor-not-allowed.",
        "default": "false"
      },
      {
        "name": "name, value, uncheckedValue, form, required, readOnly",
        "type": "Base UI",
        "description": "Feed the hidden."
      },
      {
        "name": "aria-label",
        "type": "string",
        "description": "Needed when there is no Field with a Label."
      }
    ]
  },
  {
    "part": "Field",
    "props": [
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Renders a <fieldset disabled>; disables the switch and dims Content.",
        "default": "false"
      },
      {
        "name": "side",
        "type": "\"start\" | \"end\"",
        "description": "\"end\" puts the switch at the end and centers the row. Only the label and the switch toggle.",
        "default": "\"start\""
      },
      {
        "name": "size",
        "type": "\"base\" | \"small\"",
        "description": "Text scale, not the track: \"base\" is 15px label and 14px description.",
        "default": "\"small\""
      },
      {
        "name": "name, invalid, validate, validationMode",
        "type": "Base UI",
        "description": "Forwarded to Field.Root. Put name on Field or Root, not both."
      },
      {
        "name": "render",
        "type": "ReactElement | function",
        "description": "Defaults to the; overriding it drops the fieldset."
      }
    ]
  }
],
  lintContract: {
  "intro": "Each part checks its className against this table. Anything else fails, and the message names what to change.",
  "rows": [
    {
      "part": "Root",
      "accepts": [
        "m-*",
        "order-*",
        "self-*",
        "col-*"
      ],
      "lookWith": [
        "size"
      ]
    },
    {
      "part": "Content",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "truncate",
        "text-start",
        "text-end",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Description",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "truncate",
        "text-start",
        "text-end",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Field",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "m-*",
        "order-*",
        "self-*",
        "col-*",
        "p-*",
        "px-*",
        "py-*",
        "ps-*",
        "pe-*",
        "pt-*",
        "pb-*",
        "divide-*",
        "border-b",
        "border-t"
      ],
      "lookWith": [
        "side",
        "size"
      ]
    },
    {
      "part": "Header",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "truncate",
        "text-start",
        "text-end",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Hint",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "truncate",
        "text-start",
        "text-end",
        "text-center"
      ],
      "lookWith": []
    },
    {
      "part": "Label",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "truncate",
        "text-start",
        "text-end",
        "text-center"
      ],
      "lookWith": []
    }
  ]
},
  gotchas: [
  "Label already toggles the switch and drives the track hover. Add no htmlFor, row onClick, or group-hover classes; an extra handler toggles twice.",
  "The label hover link works only through Switch.Field. A bare Root beside your own <label> lights up only on its own hover, and a group/* class on your wrapper never reaches the track. Build a settings row as Switch.Field side=\"end\" size=\"base\", not a wrapper around a bare Root with aria-labelledby.",
  "Field is a <fieldset>: never inside another fieldset or Base UI Field.Root.",
  "With side=\"end\" only the Label and the control toggle, not the description or the row. Keep links and buttons inside Content.",
  "Converting a hand-built end-aligned row: delete flex-row-reverse, justify-between, and items-center from Field and flex-1 from Content, then add side=\"end\". Keep the order Root, leading Avatar, Content. Field accepts no flex-col, so the row never stacks.",
  "When Field is disabled, the Tooltip.Info button is pointer-events-none; put the reason in Description.",
  "A leading icon in Description is a direct <svg> child (16px, icon color). A Link in Description takes the description size, so give it no text-*.",
  "No loading, indeterminate, or error styling, and no Error part."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks: switch (hit box), switch-track, switch-thumb, switch-field, switch-content, switch-header, switch-label, switch-hint, switch-description. switch and switch-thumb carry data-checked, data-unchecked, data-disabled, data-readonly, data-invalid, and data-focused. The track has no state: [data-component-item=\"switch\"][data-checked] [data-component-item=\"switch-track\"]. The field has data-control-side and data-text-size."
  }
],
})
