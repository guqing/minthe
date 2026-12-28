import { SegmentedControlPlayground } from "@/components/playgrounds/segmented-control"
import BasicExample from "@/components/examples/segmented-control/basic"
import IconOnlyExample from "@/components/examples/segmented-control/icon-only"
import SmallExample from "@/components/examples/segmented-control/small"
import ControlledExample from "@/components/examples/segmented-control/controlled"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "segmented-control",
  title: "Segmented control",
  description: "A radio group drawn as a row of segments. Exactly one is always selected, and a sliding card marks it.",
  group: "Components",
  playground: <SegmentedControlPlayground />,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Two to five options with an immediate effect. Always set a `defaultValue` and name the group.",
      render: <BasicExample />,
      code: exampleSources["segmented-control/basic"],
    },
    {
      id: "icon-only",
      title: "Icon only",
      description: "Each icon-only segment needs an `aria-label`, and TypeScript enforces it.",
      render: <IconOnlyExample />,
      code: exampleSources["segmented-control/icon-only"],
    },
    {
      id: "small",
      title: "Small with icons",
      description: "The small size with icons beside the labels, for dense toolbars and menus.",
      render: <SmallExample />,
      code: exampleSources["segmented-control/small"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description: "Control the selection with `value` and `onValueChange` when other UI depends on it.",
      render: <ControlledExample />,
      code: exampleSources["segmented-control/controlled"],
    },
  ],
  anatomy: "import { SegmentedControl, SegmentedControlItem } from \"@minthe-ui/ui/segmented-control\";\n\n<SegmentedControl aria-label=\"View density\" defaultValue=\"comfortable\">\n  <SegmentedControlItem value=\"compact\">Compact</SegmentedControlItem>\n  <SegmentedControlItem value=\"comfortable\">Comfortable</SegmentedControlItem>\n  <SegmentedControlItem value=\"spacious\">Spacious</SegmentedControlItem>\n</SegmentedControl>;",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "size",
          type: "\"base\" | \"small\"",
          default: "\"base\"",
          description: "`\"base\"` has a 32px track and 28px segments; `\"small\"` has a 28px track and 24px segments. Use `\"small\"` for menus and dense toolbars.",
        },
        {
          name: "surface",
          type: "1 | 2",
          default: "1",
          description: "The ground under the track. `1` on `surface-0` to `surface-2` grounds (track `sunken-1`). `2` on a `sunken-1` ground such as a sidebar, where the default track is invisible: the track becomes `surface-special-gray`.",
        },
        {
          name: "aria-label, aria-labelledby",
          type: "string",
          description: "Set one; the types do not enforce it. There is no visible legend.",
        },
        {
          name: "defaultValue",
          type: "string",
          description: "Uncontrolled. Always pass `defaultValue` or `value`: with nothing checked, the card has zero width until the first click.",
        },
        {
          name: "value",
          type: "string",
          description: "Controlled; pair with `onValueChange`.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Needs a `\"use client\"` file.",
        },
        {
          name: "name, form",
          type: "string",
          description: "`name` submits the value through a hidden input. `form` is the `id` of the form that owns it, for a group outside that form.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Renders `<fieldset disabled>` and disables every segment.",
        },
        {
          name: "readOnly, required",
          type: "boolean",
          default: "false",
          description: "",
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "value",
          required: true,
          type: "string",
          description: "",
        },
        {
          name: "aria-label",
          type: "string",
          description: "Required when `children` is omitted; the types enforce it.",
        },
        {
          name: "iconLeft, iconRight",
          type: "ReactNode",
          description: "A 16px stroke `<svg>` in `currentColor`. The Item sets its size and color.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Grays out the segment and skips it in arrow-key navigation.",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "← → ↑ ↓",
      action: "Selects the previous or next segment, wrapping at the ends",
    },
    {
      keys: "Space",
      action: "Selects the focused segment",
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"segmented-control\"",
      description: "The root. Root always carries `data-size` and `data-surface`; `data-disabled` is present when disabled.",
    },
    {
      name: "data-component-item=\"segmented-control-item\"",
      description: "Each segment. Base UI state, present only when true: `data-checked` and `data-disabled`.",
    },
    {
      name: "data-component-item=\"segmented-control-item-label\"",
      description: "The label span, only when the item has text.",
    },
    {
      name: "data-component-item=\"segmented-control-indicator\"",
      description: "The sliding card. Don't restyle its `left` or `width`: they are set at runtime. Use the child combinator (`[data-component-item=\"segmented-control\"] > [data-component-item=\"segmented-control-item\"]`) so a nested control's items do not match.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["size"],
      },
      {
        part: "Item",
        accepts: ["flex-1", "grow", "grow-*", "min-w-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "`size` goes on Root only; segments and the card read it from there.",
    "On a `sunken-1` ground, pass `surface={2}` instead of recoloring the track.",
    "Don't add `tabIndex` or key handlers; Tab enters and leaves the group and arrows move the selection.",
    "There is no deselect: selecting changes the value at once, and nothing-selected is not a state.",
    "Many or long segments overflow the container. Keep to about five, or use `Select`.",
  ],
  patterns: [
    {
      title: "Controlled",
      description: "Control the selection with `value` and `onValueChange` when other UI depends on it.",
      code: "\"use client\";\nconst [view, setView] = useState(\"list\");\n\n<SegmentedControl aria-label=\"Layout\" onValueChange={setView} value={view}>\n  <SegmentedControlItem value=\"list\">List</SegmentedControlItem>\n  <SegmentedControlItem value=\"board\">Board</SegmentedControlItem>\n</SegmentedControl>;",
    },
    {
      title: "Icon-only",
      description: "Each icon-only segment needs an `aria-label`; TypeScript enforces it.",
      code: "<SegmentedControl aria-label=\"Theme\" defaultValue=\"light\">\n  <SegmentedControlItem\n    aria-label=\"Light\"\n    iconLeft={<Sun />}\n    value=\"light\"\n  />\n  <SegmentedControlItem\n    aria-label=\"Dark\"\n    iconLeft={<Moon />}\n    value=\"dark\"\n  />\n</SegmentedControl>",
    },
    {
      title: "In a form",
      description: "`name` submits the value through a hidden input.",
      code: "<form action={save}>\n  <SegmentedControl aria-label=\"Plan\" defaultValue=\"pro\" name=\"plan\">\n    <SegmentedControlItem value=\"free\">Free</SegmentedControlItem>\n    <SegmentedControlItem value=\"pro\">Pro</SegmentedControlItem>\n  </SegmentedControl>\n</form>",
    },
  ],
})
