import { TextareaPlayground } from "@/components/playgrounds/textarea"
import { TextareaLabeledDemo } from "@/components/examples/textarea/labeled"
import { TextareaAutosizeDemo } from "@/components/examples/textarea/autosize"
import { TextareaValidationDemo } from "@/components/examples/textarea/validation"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "textarea",
  title: "Textarea",
  description: "Multi-line text field on the Input anatomy, with the same Label, Optional, Description, and Error parts. There is no resize handle: the height starts at minRows, grows with autosize up to maxRows, and scrolls past that.",
  group: "Components",
  playground: <TextareaPlayground />,
  examples: [
    {
      id: "labeled",
      title: "Label and description",
      description: "The same label, optional marker, info tooltip, and helper text as Input.",
      render: <TextareaLabeledDemo />,
      code: exampleSources["textarea/labeled"],
    },
    {
      id: "autosize",
      title: "Autosize",
      description: "With autosize, the field grows from minRows as you type, then scrolls past maxRows.",
      render: <TextareaAutosizeDemo />,
      code: exampleSources["textarea/autosize"],
    },
    {
      id: "validation",
      title: "Validation",
      description: "Native required validation on blur, with an error that replaces the helper text.",
      render: <TextareaValidationDemo />,
      code: exampleSources["textarea/validation"],
    },
  ],
  anatomy: "<Textarea.Root name=\"note\">\n  <Textarea.Header>\n    <Textarea.Label>\n      Label\n      <Textarea.Optional>(Optional)</Textarea.Optional>\n    </Textarea.Label>\n    <Tooltip.Info>Visible to everyone in the workspace</Tooltip.Info>\n  </Textarea.Header>\n  <Textarea.Group>\n    <Textarea.Control placeholder=\"Placeholder\" />\n  </Textarea.Group>\n  <Textarea.Description>Helper text</Textarea.Description>\n  <Textarea.Error match=\"valueMissing\">\n    Enter a value to continue.\n  </Textarea.Error>\n</Textarea.Root>",
  props: [
  {
    "part": "Root",
    "props": [
      {
        "name": "name",
        "type": "string",
        "description": "Wins over name on Control."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "description": "Sets, which disables Control and Tooltip.Info natively.",
        "default": "false"
      },
      {
        "name": "invalid",
        "type": "boolean",
        "description": "Shows the destructive ring. Pair it with match on Error."
      },
      {
        "name": "validate",
        "type": "(value, formValues) => string | string[] | null | Promise",
        "description": ""
      },
      {
        "name": "validationMode",
        "type": "\"onSubmit\" | \"onBlur\" | \"onChange\"",
        "description": "",
        "default": "\"onSubmit\""
      },
      {
        "name": "render",
        "type": "ReactElement | function",
        "description": "Defaults to the that carries disabled."
      }
    ]
  },
  {
    "part": "Control",
    "props": [
      {
        "name": "minRows",
        "type": "number",
        "description": "Visible rows and autosize floor. Native rows is removed from the type.",
        "default": "3"
      },
      {
        "name": "autosize",
        "type": "boolean",
        "description": "Grows with content through field-sizing: content, with a scrollHeight fallback.",
        "default": "false"
      },
      {
        "name": "maxRows",
        "type": "number",
        "description": "Autosize ceiling; past it the control scrolls. Ignored without autosize."
      },
      {
        "name": "value, defaultValue",
        "type": "string",
        "description": "Autosize refits when value changes."
      },
      {
        "name": "onValueChange",
        "type": "(value, eventDetails) => void",
        "description": ""
      },
      {
        "name": "placeholder, required, readOnly, disabled, maxLength, aria-*",
        "type": "native",
        "description": "Passed to the. children and rows are not accepted."
      }
    ]
  },
  {
    "part": "Group",
    "props": [
      {
        "name": "surface",
        "type": "1 | 2",
        "description": "Textarea has one size, so no part takes size.",
        "default": "1"
      }
    ]
  },
  {
    "part": "Description",
    "props": [
      {
        "name": "icon",
        "type": "ReactNode",
        "description": "null drops the icon.",
        "default": "<SquareInfo />"
      }
    ]
  },
  {
    "part": "Error",
    "props": [
      {
        "name": "match",
        "type": "boolean | keyof ValidityState",
        "description": "Renders only when it applies. A bare match with invalid on Root always shows it."
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "description": "",
        "default": "<SquareInfo />"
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
        "w-*",
        "min-w-*",
        "max-w-*",
        "m-*",
        "order-*",
        "self-*",
        "col-*"
      ],
      "lookWith": [
        "validationMode"
      ]
    },
    {
      "part": "Header",
      "accepts": [
        "justify-between"
      ],
      "lookWith": []
    },
    {
      "part": "Label",
      "accepts": [
        "sr-only"
      ],
      "lookWith": []
    },
    {
      "part": "Control",
      "accepts": [
        "[--textarea-padding-block:*]"
      ],
      "lookWith": []
    }
  ]
},
  gotchas: [
  "Description hides while an Error renders but stays in aria-describedby; keep both in the tree.",
  "For server-side errors, set invalid on Root and a bare match on Error.",
  "maxRows without autosize does nothing; use minRows for a fixed height and let long text scroll.",
  "An empty control never grows for its placeholder, so keep placeholders to one short line. Do not fix a clipped placeholder with rows, h-*, or a bigger minRows.",
  "There is no resize handle, size, Addon, Suffix, Action, or Shortcut. Use Input when you need those on one line.",
  "iPhone Safari zooms into 14px fields on focus; IosInputZoomScript from @mintlify/mentha/input is opt-in (see [setup.md](https://www.mintlify.design/agents/setup.md))."
],
  stylingHooks: [
  {
    "name": "Hooks",
    "description": "Hooks follow textarea-<part> (textarea on Root), plus textarea-description-icon, -description-text, -error-icon, and -error-text. Field state (data-disabled, data-invalid, data-focused, data-filled, …) sits on Root, Label, Control, Description, and textarea-error-text. Group has no field state: style the box through Root, [data-component-item=\"textarea\"][data-focused] [data-component-item=\"textarea-group\"]; its focus ring is on::after. textarea-error stays in the DOM while hidden, so target textarea-error-text or Root's data-invalid for a visible error."
  }
],
})
