import { RadioPlayground } from "@/components/playgrounds/radio"
import { RadioLabeledDemo } from "@/components/examples/radio/labeled"
import { RadioCardsDemo } from "@/components/examples/radio/cards"
import { RadioHorizontalDemo } from "@/components/examples/radio/horizontal"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "radio",
  title: "Radio",
  description: "15px radio group built on Base UI RadioGroup and Radio, wrapped in Base UI Field and Fieldset so each label wires to its own radio.",
  group: "Components",
  playground: <RadioPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Legend and descriptions",
      description: "A Radio.Legend names the group, and each option has its own label, hint, and description.",
      render: <RadioLabeledDemo />,
      code: exampleSources["radio/labeled"],
    },
    {
      id: "cards",
      title: "Cards with a disabled option",
      description: "With variant=\"card\", the whole card selects, and a disabled card says why in its description.",
      render: <RadioCardsDemo />,
      code: exampleSources["radio/cards"],
    },
    {
      id: "horizontal",
      title: "Horizontal",
      description: "Short options can sit in one row with flex-row on the group. Without a Radio.Legend, the group needs an aria-label.",
      render: <RadioHorizontalDemo />,
      code: exampleSources["radio/horizontal"],
    },
  ],
  anatomy: "<Radio.Field name=\"plan\">\n  <Radio.Group defaultValue=\"free\">\n    <Radio.Legend>Plan</Radio.Legend>\n    <Radio.Option>\n      <Radio.Root value=\"free\">\n        <Radio.Indicator />\n      </Radio.Root>\n      <Radio.Content>\n        <Radio.Header>\n          <Radio.Label>Free</Radio.Label>\n          <Radio.Hint>(Current)</Radio.Hint>\n          <Tooltip.Info>Up to three projects</Tooltip.Info>\n        </Radio.Header>\n        <Radio.Description>\n          For personal projects and experiments.\n        </Radio.Description>\n      </Radio.Content>\n    </Radio.Option>\n    <Radio.Option>\n      <Radio.Root value=\"pro\">\n        <Radio.Indicator />\n      </Radio.Root>\n      <Radio.Content>\n        <Radio.Header>\n          <Radio.Label>Pro</Radio.Label>\n        </Radio.Header>\n      </Radio.Content>\n    </Radio.Option>\n  </Radio.Group>\n</Radio.Field>",
  props: [
  {
    "part": "Field",
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "Name of the hidden input."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Cascades to every radio and dims Legend and Content.",
        "default": "false"
      }
    ]
  },
  {
    "part": "Group",
    "props": [
      {
        "name": "value, defaultValue",
        "type": "string",
        "description": ""
      },
      {
        "name": "onValueChange",
        "type": "(value, eventDetails) => void",
        "description": ""
      },
      {
        "name": "name, disabled, readOnly, required, form",
        "type": "Base UI",
        "description": "Use name here only when there is no Field."
      },
      {
        "name": "aria-label",
        "type": "string",
        "description": "Needed when there is no Legend."
      }
    ]
  },
  {
    "part": "Option",
    "props": [
      {
        "name": "variant",
        "type": "\"default\" | \"card\"",
        "description": "\"card\" has a surface-2 background, makes the whole card clickable, and swaps to the brand surface when checked.",
        "default": "\"default\""
      },
      {
        "name": "side",
        "type": "\"start\" | \"end\"",
        "description": "\"end\" puts the radio at the end, centers the row, and makes the whole row selectable.",
        "default": "\"start\""
      },
      {
        "name": "size",
        "type": "\"small\" | \"base\"",
        "description": "Text scale: \"base\" is 15px label and 14px description, for settings lists.",
        "default": "\"small\""
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Disables this option only.",
        "default": "false"
      }
    ]
  },
  {
    "part": "Root",
    "props": [
      {
        "name": "value",
        "type": "string",
        "description": "",
        "required": true
      },
      {
        "name": "aria-label",
        "type": "string",
        "description": "Needed when the Option has no Label."
      },
      {
        "name": "disabled, readOnly, required, inputRef",
        "type": "Base UI",
        "description": "Mentha sets nativeButton and render; do not override render."
      }
    ]
  },
  {
    "part": "Indicator",
    "props": [
      {
        "name": "keepMounted",
        "type": "boolean",
        "description": "Unmounted when unchecked.",
        "default": "false"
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
      "lookWith": []
    },
    {
      "part": "Content",
      "accepts": [
        "max-w-*"
      ],
      "lookWith": []
    },
    {
      "part": "Description",
      "accepts": [
        "max-w-*"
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
        "gap-*"
      ],
      "lookWith": []
    },
    {
      "part": "Group",
      "accepts": [
        "w-*",
        "min-w-*",
        "max-w-*",
        "m-*",
        "order-*",
        "self-*",
        "col-*",
        "gap-*",
        "flex-row",
        "flex-wrap"
      ],
      "lookWith": []
    },
    {
      "part": "Option",
      "accepts": [
        "m-*",
        "order-*",
        "self-*",
        "col-*"
      ],
      "lookWith": [
        "variant",
        "side",
        "size"
      ]
    }
  ]
},
  gotchas: [
  "Label, Hint, and Description wire to the right radio only inside Radio.Option; directly under Group they label nothing.",
  "Radio.Field also sets spacing (group gap 8px, radio nudged 2.5px down to align with the label). Skip it only for bare unlabeled circles.",
  "Radio does not cascade disabled to Tooltip.Info: a disabled Option or Field only blocks the mouse on it, so pass disabled to Tooltip.Info too.",
  "With side=\"end\", Root drops its top nudge and centers; add no mt-*. A card can hold the follow-up field for its choice inside Content.",
  "Converting a hand-built end-aligned row: delete flex-row-reverse, justify-between, and items-center from Option and flex-1 from Content, then add side=\"end\". Keep the order Root, leading Avatar, Content.",
  "Without side=\"end\" or variant=\"card\", only the control and the Label select. Do not fake whole-row clicks with a row onClick.",
  "A leading icon in Description is a direct <svg> child (16px, icon color). A Link in Description takes the description size, so give it no text-*.",
  "The dot has no exit animation."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks: radio-field, radio-legend, radio-group, radio-option, radio (the circle, Root), radio-indicator, radio-content, radio-header, radio-label, radio-hint, radio-description. radio carries data-checked, data-unchecked, data-disabled, data-readonly, and data-invalid. radio-indicator exists only while checked. The option has no data-checked and misses data-disabled when only the radio or group is disabled, so match [data-component-item=\"radio-option\"]:has([data-checked]) or:has([data-disabled])."
  }
],
})
