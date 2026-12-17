import { QuoteRuleDemo } from "@/components/examples/quote/rule"
import { QuoteCardWithAvatarDemo } from "@/components/examples/quote/card-with-avatar"
import { QuotePlainWithMarkDemo } from "@/components/examples/quote/plain-with-mark"
import { QuoteParagraphsDemo } from "@/components/examples/quote/paragraphs"
import { QuotePlayground } from "@/components/playgrounds/quote"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "quote",
  title: "Quote",
  description: "A quotation with an optional attribution, drawn as a rule, a card, or a plain block with a quote mark.",
  group: "Components",
  playground: <QuotePlayground />,
  examples: [
    {
      id: "rule",
      title: "Rule",
      description: "The default look: a line on the start side and a plain text attribution.",
      render: <QuoteRuleDemo />,
      code: exampleSources["quote/rule"],
    },
    {
      id: "card-with-avatar",
      title: "Card with an avatar",
      description: "A testimonial on a sunken card. A 24px avatar sits in the attribution line.",
      render: <QuoteCardWithAvatarDemo />,
      code: exampleSources["quote/card-with-avatar"],
    },
    {
      id: "plain-with-mark",
      title: "Plain with a quote mark",
      description: "No box, and a quote mark icon above the text. The card and plain looks add quotation marks in the page language.",
      render: <QuotePlainWithMarkDemo />,
      code: exampleSources["quote/plain-with-mark"],
    },
    {
      id: "paragraphs",
      title: "Several paragraphs",
      description: "Pass paragraphs as children for a longer passage, and the source URL in `cite`.",
      render: <QuoteParagraphsDemo />,
      code: exampleSources["quote/paragraphs"],
    },
  ],
  anatomy: "<Quote variant=\"card\">\n  <QuoteText>Our docs went from an afterthought to the thing customers bring up on sales calls.</QuoteText>\n  <QuoteAttribution>Maya Chen</QuoteAttribution>\n</Quote>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: "\"rule\" | \"card\" | \"plain\"",
          default: "\"rule\"",
          required: false,
          description: "`\"rule\"` draws a 2px line on the start side, `\"card\"` a sunken surface, and `\"plain\"` padding only.",
        },
        {
          name: "lang",
          type: "string",
          required: false,
          description: "A BCP 47 tag. Picks the quotation marks that `\"card\"` and `\"plain\"` add.",
        },
      ],
    },
    {
      part: "Text",
      props: [
        {
          name: "cite",
          type: "string",
          required: false,
          description: "URL of the quotation source, set on the ` `.",
        },
      ],
    },
  ],
  keys: [
  ],
  stylingHooks: [
    { name: "data-component-item=\"quote\"", description: "Root `<figure>`; `data-variant`." },
    { name: "data-component-item=\"quote-text\"", description: "The `<blockquote>`." },
    { name: "data-component-item=\"quote-attribution\"", description: "The `<figcaption>`." },
    { name: "data-component-item=\"quote-mark\"", description: "The decorative quote mark, `aria-hidden`." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["*"],
        lookWith: ["variant"],
      },
    ],
  },
  accessibility: [
    "Mark is `aria-hidden`; screen readers announce the quote from `Text`, a `<blockquote>`.",
    "Attribution renders in a `<figcaption>` so the source is announced.",
    "Card and plain variants add quotation marks from the page language.",
    "Long URLs and words wrap anywhere instead of overflowing.",
  ],
  gotchas: [
    "Card and plain add quotation marks in CSS from the page language, so don’t type them into the text.",
    "Keep `Text` a direct child of Root.",
    "Attribution is inline text; a 24px avatar matches the line height.",
    "Quote does not reset prose styles itself; pass `not-prose` inside Tailwind Typography prose.",
  ],
  patterns: [
    {
      title: "Several paragraphs",
      description: "Pass paragraphs as children for a longer passage and put the source URL in `cite`.",
      code: "<Quote variant=\"card\">\n  <QuoteText cite=\"https://mintlify.com/blog/docs-as-product\">\n    <p>Treat your docs as a product.</p>\n    <p>Measure who reads them and where they stop.</p>\n  </QuoteText>\n  <QuoteAttribution>Docs as a product, Mintlify blog</QuoteAttribution>\n</Quote>",
    },
  ],
})
