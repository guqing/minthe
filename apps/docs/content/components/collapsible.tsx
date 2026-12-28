import { CollapsiblePlayground } from "@/components/playgrounds/collapsible"
import CollapsibleAdvancedOptionsDemo from "@/components/examples/collapsible/advanced-options"
import CollapsibleSwitchDemo from "@/components/examples/collapsible/switch"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "collapsible",
  title: "Collapsible",
  description:
    "One region that expands in place with a height animation. Only Panel and Icon are styled; the trigger and content are yours.",
  group: "Components",
  playground: <CollapsiblePlayground />,
  examples: [
    {
      id: "advanced-options",
      title: "With an icon",
      description:
        "Pass `Collapsible.Icon` as the button's icon. It turns as the panel opens.",
      render: <CollapsibleAdvancedOptionsDemo />,
      code: exampleSources["collapsible/advanced-options"],
    },
    {
      id: "switch",
      title: "Revealed by a switch",
      description:
        "A Switch controls `open` , so the extra field shows only while the setting is on.",
      render: <CollapsibleSwitchDemo />,
      code: exampleSources["collapsible/switch"],
    },
  ],
  anatomy: `import { Button } from "@minthe-ui/ui/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@minthe-ui/ui/collapsible";
import { Input } from "@minthe-ui/ui/input";

export const AdvancedOptions = () => (
  <Collapsible className="flex w-full max-w-md flex-col gap-2">
    <CollapsibleTrigger
      render={
        <Button className="w-fit" size="small" variant="ghost">
          Advanced options
        </Button>
      }
    />
    <CollapsiblePanel>
      <div className="flex flex-col gap-3 px-0.5 py-1">
        <label className="flex flex-col gap-1.5">
          <span className="text-13-bold text-text-main-strong">Base path</span>
          <Input placeholder="/docs" />
        </label>
      </div>
    </CollapsiblePanel>
  </Collapsible>
);`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Uncontrolled initial state.",
        },
        {
          name: "open",
          type: "boolean",
          description: "Controlled; pair with `onOpenChange` . Only Root holds state.",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Blocks interaction; only the rendered Button shows the disabled state.",
        },
      ],
    },
    {
      part: "Trigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "Trigger is unstyled. Always render a Minthe `Button` , with its required `size` and `variant` .",
        },
        {
          name: "nativeButton",
          type: "boolean",
          default: "true",
          description: "Set `false` only when `render` is not a ` ` .",
        },
      ],
    },
    {
      part: "Panel",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "Keeps closed content in the DOM with `hidden` .",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description:
            'Sets `hidden="until-found"` , so find in page opens the panel. Overrides `keepMounted` .',
        },
      ],
    },
    {
      part: "Icon",
      props: [
        {
          name: "rotation",
          type: "90 | -90 | 180",
          default: "90",
          description:
            "Rotation when open. `90`/`-90` for a sideways chevron (mirrors in RTL), `180` for a down chevron that flips up.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "Swaps the element.",
          default: "Root",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      { part: "Root", accepts: ["*"], lookWith: [""] },
      { part: "Panel", accepts: ["flex", "flex-col"], lookWith: [""] },
    ],
  },
  keys: [
    { keys: "Enter / Space", action: "Opens or closes the panel" },
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`collapsible` (Root), `collapsible-trigger`, `collapsible-icon`, `collapsible-panel`. A Trigger given `render` drops its value and keeps the Button's hooks.",
    },
    {
      name: "State attributes",
      description:
        "`data-open`/`data-closed` and `data-disabled` on Root and Panel; `data-panel-open` and `data-disabled` on the trigger. Icon has no state; target `[data-panel-open] [data-component-item=\"collapsible-icon\"]`. Use a child combinator to reach one level of nested Collapsibles.",
    },
  ],
  gotchas: [
    "Panel unmounts when closed, so inputs inside lose state unless `keepMounted` or `hiddenUntilFound`.",
    "When a Switch or Checkbox drives `open`, omit Trigger; nothing sets `aria-expanded` on that control for you.",
    "Panel's `overflow-hidden` clips inner focus rings; add `px-0.5` to the inner wrapper.",
    "No `Content` or `Header` parts and no `size`, `variant`, or `surface` props; style the trigger through its Button.",
    "`CollapsibleIcon` animates from the trigger's `data-panel-open` anywhere inside it; don't rebuild the rotation with `group/trigger` classes.",
    "Nested Collapsibles are independent.",
  ],
  patterns: [
    {
      title: "Disclosure trigger with a rotating icon",
      code: `<CollapsibleTrigger
  render={
    <Button
      className="w-fit"
      size="small"
      variant="ghost"
    >
      <CollapsibleIcon />
      Advanced options
    </Button>
  }
/>`,
    },
    {
      title: "Revealed by a Switch, with no Trigger (a `\"use client\"` file)",
      code: `const [overage, setOverage] = useState(true);
<Collapsible
  className="w-full max-w-2xl divide-y divide-stroke-main-base overflow-hidden rounded-box-6 bg-surface-main-surface-0"
  open={overage}
>
  {/* Switch controls open */}
  <CollapsiblePanel>
    …
  </CollapsiblePanel>
</Collapsible>;`,
    },
  ],
})
