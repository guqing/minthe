import { AlertPlayground } from "@/components/playgrounds/alert"
import AlertVariantsExample from "@/components/examples/alert/variants"
import AlertDismissableExample from "@/components/examples/alert/dismissable"
import AlertBannerExample from "@/components/examples/alert/banner"
import AlertProgressExample from "@/components/examples/alert/progress"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "alert",
  title: "Alert",
  description:
    "An inline, persistent status message with a tinted surface, a built-in variant icon, an optional description, and small actions.",
  group: "Components",
  playground: <AlertPlayground />,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "Each variant sets the surface, the text color, and the built-in icon. Pass the same `variant` to `Alert.Root` and `Alert.Title` .",
      render: <AlertVariantsExample />,
      code: exampleSources["alert/variants"],
    },
    {
      id: "dismissable",
      title: "Dismissible with an action",
      description:
        "You own dismissal: wire up `Alert.Close` and remove the alert from the render.",
      render: <AlertDismissableExample />,
      code: exampleSources["alert/dismissable"],
    },
    {
      id: "banner",
      title: "Banner",
      description:
        "Square edges with top and bottom borders only, for the top of a page. `Alert.Close` becomes an icon button.",
      render: <AlertBannerExample />,
      code: exampleSources["alert/banner"],
    },
    {
      id: "progress",
      title: "Progress",
      description:
        "A Spinner in the title icon slot shows work in progress in the variant colors. Add `role=\"status\"` when the alert appears after an action.",
      render: <AlertProgressExample />,
      code: exampleSources["alert/progress"],
    },
  ],
  anatomy: "import { Alert, AlertAction, AlertActions, AlertClose, AlertContent, AlertDescription, AlertTitle } from \"@minthe/ui/alert\";\n\n<Alert variant=\"warning\">\n  <AlertContent>\n    <AlertTitle variant=\"warning\">\n      Updates will affect your live site\n    </AlertTitle>\n    <AlertDescription>\n      These changes will be visible to everyone after you publish.\n    </AlertDescription>\n  </AlertContent>\n  <AlertActions>\n    <AlertClose>Dismiss</AlertClose>\n    <AlertAction>Go to settings</AlertAction>\n  </AlertActions>\n</Alert>;",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: "\"default\" | \"destructive\" | \"success\" | \"warning\" | \"info\"",
          default: "Default \"default\"",
          description: "Surface, stroke, text and icon color.",
        },
        {
          name: "layout",
          type: "\"default\" | \"banner\"",
          default: "Default \"default\"",
          description: "`banner` : square edges, top and bottom borders only, `Close` becomes an icon button.",
        },
      ],
    },
    {
      part: "Title",
      props: [
        {
          name: "variant",
          type: "\"default\" | \"destructive\" | \"success\" | \"warning\" | \"info\"",
          description: "Required when `icon` is not set; the two are mutually exclusive. Picks the glyph; pass the same value as on `Root` .",
        },
        {
          name: "icon",
          type: "Exclude<ReactNode, undefined>",
          description: "Replaces the variant glyph; `null` renders none. `undefined` is a type error.",
        },
      ],
    },
    {
      part: "Action",
      props: [
        {
          name: "variant",
          type: "\"brand\" | \"destructive\" | \"ghost\" | \"primary\" | \"secondary\" | \"tertiary\"",
          default: "Default \"secondary\"",
          description: "A Button variant. `size` is fixed to `\"small\"` .",
        },
        {
          name: "loading",
          type: "boolean",
          default: "Default undefined",
          description: "Button pass-through: disables, keeps focus, shows a spinner, announces \"Loading\". The live region renders only when `loading` is passed, so write `loading={pending}` from the first render, never `loading={pending || undefined}` .",
        },
      ],
    },
    {
      part: "Close",
      props: [
        {
          name: "onClick",
          type: "(e) => void",
          description: "Passed to the Button, as are `disabled` , `loading` , `render` . `aria-label` , `iconLeft` , `iconRight` , `shape` , `size` , `variant` are removed from the type.",
        },
      ],
    },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["m-*", "order-*", "self-*", "col-*", "max-w-*"],
        lookWith: ["variant", "layout"],
      },
      {
        part: "Action",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: ["variant"],
      },
      {
        part: "Close",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [""],
      },
      {
        part: "Description",
        accepts: ["max-w-*", "text-pretty", "text-balance", "truncate", "whitespace-pre-line", "whitespace-pre-wrap"],
        lookWith: [""],
      },
      {
        part: "Title",
        accepts: ["text-pretty", "text-balance", "truncate"],
        lookWith: ["variant"],
      },
    ],
  },
  stylingHooks: [
    {
      name: "Styling hooks",
      description: "`data-component-item` per part: `alert`, `alert-content`, `alert-title`, `alert-icon`, `alert-description`, `alert-actions`, `alert-action`, `alert-close`, `alert-close-label` (the `Close` text), `alert-close-icon` (the banner cross). `Root` has `data-variant` and `data-layout`. `Action` and `Close` are Buttons, so they carry `data-loading`, `data-disabled`, `data-active`, and their `data-variant` is the Button variant. To style by alert color, select through `Root` with the child combinator (alerts can nest): `[data-component-item=\"alert\"][data-variant=\"warning\"] > [data-component-item=\"alert-content\"]`.",
    },
  ],
  gotchas: [
    "Alert is stateless, so dismissal is yours: wire `Close` `onClick` and drop the alert from the render.",
    "`role=\"alert\"` and `variant=\"destructive\"` are for real failures. A warning users can work through is `\"warning\"`; a note is `\"info\"`.",
    "For progress, pass `icon={<Spinner />}` (`@mintlify/mentha/spinner`) on `Title`, use the default variant, and put `role=\"status\"` on `Root`. The slot tints the spinner from the variant.",
    "One message per `Title`. For several, put the count in `Title` and a `<ul>` in `Description`; don't stack Alerts.",
    "The icon is `aria-hidden`, so the title text must carry the meaning.",
    "The slot sizes a custom `icon` to 20px and colors it from the variant. Pass a bare element; no size or color classes.",
    "`Title` can't read `Root`'s variant (no shared context). A mismatch (`warning` on `Root`, `info` on `Title`) shows the info glyph in warning colors.",
    "To switch glyph and spinner, swap the prop: `{...(pending ? { icon: <Spinner /> } : { variant })}`. `icon={undefined}` does not type-check.",
    "`Close` takes its label as `children`, never `aria-label`. Don't pass `×`; the banner draws its own cross.",
    "Layout is responsive already: a title with one `Action` and no `Description` stays inline when it fits; other compositions stack `Actions` full width below a 24rem container. Don't hand-roll a responsive variant.",
    "The banner layout has no radius and only top and bottom borders, so place it edge to edge, not inside a card.",
    "Alert sets its own selection, at 4.5:1 or more: the color variants use a step 5 band of their color with step 12 text, the default variant a `gray-5` band (`gray-7` in dark) with `text-main-strong`. Don't add `selection:*` classes.",
    "For inline links in `Title` or `Description`, use `Link` ([link.md](https://www.mintlify.design/agents/link.md)); it recolors itself to the variant.",
  ],
  patterns: [
    {
      title: "Dismissible",
      code: "import { Alert, AlertActions, AlertClose, AlertContent, AlertTitle } from \"@minthe/ui/alert\";\n\"use client\";\nconst [open, setOpen] = useState(true);\nif (!open) return null;\nreturn (\n  <Alert role=\"status\" variant=\"success\">\n    <AlertContent>\n      <AlertTitle variant=\"success\">Saved</AlertTitle>\n    </AlertContent>\n    <AlertActions>\n      <AlertClose onClick={() => setOpen(false)}>Dismiss</AlertClose>\n    </AlertActions>\n  </Alert>\n);",
    },
    {
      title: "Banner with an async action",
      code: "import { Alert, AlertAction, AlertActions, AlertClose, AlertContent, AlertTitle } from \"@minthe/ui/alert\";\n<Alert layout=\"banner\" variant=\"destructive\">\n  <AlertContent>\n    <AlertTitle variant=\"destructive\">Deploy failed</AlertTitle>\n  </AlertContent>\n  <AlertActions>\n    <AlertAction loading={pending} onClick={retry} variant=\"primary\">\n      Retry\n    </AlertAction>\n    <AlertClose onClick={dismiss}>Dismiss</AlertClose>\n  </AlertActions>\n</Alert>",
    },
  ],
})
