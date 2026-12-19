import ApiFieldNestedDemo from "@/components/examples/api-field/nested"
import ApiFieldOpenResponseDemo from "@/components/examples/api-field/open-response"
import ApiFieldParametersDemo from "@/components/examples/api-field/parameters"
import { exampleSources } from "@/components/examples/generated-sources"
import { ApiFieldPlayground } from "@/components/playgrounds/api-field"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "api-field",
  title: "API field",
  description:
    "A card for one API parameter or response field: name, type, badges, description, footer strips (Chin) for rules and details, and a disclosure for its child fields.",
  group: "Components",
  playground: <ApiFieldPlayground />,
  examples: [
    {
      id: "parameters",
      title: "Parameters",
      description:
        "Request parameters with their location in the type, a rule badge in ApiFieldChin, and a deprecated badge.",
      render: <ApiFieldParametersDemo />,
      code: exampleSources["api-field/parameters"],
    },
    {
      id: "nested",
      title: "Nested fields",
      description:
        "A field with child fields. The summary lists their names, and the trigger opens them on a special-gray surface.",
      render: <ApiFieldNestedDemo />,
      code: exampleSources["api-field/nested"],
    },
    {
      id: "open-response",
      title: "Open response field",
      description:
        "A response field that starts open with defaultOpen. ApiFieldClose at the bottom folds it back.",
      render: <ApiFieldOpenResponseDemo />,
      code: exampleSources["api-field/open-response"],
    },
  ],
  anatomy: `<ApiFieldList>
  <ApiField>
    <ApiFieldCard>
      <ApiFieldContent>
        <ApiFieldHeader>
          <ApiFieldName>
            redirects<ApiFieldRequired>required</ApiFieldRequired>
          </ApiFieldName>
          <ApiFieldType>object[], Body</ApiFieldType>
          <ApiFieldBadges>
            <Badge variant="warning" size="small">Deprecated</Badge>
          </ApiFieldBadges>
        </ApiFieldHeader>
        <ApiFieldDescription>
          Redirects to apply on publish.
        </ApiFieldDescription>
      </ApiFieldContent>
      <ApiFieldChin>
        <Badge variant="secondary" size="small">Max 500 items</Badge>
      </ApiFieldChin>
      <ApiFieldSummary>
        <ApiFieldNames>source*, destination*, permanent</ApiFieldNames>
        <ApiFieldTrigger>Show 3 children</ApiFieldTrigger>
      </ApiFieldSummary>
    </ApiFieldCard>
    <ApiFieldPanel aria-label="Children of redirects">
      <ApiFieldList>{/* one ApiField per child */}</ApiFieldList>
      <ApiFieldClose>Hide redirects</ApiFieldClose>
    </ApiFieldPanel>
  </ApiField>
</ApiFieldList>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "open, defaultOpen",
          type: "boolean",
          default: "false",
          description:
            "Opens this field's children only; each level has its own state. Pair open with onOpenChange.",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description:
            "Runs before the change, so eventDetails.cancel() keeps the state.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Disables the trigger and close buttons.",
        },
        {
          name: "ref",
          type: "Ref<HTMLElement>",
          description:
            "An li inside List, a div outside it.",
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
          description: "Keeps children in the DOM while closed.",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description:
            "Children stay in the HTML, and find in page opens the field.",
        },
        {
          name: "aria-label",
          type: "string",
          description:
            "Names the group of children. Focus moves here after Trigger.",
        },
      ],
    },
    {
      part: "Required",
      props: [
        {
          name: "children",
          type: "string",
          description:
            "The word screen readers hear; Minthe draws the asterisk.",
        },
      ],
    },
    {
      part: "Trigger, Close",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"button">',
          description:
            "Spread onto the `<button>`. Neither takes `render`.",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "Enter Space on Trigger",
      action: "Opens the children and focuses their group",
    },
    {
      keys: "Enter Space on Close",
      action: "Closes the children and focuses Trigger, scrolled back into view",
    },
    {
      keys: "aria-label on Panel",
      action:
        "Names the group of children; set it on every Panel",
    },
  ],
  stylingHooks: [
    { name: "api-field-list", description: "List of sibling fields." },
    { name: "api-field", description: "One field level." },
    { name: "api-field-card", description: "Surface around name, type, and description." },
    { name: "api-field-content", description: "Padded content." },
    { name: "api-field-header", description: "Name, type, and badges row." },
    { name: "api-field-name", description: "Field name code." },
    { name: "api-field-required", description: "Required asterisk." },
    { name: "api-field-type", description: "Type and location." },
    { name: "api-field-badges", description: "Badges at the end of the row." },
    { name: "api-field-description", description: "Field description." },
    { name: "api-field-chin", description: "Rule and detail strips." },
    { name: "api-field-summary", description: "Child names and trigger row." },
    { name: "api-field-names", description: "Child names preview." },
    { name: "api-field-trigger", description: "Opens the children." },
    { name: "api-field-panel", description: "Group of child fields." },
    { name: "api-field-close", description: "Closes the children." },
    { name: "data-open", description: "Present on an open api-field." },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
      {
        part: "List",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Each Root holds one level. Nest by rendering an ApiFieldList of ApiFields inside Panel.",
    "Side-by-side fields, as in MDX, can skip List: each Root renders a div and gets the 6px gap. Use List for a real group, such as children inside Panel, so screen readers hear a list.",
    "Use hiddenUntilFound for small hand-written fields; leave it off for large schemas so children mount on first open.",
    "Printing opens only panels already in the DOM (keepMounted or hiddenUntilFound); a lazy closed panel prints the child names.",
    "ApiField does not read the URL hash. Drive open yourself to open the ancestors of a linked field.",
    "Put the location in Type's text, like object[], Body. There is no location part.",
    "Beta and Deprecated are icon-only Badges with size inline and an aria-label. Beta is color violet type color; without type color it renders gray. Gray label badges are color gray type color.",
    "Text lines in Chin take the full width; badges flow in a row.",
    "Names is aria-hidden because Trigger's count already reaches screen readers. With several fields on a page, add the parent name in an sr-only span inside Trigger.",
    "A oneOf switch or other control goes first inside Panel, before the List.",
    "Name, Type, and Names stay left to right in RTL layouts.",
    "The card is surface-1 with shadow-weak-no-inset, the children chin is surface-0, and an open field wraps its card and children in special-gray, which stacks, so it darkens with each nested level.",
  ],
})
