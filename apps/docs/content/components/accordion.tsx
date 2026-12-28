import { AccordionPlayground } from "@/components/playgrounds/accordion"
import AccordionJoinedDemo from "@/components/examples/accordion/joined"
import AccordionSmallDemo from "@/components/examples/accordion/small"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "accordion",
  title: "Accordion",
  description:
    "Stacked disclosure sections. Each has a heading trigger and a height-animated panel, and you pass the open-state icon.",
  group: "Components",
  playground: <AccordionPlayground />,
  examples: [
    {
      id: "joined",
      title: "Joined with the icon at the end",
      description:
        "All items share one card. Pass a plus and a minus icon, and the indicator swaps between them.",
      render: <AccordionJoinedDemo />,
      code: exampleSources["accordion/joined"],
    },
    {
      id: "small",
      title: "Small",
      description:
        "`size=\"small\"` is the default, for dashboards. With `variant=\"simple\"` , items have no box.",
      render: <AccordionSmallDemo />,
      code: exampleSources["accordion/small"],
    },
  ],
  anatomy: `import { Accordion } from "@minthe-ui/ui/accordion";

export const Faq = () => (
  <Accordion defaultValue={["git"]} multiple size="base" variant="filled">
    <AccordionItem value="git">
      <AccordionHeader>
        <AccordionTrigger>
          <AccordionIndicator>
            <ChevronRight />
          </AccordionIndicator>
          <AccordionTitle>
            Can I skip connecting a Git provider?
          </AccordionTitle>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>
        Yes. You can connect a private repository at any time.
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
);`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          required: true,
          type: '"simple" | "filled" | "joined"',
          description:
            "`filled` paints a sunken card per item. `joined` puts all items on one sunken card with a 1px top border between items.",
        },
        {
          name: "size",
          type: '"small" | "base"',
          default: '"small"',
          description:
            "`small` is dashboard density. `base` is docs geometry: 12px padding, 10px gap. Hover tints the item background, except `small` + `simple` , where only text and indicator tint.",
        },
        {
          name: "side",
          type: '"start" | "end"',
          default: '"start"',
          description:
            "Where the `Indicator` sits. With `start` , the panel indents 26px to line up with the title. Logical, so RTL flips it.",
        },
        {
          name: "defaultValue",
          type: "Value[]",
          default: "[]",
          description: "Uncontrolled open items. Always an array.",
        },
        {
          name: "value, onValueChange",
          type: "Value[]",
          description:
            "Controlled. `onValueChange` is `(value, eventDetails) => void` .",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "By default only one item is open at a time.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables every item.",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description:
            'Closed panels stay in the DOM as `hidden="until-found"` , so find in page opens them.',
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "Keeps closed panels mounted.",
        },
      ],
    },
    {
      part: "Item",
      props: [
        {
          name: "value",
          type: "unknown",
          description:
            "Set it whenever you use `defaultValue` or `value` .",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Panel locked, item at 50% opacity, trigger natively `disabled` so Tab skips it.",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "",
        },
      ],
    },
    {
      part: "Indicator",
      props: [
        {
          name: "rotation",
          type: "90 | -90 | 180",
          default: "90",
          description:
            "Turns on open: `90` for a right chevron at the start, `180` for a down chevron at the end. Only a single child turns; with `ExpandIcon` + `CollapseIcon` nothing turns. In RTL, `90` and `-90` mirror, following the nearest `dir` .",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "Base UI render prop, e.g. `render={<h2 />}` on `Header`.",
          default: "Root Item Header Trigger Panel",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: ["variant", "size", "side"],
      },
      {
        part: "Item",
        accepts: ["m-*", "order-*", "self-*", "col-*", "scroll-mt-*"],
        lookWith: [""],
      },
    ],
  },
  keys: [
    { keys: "Enter / Space", action: "Opens or closes the focused item" },
    {
      keys: "Tab / Shift+Tab",
      action: "Moves between triggers and the focusables in open panels",
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "Per part: `accordion`, `accordion-item`, `accordion-header`, `accordion-trigger`, `accordion-trigger-indicator`, `accordion-expand-icon`, `accordion-collapse-icon`, `accordion-title`, `accordion-panel`, `accordion-panel-box`.",
    },
    {
      name: "Root data attributes",
      description:
        "`Root` carries `data-variant`, `data-size`, `data-side`.",
    },
    {
      name: "Open / disabled state",
      description:
        "`Item`, `Header`, `Panel` get `data-open`/`data-closed`, `data-disabled`, `data-index`. `Trigger` gets `data-panel-open` and `data-disabled`, never `data-open`. A `Trigger` given `render` drops `accordion-trigger`.",
    },
  ],
  gotchas: [
    "Pass an `Indicator`. Without one the trigger shows no state glyph and the panel loses its 26px indent.",
    "Keep `Indicator` and `Title` as direct children of `Trigger`; rotation, icon swap and hover read the direct parent.",
    "There is no leading icon or description slot in the trigger.",
    "Closed panels unmount unless `keepMounted` or `hiddenUntilFound`, so inputs inside lose state.",
    "`Header` renders an `<h3>`; use `render={<h2 />}` when the outline needs another level.",
    "`Title` is part of the button's accessible name. Don't put links or buttons in it.",
    "`Panel` clips overflow for the height animation. Wrap wide tables or code in your own `overflow-x-auto` `<div>`.",
    "The focus ring wraps the whole item, answer included, except on `small` + `simple`, which rings only the trigger.",
    "Inside `.folium`, question and answer take the surrounding size and leading (`--folium-size`). Outside, they are 15/24.",
    "To nest, put a `Root` with `size=\"base\" variant=\"simple\"` directly inside a `Panel`; a wrapper `<div>` in between turns off the nested styling. Under a simple parent a 1px line runs down from the parent indicator; under filled or joined the group sits on translucent gray, so deeper groups get darker.",
    "Disabled items leave the tab order, so keep their title clear on its own.",
    "Two accordions with identical trigger text produce duplicate region names (axe `landmark-unique`). Vary the labels.",
  ],
  patterns: [
    {
      title: "Indicator at the end with plus and minus, on one joined card",
      code: `<Accordion multiple side="end" size="base" variant="joined">
  <AccordionItem value="a">
    <AccordionHeader>
      <AccordionTrigger>
        <AccordionIndicator>
          <AccordionExpandIcon>
            <Plus />
          </AccordionExpandIcon>
          <AccordionCollapseIcon>
            <Minus />
          </AccordionCollapseIcon>
        </AccordionIndicator>
        <AccordionTitle>Advanced features</AccordionTitle>
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>…</AccordionPanel>
  </AccordionItem>
</Accordion>`,
    },
    {
      title: "End chevron",
      description:
        "Pass a down-pointing chevron with `<AccordionIndicator rotation={180}>`.",
    },
    {
      title: "Controlled, several open at once",
      code: `"use client";
const [open, setOpen] = useState<string[]>(["billing"]);
<Accordion multiple onValueChange={setOpen} value={open} variant="filled">
  …
</Accordion>;`,
    },
  ],
})
