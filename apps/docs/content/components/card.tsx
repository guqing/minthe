import { CardFooterDemo } from "@/components/examples/card/footer"
import { CardGroupDemo } from "@/components/examples/card/group"
import { CardImageDemo } from "@/components/examples/card/image"
import { CardJoinedDemo } from "@/components/examples/card/joined"
import { exampleSources } from "@/components/examples/generated-sources"
import { CardPlayground } from "@/components/playgrounds/card"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "card",
  title: "Card",
  description:
    "A card with an optional icon or image, a title, a description, and either a footer call to action or a title link stretched over the card, which makes the whole card clickable without wrapping it in a link.",
  group: "Components",
  playground: <CardPlayground />,
  examples: [
    {
      id: "group",
      title: "Linked cards in a grid",
      description:
        "CardLink wraps the title text and stretches over the whole card, so the card is one link named by its title.",
      render: <CardGroupDemo />,
      code: exampleSources["card/group"],
    },
    {
      id: "footer",
      title: "Separator with a footer link",
      description:
        "The separator look puts the icon on its own band. A footer call to action replaces the card link and is the only target.",
      render: <CardFooterDemo />,
      code: exampleSources["card/footer"],
    },
    {
      id: "image",
      title: "Image with a footer link",
      description:
        "An image on top, with the title, description, and a footer link below it.",
      render: <CardImageDemo />,
      code: exampleSources["card/image"],
    },
    {
      id: "joined",
      title: "Joined group",
      description:
        "joined puts the cards on one surface with 1px dividers between them.",
      render: <CardJoinedDemo />,
      code: exampleSources["card/joined"],
    },
  ],
  anatomy: `<CardGroup columns={2}>
  <Card variant="background">
    <CardIcon>
      <PlayIcon />
    </CardIcon>
    <CardContent>
      <CardTitle>
        <h3>
          <CardLink href="/quickstart">Quickstart</CardLink>
        </h3>
      </CardTitle>
      <CardDescription>
        Get your docs site live in a few minutes.
      </CardDescription>
    </CardContent>
  </Card>
  <Card variant="background">
    <CardImage>
      <img alt="" height={312} src="/hero.jpg" width={800} />
    </CardImage>
    <CardContent>
      <CardTitle>
        <h3>API reference</h3>
      </CardTitle>
      <CardDescription>Every endpoint, with examples.</CardDescription>
      <CardFooter>
        <Link href="/api">Learn more</Link>
      </CardFooter>
    </CardContent>
  </Card>
</CardGroup>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: '"plain" | "background" | "separator"',
          default: '"plain"',
          description:
            "plain: no surface or padding. background: surface 1, weak shadow, 8px radius, 20px padding (16px horizontal). separator: background with a 104px icon area and a 1px line under it; without an icon it falls back to background.",
        },
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description:
            "horizontal takes only plain or background; TypeScript rejects separator.",
        },
      ],
    },
    {
      part: "Image",
      props: [
        {
          name: "crop",
          type: "boolean",
          default: "true",
          description:
            "false shows the whole image at full width in a vertical card. Horizontal cards always crop.",
        },
      ],
    },
    {
      part: "Link",
      props: [
        {
          name: "href",
          type: "string",
          description: "Renders an a and takes the other anchor props.",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "A router link, e.g. render={<NextLink href=\"/x\" />}.",
        },
      ],
    },
    {
      part: "Group",
      props: [
        {
          name: "columns",
          type: "1 | 2 | 3 | 4",
          default: "2",
          description:
            "One column below a 512px group width, at most two below 672px.",
        },
        {
          name: "joined",
          type: "boolean",
          default: "false",
          description: "One shared surface with 1px dividers between cards.",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*", "not-prose"],
        lookWith: ["variant", "orientation"],
      },
      {
        part: "Description",
        accepts: ["line-clamp-*"],
        lookWith: [],
      },
      {
        part: "Group",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*", "not-prose"],
        lookWith: [],
      },
      {
        part: "Title",
        accepts: ["line-clamp-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Put CardLink around the title text only. Its ::after stretches over the card, so the card is clickable while the link name stays the title. Do not wrap the card in an anchor or add onClick or role=\"link\".",
    "Hover and focus styles turn on only when the card holds a CardLink. Wrappers between Content and the link are fine. A link in a nested card lights up only that card.",
    "A card has either CardLink or CardFooter, never both; TypeScript cannot enforce it across parts.",
    "Links and buttons in Description and Footer sit above the card link and keep their own targets.",
    "Text under the card link cannot be selected with the mouse. Use a footer call to action when readers need to copy the description.",
    "Pass the heading (h2, h3) inside CardTitle to fit the outline; Card resets its margins and type.",
    "Each direct child of CardGroup becomes a list item. A child that renders nothing takes no cell; one that renders several cards gives each its own cell.",
    "Give each footer link its purpose for screen readers: Learn more <span className=\"sr-only select-none\"> about Quickstart</span>.",
    "CardIcon sizes a direct child to 20px and colors it; draw it with currentColor. It is aria-hidden.",
    "CardImage crops a direct img to a fixed height (190px plain, 176px edge to edge in background cards). Give the img width and height to avoid layout shift; next/image with fill has no height, so keep crop on. Image alt is usually \"\".",
    "A horizontal image is 128px wide, full card height, at the inline end. Below a 320px card width it moves above the text at 2:1.",
    "Inside .folium, card text takes the surrounding size and leading. Outside it is 15/24.",
    "Cards in a group row share the tallest height, with Footer at the bottom. Use one variant per group, and background inside joined.",
    "CardGroup uses a container query, so in a shrink-to-fit box (w-fit, inline-block, auto grid track) give it a width.",
    "Inside Tailwind Typography .prose, pass className=\"not-prose\" to Group or Root.",
  ],
  patterns: [
    {
      title: "Horizontal card with an image",
      description:
        "An image beside the content makes a compact, full-width navigation card.",
      code: `<Card orientation="horizontal" variant="background">
  <CardImage>
    <img alt="" src={thumbnail} />
  </CardImage>
  <CardContent>
    <CardTitle>
      <h3>
        <CardLink href="/guides/domain">Custom domain</CardLink>
      </h3>
    </CardTitle>
    <CardDescription>Point your own domain at your docs.</CardDescription>
  </CardContent>
</Card>`,
    },
  ],
})
