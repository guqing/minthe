import { BadgePlayground } from "@/components/playgrounds/badge"
import StatusExample from "@/components/examples/badge/status"
import PaletteExample from "@/components/examples/badge/palette"
import InlineExample from "@/components/examples/badge/inline"
import PendingAndIconOnlyExample from "@/components/examples/badge/pending-and-icon-only"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "badge",
  title: "Badge",
  description: "A static 13px label chip with an optional leading icon, in two sizes.",
  group: "Components",
  playground: <BadgePlayground />,
  examples: [
    {
      id: "status",
      title: "Alert colors",
      description: "Alert colors come tinted, with a built-in icon. `type=\"default\"` turns them into a neutral chip with only the icon tinted.",
      render: <StatusExample />,
      code: exampleSources["badge/status"],
    },
    {
      id: "palette",
      title: "Palette colors",
      description: "Palette colors stay neutral until you pass `type=\"color\"`, and show no icon unless you pass one.",
      render: <PaletteExample />,
      code: exampleSources["badge/palette"],
    },
    {
      id: "inline",
      title: "Inline in text",
      description: "`size=\"inline\"` sits in running text and selects like the words around it.",
      render: <InlineExample />,
      code: exampleSources["badge/inline"],
    },
    {
      id: "pending-and-icon-only",
      title: "Pending and icon-only",
      description: "A Spinner in the icon slot marks a pending state. Without children, the badge turns square and needs an `aria-label`.",
      render: <PendingAndIconOnlyExample />,
      code: exampleSources["badge/pending-and-icon-only"],
    },
  ],
  anatomy: "import { Badge } from \"@minthe-ui/ui/badge\";\nimport { Clock, GitBranch } from \"lucide-react\";\n\n<div className=\"flex flex-wrap items-center gap-3\">\n  <Badge size=\"base\">Draft</Badge>\n  <Badge color=\"violet\" icon={<GitBranch />} size=\"base\" type=\"color\">\n    main\n  </Badge>\n  <Badge color=\"success\" size=\"base\">\n    Passed\n  </Badge>\n  <Badge color=\"warning\" icon={<Clock />} size=\"base\">\n    Pending\n  </Badge>\n  <Badge color=\"destructive\" icon={null} size=\"base\">\n    Failed\n  </Badge>\n</div>",
  props: [
    {
      part: "Badge",
      props: [
        {
          name: "size",
          required: true,
          type: "\"base\" | \"inline\"",
          description: "Use `\"inline\"` in running text.",
        },
        {
          name: "color",
          type: "\"gray\" | \"violet\" | \"sky\" | \"teal\" | \"plum\" | \"crimson\" | \"info\" | \"success\" | \"warning\" | \"destructive\"",
          default: "\"gray\"",
          description: "The first six are palette colors; the last four are alert colors.",
        },
        {
          name: "type",
          type: "\"default\" | \"color\"",
          description: "Defaults to `\"color\"` for alert colors and `\"default\"` for palette colors. `\"default\"` is a neutral sunken chip with only the icon tinted; `\"color\"` tints background and text.",
        },
        {
          name: "icon",
          type: "ReactNode",
          default: "undefined",
          description: "`undefined` shows the built-in icon for alert colors and none for palette colors; only `null` removes it.",
        },
      ],
    },
  ],
  stylingHooks: [
    {
      name: "data-component-item=\"badge\"",
      description: "The root `<span>`.",
    },
    {
      name: "data-component-item=\"badge-label\"",
      description: "The text span, rendered only when `children` is not `null` or `undefined`.",
    },
    {
      name: "[data-component-item=\"badge\"] > svg",
      description: "The icon is the direct `<svg>` child. An icon-only badge has `role=\"img\"` and no `badge-label`. No state attributes.",
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Badge",
        accepts: ["m-*", "order-*", "self-*", "col-*", "min-w-0"],
        lookWith: ["size", "color", "type"],
      },
    ],
  },
  gotchas: [
    "The built-in alert icons are not exported. For other icons pass any `currentColor` SVG bare; the badge sizes it to 16px and tints it.",
    "For a pending state, pass `icon={<Spinner />}` bare; the badge paints it from `color`.",
    "An icon-only badge is square at the labeled height (28px base, 22px inline). With no children and no icon it renders an empty padded chip with no role. `0` and `\"\"` count as labels.",
    "For screen-reader context on a labeled badge, put a `<span className=\"sr-only\">Deploy status: </span>` inside the label; ARIA ignores `aria-label` on a generic `<span>`. An icon-only badge is the reverse: use `aria-label`, because any child counts as a label and drops `role=\"img\"`.",
    "Labels truncate at 230px with no tooltip; pass `title` when the full text matters. In a flex row that can get narrow, add `min-w-0`. Don't set a width.",
    "The icon sits at inline-start only; there is no trailing slot.",
    "`size=\"inline\"` selects like text in a paragraph. Don't put an `sr-only` span in it; that ends paragraph selection in Chrome and Safari.",
    "Not focusable or clickable by design; `onClick` makes an inaccessible control. There is no dismissible tag variant.",
  ],
  patterns: [
    {
      title: "Inline in prose",
      description: "Use `size=\"inline\"` inside a paragraph; it selects like the words around it.",
      code: "<p className=\"text-15-regular text-text-main-base\">\n  Deploys from{\" \"}\n  <Badge color=\"violet\" size=\"inline\" type=\"color\">\n    main\n  </Badge>{\" \"}\n  are promoted once every check reports{\" \"}\n  <Badge color=\"success\" size=\"inline\">\n    Passed\n  </Badge>\n  .\n</p>",
    },
    {
      title: "Icon-only status",
      description: "Without children the badge turns square and needs an `aria-label`.",
      code: "<Badge aria-label=\"Success\" color=\"success\" size=\"base\" />",
    },
  ],
})
