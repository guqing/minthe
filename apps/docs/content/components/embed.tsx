import { EmbedBrokenDemo } from "@/components/examples/embed/broken"
import { EmbedFileDemo } from "@/components/examples/embed/file"
import { EmbedLinkDemo } from "@/components/examples/embed/link"
import { exampleSources } from "@/components/examples/generated-sources"
import { EmbedPlayground } from "@/components/playgrounds/embed"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "embed",
  title: "Embed",
  description:
    "Low-level parts for a link or file card. It has no logic: it does not fetch previews, read file sizes, or detect broken links.",
  group: "Components",
  playground: <EmbedPlayground />,
  examples: [
    {
      id: "link",
      title: "Link preview",
      description:
        "The whole card is the link. Pass a thumbnail image, or an icon when the page has none.",
      render: <EmbedLinkDemo />,
      code: exampleSources["embed/link"],
    },
    {
      id: "file",
      title: "File download",
      description:
        "It shows a file tile, the name, the type and size, and a download icon. The card link downloads the file.",
      render: <EmbedFileDemo />,
      code: exampleSources["embed/file"],
    },
    {
      id: "broken",
      title: "Unavailable",
      description:
        "broken fades the card. Leave out the link and say what happened.",
      render: <EmbedBrokenDemo />,
      code: exampleSources["embed/broken"],
    },
  ],
  anatomy: `<Embed>
  <EmbedContent>
    <EmbedTitle>
      <EmbedLink href="https://mentha.com/brand">Mentha brand guidelines</EmbedLink>
    </EmbedTitle>
    <EmbedDescription>mentha.com/brand</EmbedDescription>
  </EmbedContent>
  <EmbedThumbnail>
    <img alt="" src={thumbnail} />
  </EmbedThumbnail>
</Embed>

<Embed>
  <EmbedTile />
  <EmbedContent>
    <EmbedTitle>
      <EmbedLink download href="/guide.pdf">mentha-brand-guide.pdf</EmbedLink>
    </EmbedTitle>
    <EmbedMeta>
      <EmbedKind>PDF file</EmbedKind>
      2.4 MB
    </EmbedMeta>
  </EmbedContent>
  <EmbedIcon>
    <DownloadIcon />
  </EmbedIcon>
</Embed>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "broken",
          type: "boolean",
          default: "false",
          description:
            'Fades the card to 65% opacity. Pass short "unavailable" text yourself and leave out Link.',
        },
      ],
    },
    {
      part: "Link",
      props: [
        {
          name: "...props",
          type: 'ComponentProps<"a">',
          description:
            "Spread onto the a stretched over the card, including href.",
        },
        {
          name: "render",
          type: "ReactElement",
          description: "A router link, e.g. render={<NextLink href=\"/x\" />}.",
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
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Without a thumbnail image, pass an icon as the child of Thumbnail; it is sized to 20px and colored.",
    "The tile radius follows --mint-border-radius but caps at 4px, and the card's inline-start corners follow the tile.",
    "Hover and focus turn on only when the card holds a Link. Text under the link cannot be selected with the mouse.",
    "Icon is aria-hidden with no click of its own; the card link does the action, so the link name must say what happens.",
    "The card grows up to 720px. Title and second line are cut to one line, so add a title attribute when names run long.",
    "Inside .folium, title and second line take the surrounding size; Meta stays 14/20.",
  ],
})
