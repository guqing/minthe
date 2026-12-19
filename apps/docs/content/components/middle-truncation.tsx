import MiddleTruncationFileListDemo from "@/components/examples/middle-truncation/file-list"
import MiddleTruncationIdentifiersDemo from "@/components/examples/middle-truncation/identifiers"
import MiddleTruncationTooltipDemo from "@/components/examples/middle-truncation/tooltip"
import { exampleSources } from "@/components/examples/generated-sources"
import { MiddleTruncationPlayground } from "@/components/playgrounds/middle-truncation"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "middle-truncation",
  title: "Middle truncation",
  description:
    "One line of text cut in the middle, so the start and the end stay visible: `invoice-hist…-final.tsx`.",
  group: "Components",
  playground: <MiddleTruncationPlayground />,
  examples: [
    {
      id: "file-list",
      title: "File list",
      description:
        "In a flex row, the text takes the space left after the icon and the size, and keeps both ends of the file name.",
      render: <MiddleTruncationFileListDemo />,
      code: exampleSources["middle-truncation/file-list"],
    },
    {
      id: "identifiers",
      title: "Keys, emails, and URLs",
      description:
        "Type classes work as is: the cut is measured on the rendered text, so mono keys and emails need nothing extra.",
      render: <MiddleTruncationIdentifiersDemo />,
      code: exampleSources["middle-truncation/identifiers"],
    },
    {
      id: "tooltip",
      title: "Tooltip only when cut",
      description:
        "onTruncatedChange reports the cut, so the tooltip with the full text opens only when the text is cut.",
      render: <MiddleTruncationTooltipDemo />,
      code: exampleSources["middle-truncation/tooltip"],
    },
  ],
  anatomy: `<div className="flex items-center gap-2">
  <FileIcon className="size-4 shrink-0" />
  <MiddleTruncation className="text-14-regular text-text-main-strong">
    {file.path}
  </MiddleTruncation>
  <span className="ms-auto shrink-0">{file.size}</span>
</div>`,
  props: [
    {
      part: "MiddleTruncation",
      props: [
        {
          name: "children",
          type: "string",
          required: true,
          description: "The full text. Plain string only.",
        },
        {
          name: "onTruncatedChange",
          type: "(truncated: boolean) => void",
          description:
            "Fires when the cut appears or goes away, and with true on mount if already cut. A new callback does not re-send the state; remount with key.",
        },
        {
          name: "className",
          type: "string",
          description: "Lands on the root span.",
        },
        {
          name: "...props",
          type: 'ComponentProps<"span">',
          description: 'Spread onto the root. dir defaults to "auto".',
        },
      ],
    },
    {
      part: "MiddleTruncationScript",
      props: [
        {
          name: "nonce",
          type: "string",
          description:
            "Nonce for the inline script. Kept for API compatibility; MiddleTruncation measures on the client and needs no script.",
        },
      ],
    },
  ],
  stylingHooks: [
    { name: "middle-truncation", description: "Root span." },
    {
      name: "data-truncated",
      description: "Present while the text is cut.",
    },
    {
      name: "data-measured",
      description:
        "Present once measured; before that, server-rendered text shows an end ellipsis.",
    },
    {
      name: "inner spans",
      description:
        "Have no styling hook of their own: restyling them throws off the measurement.",
    },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "MiddleTruncation",
        accepts: [
          "w-*",
          "min-w-*",
          "max-w-*",
          "m-*",
          "order-*",
          "self-*",
          "col-*",
          "text-1*",
          "text-h*",
          "text-text-*",
          "font-*",
          "tracking-*",
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
          "tabular-nums",
          "align-*",
        ],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Screen readers, copy, find-in-page, and textContent get the full string; the ellipsis is not announced. Do not add an aria-label or title with the same text.",
  ],
  gotchas: [
    "Give it a width limit. In a flex row it shrinks on its own (no min-w-0 needed); in a block it fills at most its parent. With unlimited room it shows the whole string.",
    'It is a Client Component: onTruncatedChange needs a "use client" caller. Without that prop it renders from Server Components.',
    'The cut splits the width evenly and never splits a grapheme. There is no "keep the extension" or "keep N characters" option.',
    "Full-text tooltip only when cut: keep onTruncatedChange in state and pass disabled={!truncated} to the tooltip root. The trigger is the interactive parent, not the text.",
    "Hidden containers keep their last cut and re-measure when shown; late web fonts re-measure on their own.",
    "Each visible instance costs about 4 µs per resize frame. Virtualize or use content-visibility: auto for thousands.",
    "The root is an inline grid with clipped overflow and the cut is measured against it, so display, overflow, wrapping, and end-ellipsis classes are refused; wrap it to lay it out differently. Type, color, tracking, case, placement, and width classes are fine.",
  ],
  patterns: [
    {
      title: "Full text in a tooltip only when cut",
      description:
        "Keep the truncated state and disable the tooltip when the text fits.",
      code: `"use client";

const [truncated, setTruncated] = useState(false);

<Tooltip disabled={!truncated}>
  <TooltipTrigger render={<Link href={url} />}>
    <MiddleTruncation onTruncatedChange={setTruncated}>
      {branch}
    </MiddleTruncation>
  </TooltipTrigger>
  <TooltipContent>{branch}</TooltipContent>
</Tooltip>;`,
    },
  ],
})
