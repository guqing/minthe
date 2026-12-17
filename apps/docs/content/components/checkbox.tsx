import { CheckboxPlayground } from "@/components/playgrounds/checkbox"
import { CheckboxLabeledDemo } from "@/components/examples/checkbox/labeled"
import { CheckboxCardsDemo } from "@/components/examples/checkbox/cards"
import { CheckboxSelectAllDemo } from "@/components/examples/checkbox/select-all"
import { CheckboxSettingsDemo } from "@/components/examples/checkbox/settings"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "checkbox",
  title: "Checkbox",
  description: "A 15px Base UI checkbox with an optional Field wrapper for a label, hint, description, info tooltip, and card variant.",
  group: "Components",
  playground: <CheckboxPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "Checkbox.Field wires the label, hint, and description to the box. Say why an option is disabled in its description.",
      render: <CheckboxLabeledDemo />,
      code: exampleSources["checkbox/labeled"],
    },
    {
      id: "cards",
      title: "Cards",
      description: "With variant=\"card\", the whole card toggles and tints when checked.",
      render: <CheckboxCardsDemo />,
      code: exampleSources["checkbox/cards"],
    },
    {
      id: "select-all",
      title: "Select all",
      description: "A parent box shows the indeterminate state while only some of its children are checked.",
      render: <CheckboxSelectAllDemo />,
      code: exampleSources["checkbox/select-all"],
    },
    {
      id: "settings",
      title: "Settings rows",
      description: "In a settings list, put the box at the end of the row and use the base text size.",
      render: <CheckboxSettingsDemo />,
      code: exampleSources["checkbox/settings"],
    },
  ],
  anatomy: "import { Checkbox } from \"@mintlify/mentha/checkbox\";\n\n<Checkbox.Field name=\"updates\">\n  <Checkbox.Root defaultChecked>\n    <Checkbox.Indicator />\n  </Checkbox.Root>\n  <Checkbox.Content>\n    <Checkbox.Header>\n      <Checkbox.Label>Product updates</Checkbox.Label>\n      <Checkbox.Hint>(Optional)</Checkbox.Hint>\n      <Tooltip.Info>Changes go live as soon as you save.</Tooltip.Info>\n    </Checkbox.Header>\n    <Checkbox.Description>\n      Updates will affect your live site.\n    </Checkbox.Description>\n  </Checkbox.Content>\n</Checkbox.Field>;",
  props: [
  {
    "part": "Root",
    "props": [
      {
        "name": "checked",
        "type": "boolean",
        "description": "Controlled."
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "description": "Uncontrolled.",
        "default": "false"
      },
      {
        "name": "onCheckedChange",
        "type": "(checked, eventDetails) => void",
        "description": ""
      },
      {
        "name": "indeterminate",
        "type": "boolean",
        "description": "Minus icon and aria-checked=\"mixed\". Independent of checked.",
        "default": "false"
      },
      {
        "name": "surface",
        "type": "1 | 2",
        "description": "",
        "default": "1"
      },
      {
        "name": "disabled, readOnly, required",
        "type": "boolean",
        "description": "disabled is also inherited from Field. readOnly drops the hover fills and interactive cursor on Root, Field, and Label.",
        "default": "false"
      },
      {
        "name": "name, value, uncheckedValue, form",
        "type": "string",
        "description": "Hidden. value falls back to \"on\"; an unchecked box submits nothing unless uncheckedValue is set."
      },
      {
        "name": "aria-label",
        "type": "string",
        "description": "Needed when there is no Checkbox.Label."
      },
      {
        "name": "nativeButton, render",
        "type": "Base UI",
        "description": "Set by Mentha. Do not override."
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
  },
  {
    "part": "Field",
    "props": [
      {
        "name": "variant",
        "type": "\"default\" | \"card\"",
        "description": "\"card\" makes the whole card clickable and tints it when checked.",
        "default": "\"default\""
      },
      {
        "name": "side",
        "type": "\"start\" | \"end\"",
        "description": "\"end\" puts the box at the end, centers the row, and makes the whole row toggle.",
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
        "description": "Renders a <fieldset disabled>, which cascades to Root and disables the Tooltip.Info button.",
        "default": "false"
      },
      {
        "name": "name",
        "type": "string",
        "description": "Overrides name on Root."
      },
      {
        "name": "invalid, validate, validationMode",
        "type": "Base UI",
        "description": "Forwarded to Base UI Field."
      },
      {
        "name": "render",
        "type": "ReactElement | function",
        "description": "Defaults to the that carries disabled. Do not override."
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
  accessibility: [
  "Root is a <button role=\"checkbox\">. <kbd>Enter</kbd> submits the form instead of toggling."
],
  gotchas: [
  "indeterminate does not change checked. On click Base UI sets checked; clear indeterminate yourself.",
  "Field renders a <fieldset>: not inside a <p> or a bare <td>, and never nested.",
  "Converting a hand-built end-aligned row: delete flex-row-reverse, justify-between, and items-center from Field and flex-1 from Content, then add side=\"end\". Keep the order Root, leading Avatar, Content; Root moves itself to the end.",
  "Without side=\"end\" or variant=\"card\", only the control and the Label toggle. Do not fake whole-row clicks with a row onClick. A side=\"end\" row stays horizontal at every width.",
  "A leading icon in Description is a direct <svg> child: it gets 16px and the icon color, and wrapped lines align under the text. A Link in Description takes the description size, so give it no text-*.",
  "Not provided: a checkbox group or parent aggregation (use Base UI CheckboxGroup directly) and an Error slot."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks: checkbox (Root), checkbox-indicator, checkbox-indicator-icon (default icons only), checkbox-field, checkbox-content, checkbox-header, checkbox-label, checkbox-hint, checkbox-description. checkbox and checkbox-indicator carry data-checked, data-unchecked, data-indeterminate, data-disabled, data-readonly, data-invalid, and data-focused. Indeterminate sets neither data-checked nor data-unchecked, so a filled-box rule needs [data-checked],[data-indeterminate]. The indicator unmounts while unchecked; style the empty box on checkbox. checkbox-field has data-variant, data-control-side, and data-text-size, and gets data-disabled only from its own prop. Match a checked card with [data-component-item=\"checkbox-field\"]:has([data-component-item=\"checkbox\"][data-checked])."
  }
],
})
