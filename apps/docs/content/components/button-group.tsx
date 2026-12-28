import { ButtonGroupPlayground } from "@/components/playgrounds/button-group"
import SplitExample from "@/components/examples/button-group/split"
import FilterChipsExample from "@/components/examples/button-group/filter-chips"
import PaginationExample from "@/components/examples/button-group/pagination"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "button-group",
  title: "Button group",
  description: "Joins sibling controls into one segmented control the way `Input.Group` does: one ring on the group, hairline seams between segments, inner corners squared, group radius outside.",
  group: "Components",
  playground: <ButtonGroupPlayground />,
  examples: [
    {
      id: "split",
      title: "Split button",
      description: "An action and a menu trigger joined into one control. The trigger renders a Button, so it stays a direct child of the group.",
      render: <SplitExample />,
      code: exampleSources["button-group/split"],
    },
    {
      id: "filter-chips",
      title: "Filter chips",
      description: "A Badge and a remove button in one group make a closable filter chip.",
      render: <FilterChipsExample />,
      code: exampleSources["button-group/filter-chips"],
    },
    {
      id: "pagination",
      title: "Previous and next",
      description: "Square icon buttons that belong together. Each one is its own tab stop and needs its own `aria-label`.",
      render: <PaginationExample />,
      code: exampleSources["button-group/pagination"],
    },
  ],
  anatomy: "import { Button } from \"@minthe-ui/ui/button\";\nimport { ButtonGroup } from \"@minthe-ui/ui/button-group\";\nimport { Menu, MenuContent, MenuItem, MenuTrigger } from \"@minthe-ui/ui/menu\";\nimport { ChevronsUpDown } from \"lucide-react\";\n\n<ButtonGroup>\n  <Button size=\"base\" variant=\"primary\">\n    Publish\n  </Button>\n  <Menu>\n    <MenuTrigger\n      render={\n        <Button\n          aria-label=\"More publish options\"\n          iconLeft={<ChevronsUpDown />}\n          shape=\"square\"\n          size=\"base\"\n          variant=\"primary\"\n        />\n      }\n    />\n    <MenuContent align=\"end\">\n      <MenuItem>Publish and notify</MenuItem>\n      <MenuItem>Save as draft</MenuItem>\n    </MenuContent>\n  </Menu>\n</ButtonGroup>",
  stylingHooks: [
    {
      name: "data-component-item=\"button-group\"",
      description: "The group, with no states of its own. Children keep their own `data-component-item`, e.g. `button` or `badge`.",
    },
    {
      name: "[data-component-item=\"button-group\"] > [data-component-item=\"button\"]",
      description: "Target a segment together with Button's `data-variant`, `data-active`, or `data-loading`; a descendant selector also hits a nested group.",
    },
    {
      name: "::after and ::before",
      description: "The ring is the group's `::after` and each seam a segment's `::before`.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "ButtonGroup",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "The group adds no role and no keyboard handling; each segment is its own tab stop.",
    "Add `role=\"group\"` and `aria-label` yourself when the set needs a collective name, and an `aria-label` on every icon-only segment.",
  ],
  gotchas: [
    "Segments must be direct children. A wrapping `<span>`, a fragment, or a `Tooltip.Trigger` without `render` hides the segment from the group's selectors and breaks corners and seams. Compose overlays through `render={<Button/>}`.",
    "Use one `variant` and `size` on every Button in a group (a Badge segment is exempt). Mixed variants give mixed seams and rings.",
    "Do not rebuild seams with `border-s`, `clip-path`, or per-segment shadows; the group owns them.",
  ],
  patterns: [
    {
      title: "Closable filter chip",
      description: "The Badge stretches to the button height.",
      code: "<ButtonGroup>\n  <Badge color=\"gray\" size=\"base\" type=\"color\">\n    Knowledge base\n  </Badge>\n  <Button\n    aria-label=\"Remove Knowledge base filter\"\n    iconLeft={<X />}\n    shape=\"square\"\n    size=\"small\"\n    variant=\"tertiary\"\n  />\n</ButtonGroup>",
    },
    {
      title: "Pagination pair",
      description: "Square icon buttons that belong together.",
      code: "<ButtonGroup>\n  <Button aria-label=\"Previous page\" iconLeft={<ArrowLeft />} shape=\"square\" size=\"base\" variant=\"secondary\" />\n  <Button aria-label=\"Next page\" iconLeft={<ArrowRight />} shape=\"square\" size=\"base\" variant=\"secondary\" />\n</ButtonGroup>",
    },
  ],
})
